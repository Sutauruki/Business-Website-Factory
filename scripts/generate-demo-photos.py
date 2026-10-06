#!/usr/bin/env python3
"""
Business Website Factory — photographic demo image generator (fal.ai).

Generates a realistic photo for every demo image slot listed in
scripts/demo-photo-prompts.json, crops it to the exact size the templates
expect and saves it to public/demo/<category>/<slot>.jpg.

Each finished image is recorded (model, seed, prompt) in
scripts/demo-photos.lock.json so that re-running the script only fills the
gaps. Use --force to regenerate.

Usage:
    export FAL_KEY=...                                   # or put it in .env.local
    python3 scripts/generate-demo-photos.py              # every missing slot
    python3 scripts/generate-demo-photos.py salon        # one category
    python3 scripts/generate-demo-photos.py salon/hero   # one slot
    python3 scripts/generate-demo-photos.py --dry-run    # list what would run
    python3 scripts/generate-demo-photos.py --force restaurant

Options:
    --model ID          fal.ai endpoint (default fal-ai/flux-pro/v1.1-ultra)
    --concurrency N     parallel requests (default 4)
    --force             regenerate slots already in the lock file
    --dry-run           print the plan, call nothing

Requires: Python 3.9+, Pillow. Uses only the standard library for HTTP.
Generated images must come from a model whose terms grant commercial use;
check fal.ai's and the model's licence before shipping.
"""
from __future__ import annotations

import argparse
import io
import json
import os
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from threading import Lock

from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PROMPTS = os.path.join(ROOT, "scripts", "demo-photo-prompts.json")
LOCK = os.path.join(ROOT, "scripts", "demo-photos.lock.json")
QUEUE = "https://queue.fal.run"
DEFAULT_MODEL = "fal-ai/flux-pro/v1.1-ultra"

# Output size per slot, matching the existing demo assets and the template
# image boxes. `ratio` is the closest aspect ratio the model accepts; the
# result is centre-cropped to the exact output size.
SLOTS = {
    "hero": {"size": (1800, 1200), "ratio": "3:2"},
    "hero-2": {"size": (1000, 1250), "ratio": "3:4"},
    "about": {"size": (1000, 1250), "ratio": "3:4"},
    **{f"0{i}": {"size": (1200, 900), "ratio": "4:3"} for i in range(1, 7)},
}


def load_key() -> str:
    key = os.environ.get("FAL_KEY", "").strip()
    if key:
        return key
    for name in (".env.local", ".env"):
        path = os.path.join(ROOT, name)
        if os.path.exists(path):
            with open(path, encoding="utf-8") as f:
                for line in f:
                    if line.strip().startswith("FAL_KEY="):
                        return line.split("=", 1)[1].strip().strip("'\"")
    return ""


def request(method: str, url: str, key: str, body: dict | None = None, timeout: int = 60) -> dict:
    data = json.dumps(body).encode() if body is not None else None
    req = urllib.request.Request(url, data=data, method=method)
    req.add_header("Authorization", f"Key {key}")
    req.add_header("Content-Type", "application/json")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as res:
            return json.loads(res.read())
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="replace")[:400]
        raise RuntimeError(f"HTTP {e.code} from {url}: {detail}") from None


def generate(model: str, key: str, prompt: str, ratio: str) -> tuple[bytes, int | None]:
    """Submit to the fal.ai queue, wait for the result and download the image."""
    payload = {
        "prompt": prompt,
        "aspect_ratio": ratio,
        "num_images": 1,
        "output_format": "jpeg",
        "raw": True,  # less processed, more natural photographic look
        "safety_tolerance": "2",
    }
    sub = request("POST", f"{QUEUE}/{model}", key, payload)
    status_url, response_url = sub["status_url"], sub["response_url"]
    deadline = time.time() + 300
    while True:
        status = request("GET", status_url, key).get("status")
        if status == "COMPLETED":
            break
        if time.time() > deadline:
            raise RuntimeError(f"timed out waiting for {sub.get('request_id')}")
        time.sleep(2)
    result = request("GET", response_url, key)
    images = result.get("images") or []
    if not images:
        raise RuntimeError(f"no image returned: {json.dumps(result)[:300]}")
    if any(result.get("has_nsfw_concepts") or []):
        raise RuntimeError("image was flagged by the safety checker")
    with urllib.request.urlopen(images[0]["url"], timeout=120) as res:
        return res.read(), result.get("seed")


def save(raw: bytes, size: tuple[int, int], path: str) -> None:
    im = Image.open(io.BytesIO(raw)).convert("RGB")
    im = ImageOps.fit(im, size, Image.LANCZOS, centering=(0.5, 0.5))
    os.makedirs(os.path.dirname(path), exist_ok=True)
    tmp = path + ".tmp"
    im.save(tmp, "JPEG", quality=82, optimize=True, progressive=True)
    os.replace(tmp, path)


def plan(prompts: dict, targets: list[str], lock: dict, force: bool) -> list[tuple[str, str, str]]:
    style = prompts.get("_style", "")
    jobs = []
    for cat, slots in prompts.items():
        if cat.startswith("_"):
            continue
        for slot, text in slots.items():
            ident = f"{cat}/{slot}"
            if targets and not any(ident == t or cat == t for t in targets):
                continue
            if slot not in SLOTS:
                raise SystemExit(f"Unknown slot '{slot}' in {cat}; expected one of {', '.join(SLOTS)}")
            done = ident in lock and os.path.exists(os.path.join(ROOT, "public", "demo", cat, f"{slot}.jpg"))
            if done and not force:
                continue
            jobs.append((cat, slot, f"{text}. {style}".strip()))
    return jobs


def main() -> None:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("targets", nargs="*", help="category or category/slot (default: everything missing)")
    ap.add_argument("--model", default=DEFAULT_MODEL)
    ap.add_argument("--concurrency", type=int, default=4)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    with open(PROMPTS, encoding="utf-8") as f:
        prompts = json.load(f)
    lock = {}
    if os.path.exists(LOCK):
        with open(LOCK, encoding="utf-8") as f:
            lock = json.load(f)

    jobs = plan(prompts, args.targets, lock, args.force)
    if not jobs:
        print("Nothing to do — every requested slot already has a generated photo (use --force to redo).")
        return
    print(f"{len(jobs)} image(s) to generate with {args.model}")
    if args.dry_run:
        for cat, slot, prompt in jobs:
            w, h = SLOTS[slot]["size"]
            print(f"  {cat}/{slot}  {w}x{h}  {prompt[:90]}…")
        return

    key = load_key()
    if not key:
        sys.exit("FAL_KEY is not set. Export it or add FAL_KEY=... to .env.local (never commit it).")

    lock_mutex = Lock()
    failures = []

    def run(job):
        cat, slot, prompt = job
        spec = SLOTS[slot]
        last = None
        for attempt in range(3):
            try:
                raw, seed = generate(args.model, key, prompt, spec["ratio"])
                save(raw, spec["size"], os.path.join(ROOT, "public", "demo", cat, f"{slot}.jpg"))
                with lock_mutex:
                    lock[f"{cat}/{slot}"] = {"model": args.model, "seed": seed, "prompt": prompt}
                    with open(LOCK, "w", encoding="utf-8") as f:
                        json.dump(dict(sorted(lock.items())), f, indent=2)
                        f.write("\n")
                return f"{cat}/{slot}"
            except Exception as e:  # network errors, safety flags, timeouts
                last = e
                time.sleep(2 * (attempt + 1))
        raise RuntimeError(f"{cat}/{slot}: {last}")

    with ThreadPoolExecutor(max_workers=max(1, args.concurrency)) as pool:
        futures = [pool.submit(run, job) for job in jobs]
        for n, fut in enumerate(as_completed(futures), 1):
            try:
                print(f"[{n}/{len(jobs)}] ✓ {fut.result()}")
            except Exception as e:
                failures.append(str(e))
                print(f"[{n}/{len(jobs)}] ✗ {e}")

    if failures:
        sys.exit(f"{len(failures)} image(s) failed; re-run the script to retry only those.")
    print("Done.")


if __name__ == "__main__":
    main()

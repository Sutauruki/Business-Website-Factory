#!/usr/bin/env python3
"""
Business Website Factory — photographic demo image generator.

Generates a realistic photo for every demo image slot listed in
scripts/demo-photo-prompts.json, crops it to the exact size the templates
expect and saves it to public/demo/<category>/<slot>.jpg.

Each finished image is recorded (model, seed, prompt) in
scripts/demo-photos.lock.json so that re-running the script only fills the
gaps. Use --force to regenerate.

Images come from pollinations.ai by default. A free account is enough:
create a key at https://enter.pollinations.ai/keys. The default model,
Z-Image Turbo, is Apache-2.0 licensed, so its images can be shipped
commercially. fal.ai (paid) is still available with --provider fal.

Usage:
    export POLLINATIONS_KEY=...                          # or put it in .env.local
    python3 scripts/generate-demo-photos.py              # every missing slot
    python3 scripts/generate-demo-photos.py salon        # one category
    python3 scripts/generate-demo-photos.py salon/hero   # one slot
    python3 scripts/generate-demo-photos.py --dry-run    # list what would run
    python3 scripts/generate-demo-photos.py --force restaurant

Options:
    --provider NAME     pollinations (default, free) or fal (paid, needs FAL_KEY)
    --model ID          model to use (default: zimage on pollinations,
                        fal-ai/flux-pro/v1.1-ultra on fal)
    --concurrency N     parallel requests (default 2)
    --force             regenerate slots already in the lock file
    --dry-run           print the plan, call nothing

Requires: Python 3.9+, Pillow. Uses only the standard library for HTTP.
Generated images must come from a model whose terms grant commercial use;
check the model's licence before shipping (Z-Image Turbo and FLUX.1 [schnell]
are Apache-2.0).
"""
from __future__ import annotations

import argparse
import io
import json
import os
import sys
import time
import zlib
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from threading import Lock

from PIL import Image, ImageOps

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
PROMPTS = os.path.join(ROOT, "scripts", "demo-photo-prompts.json")
LOCK = os.path.join(ROOT, "scripts", "demo-photos.lock.json")
POLLINATIONS = "https://gen.pollinations.ai/image"
QUEUE = "https://queue.fal.run"
PROVIDERS = {
    "pollinations": {"env": "POLLINATIONS_KEY", "model": "zimage", "signup": "https://enter.pollinations.ai/keys"},
    "fal": {"env": "FAL_KEY", "model": "fal-ai/flux-pro/v1.1-ultra", "signup": "https://fal.ai/dashboard/keys"},
}

# Output size per slot, matching the existing demo assets and the template
# image boxes. Pollinations renders the exact size; on fal, `ratio` is the
# closest aspect ratio the model accepts and the result is centre-cropped.
SLOTS = {
    "hero": {"size": (1800, 1200), "ratio": "3:2"},
    "hero-2": {"size": (1000, 1250), "ratio": "3:4"},
    "about": {"size": (1000, 1250), "ratio": "3:4"},
    **{f"0{i}": {"size": (1200, 900), "ratio": "4:3"} for i in range(1, 7)},
}


def load_key(env: str) -> str:
    key = os.environ.get(env, "").strip()
    if key:
        return key
    for name in (".env.local", ".env"):
        path = os.path.join(ROOT, name)
        if os.path.exists(path):
            with open(path, encoding="utf-8") as f:
                for line in f:
                    if line.strip().startswith(f"{env}="):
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


def generate_pollinations(model: str, key: str, prompt: str, size: tuple[int, int], seed: int) -> tuple[bytes, int]:
    """Render one image with pollinations.ai; the response body is the image."""
    query = urllib.parse.urlencode({"model": model, "width": size[0], "height": size[1], "seed": seed})
    url = f"{POLLINATIONS}/{urllib.parse.quote(prompt, safe='')}?{query}"
    req = urllib.request.Request(url, headers={"Authorization": f"Bearer {key}"})
    try:
        with urllib.request.urlopen(req, timeout=300) as res:
            kind = res.headers.get("Content-Type", "")
            body = res.read()
    except urllib.error.HTTPError as e:
        detail = e.read().decode(errors="replace")[:400]
        raise RuntimeError(f"HTTP {e.code} from pollinations: {detail}") from None
    if not kind.startswith("image/"):
        raise RuntimeError(f"expected an image, got {kind}: {body[:300]!r}")
    return body, seed


def generate_fal(model: str, key: str, prompt: str, ratio: str) -> tuple[bytes, int | None]:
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
    ap.add_argument("--provider", choices=PROVIDERS, default="pollinations")
    ap.add_argument("--model", help="model ID (default depends on --provider)")
    ap.add_argument("--concurrency", type=int, default=2)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    provider = PROVIDERS[args.provider]
    model = args.model or provider["model"]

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
    print(f"{len(jobs)} image(s) to generate with {args.provider}/{model}")
    if args.dry_run:
        for cat, slot, prompt in jobs:
            w, h = SLOTS[slot]["size"]
            print(f"  {cat}/{slot}  {w}x{h}  {prompt[:90]}…")
        return

    env = provider["env"]
    key = load_key(env)
    if not key:
        sys.exit(
            f"{env} is not set. Get a key at {provider['signup']}, then export it "
            f"or add {env}=... to .env.local (never commit it)."
        )

    lock_mutex = Lock()
    failures = []

    def run(job):
        cat, slot, prompt = job
        spec = SLOTS[slot]
        last = None
        for attempt in range(3):
            try:
                if args.provider == "pollinations":
                    # Stable per-slot seed so a re-run with --force is reproducible.
                    stable = zlib.crc32(f"{cat}/{slot}".encode()) & 0x7FFFFFFF
                    raw, seed = generate_pollinations(model, key, prompt, spec["size"], stable)
                else:
                    raw, seed = generate_fal(model, key, prompt, spec["ratio"])
                save(raw, spec["size"], os.path.join(ROOT, "public", "demo", cat, f"{slot}.jpg"))
                with lock_mutex:
                    lock[f"{cat}/{slot}"] = {"provider": args.provider, "model": model, "seed": seed, "prompt": prompt}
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

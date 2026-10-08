@AGENTS.md

## Notes for Claude

- `AGENTS.md` is the project guide; the block between the `nextjs-agent-rules` markers is managed by `next dev`, so put project guidance outside it.
- Before writing Next.js code, check `node_modules/next/dist/docs/` for the current API (this is Next 16: e.g. `next/image` uses `preload`, not `priority`; `PageProps<"/route">` types come from `next typegen`).
- When a request is about the look of a template, prefer adding or adjusting a **template version** or theme tokens over editing a template in place, so existing client sites keep their look.
- When working from reference designs (screenshots, Figma exports), map each reference to the closest existing template, and build the differences as a version: header, hero, footer, palette, fonts, then section branches only where the layout truly differs.

# Kataaksh design system (skill)

A work-management brand and UI system for coding agents. Ink on white, colour that means something, one glow per screen.

- Start at `SKILL.md`.
- Tokens live in `tokens/tokens.css`. After changing them run:
  ```bash
  python scripts/build_tokens_json.py
  python scripts/build_components.py
  ```
- Component specs are written in `scripts/components.txt`. Do not edit `components/reference/` by hand.
- `python scripts/build_assets.py` rebuilds the fonts and work icons (needs `fonttools` and `brotli`).
- `npm install` once here, then `node scripts/render.js` turns a page into a PNG.

- `python scripts/package.py` makes the files to share, in `out/`.

Read `SOURCES.md` before publishing anything made with it.

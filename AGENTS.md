# AGENTS.md — sace-roadmap-software-engineering

Static Persian (RTL) roadmap site, GitHub Pages, no build step at deploy time.

## Structure

- `track.json` — **source of truth**. All pages and this repo's docs are generated from it.
- `index.html`, `stages.html` — generated. Do not hand-edit; regenerate instead.
- `assets/sace-pathway.css`, `assets/sace-diag.js`, `assets/fonts.css` — **shared pathway chrome**,
  copied from `sace-roadmap-ai`. The Pages workflow asserts the first two exist. Never remove.
- `SIDEWAYS.md` — companion-track table (year / goal / output / boundary / pass criterion).

## Regenerate

```bash
python3 ../../.openclaw/tmp/build-track.py --spec track.json --out . \
  --assets-from ../ai-roadmap --force
```

## Rules

- `assets/fonts.css` must be linked **before** `assets/sace-pathway.css` in every page.
- Keep `#sace-diag` as an empty section; the engine fills it from `window.SACE_DIAG`.
- Do not add a build toolchain. Pages serves static files; `configure-pages@v5` → artifact → deploy.
- Persian text, `dir="rtl"`. Numbers rendered Persian via the generator.
- No paid tool may become a prerequisite for any stage.

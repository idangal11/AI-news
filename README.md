# מה חדש ב-AI · What's new in AI

A daily briefing on what's new in the AI world, in Hebrew (main) and English.

**Live site:** https://idangal11.github.io/AI-news/

## How it works
- Static site, no build step. GitHub Pages serves the `main` branch.
- Each day is one file: `data/YYYY-MM-DD.json`, with every text in `{"he": ..., "en": ...}`.
- `data/index.json` lists the days; the newest one opens first, older ones are in the archive menu.
- Images for a day go in `assets/img/YYYY-MM-DD/`. Remote image URLs also work.
- `flash`: running flashes (who, role, text, time, url) shown as a ynet-style strip.
- `stocks`: daily closing snapshot (asOf + items with sym, name, price, chg, pct) shown in the sidebar.
- A story can have `video` (`{"type":"youtube","id":...}` or `{"type":"mp4","src":...}`) and a `big` number callout.

## Run locally
```
python3 -m http.server
```
then open http://localhost:8000

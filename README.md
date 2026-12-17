# מה חדש ב-AI · What's new in AI

A daily briefing on what's new in the AI world, in Hebrew (main) and English.

**Live site:** https://idangal11.github.io/AI-news/

## How it works
- Static site, no build step. GitHub Pages serves the `main` branch.
- Each day is one file: `data/YYYY-MM-DD.json`, with every text in `{"he": ..., "en": ...}`.
- `data/index.json` lists the days; the newest one opens first, older ones are in the archive menu.
- Images for a day go in `assets/img/YYYY-MM-DD/`. Remote image URLs also work.
- `hot`: up to 3 extra hot headlines shown as bullets under the main headline (he, en, url).
- `interviews`: interviews with industry leaders (who, role, outlet, date, title, youtube id or url).
- `flash`: running flashes (who, role, text, time, url) shown as a ynet-style strip.
- `stocks`: daily closing snapshot (asOf + items with sym, name, price, chg, pct) shown in the sidebar.
- Writing style (Hebrew): ynet-like. Punchy headlines, often "quote: point" or "number: point", bold and tight; a one-line `sub` under the day headline; summaries as short news subtitles.
- A story can have `video` (`{"type":"youtube","id":...}` or `{"type":"mp4","src":...}`) and a `big` number callout.

## Run locally
```
python3 -m http.server
```
then open http://localhost:8000

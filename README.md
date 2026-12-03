# VectorLab — personal AI & ML learning website

An original, static learning platform inspired by visual AI learning sites. No user accounts, paid API, backend, database server or build step. Not an official copy of AIMLCode.

## Use on your computer (private)
Extract the ZIP. Open `index.html` for the lessons and simulations. To run Python/SQL tests, open a terminal in the extracted folder, run `python -m http.server 8000 --bind 127.0.0.1` (Windows: `py -m http.server 8000 --bind 127.0.0.1`), then visit http://localhost:8000. The Python runtime downloads from jsDelivr on the first run (internet access required). Press Ctrl+C to stop the server. On Windows you can also double-click `START_WINDOWS.bat` if Python is installed.

## Publish free
Option 1: Cloudflare Pages direct upload. Create a free Cloudflare account, go to Workers & Pages, choose Create application > Pages > direct upload / drag and drop. Upload the ZIP or the extracted folder; ensure index.html is at its root. Deploy. See https://developers.cloudflare.com/pages/get-started/direct-upload/
Option 2: GitHub Pages. Create a public repository under a free GitHub account, upload the extracted website files at repository root, go to Settings > Pages > Deploy from a branch > main / root. See https://docs.github.com/en/pages/quickstart
Hosting accounts are only for deployment; the learning site itself has no sign-in. Published pages are public unless you configure access controls separately. For strictly private study, use the local server instead.

## What's included
- 6 tracks and 121 concise original study chapters. Each has a core concept, formula/notation, example, misconception, reusable related simulation, quiz and category-level practice link.
- 255 practice scenarios: 34 Python problem types (204 variants) and 9 SQL problem types (51 variants). Scenarios vary test data, not the underlying algorithm. Tests are visible in the source, designed for personal learning rather than secure competitive grading. All expected values were generated with reference Python/SQLite implementations.
- Browser-based editor, real Python and SQLite test evaluation in a worker, stop and timeout controls; reference answers and hints.
- Search, category/difficulty/status filters, track progress, XP, streak, bookmarks, dark/light theme, and progress backup/restore.
- No calls to generative AI providers. Simulations are illustrative, not production ML training or an LLM API. The lessons are short study notes, not full-length textbook reproductions.

## Progress/privacy
Progress and drafts live in localStorage on the current browser/origin. Export JSON from Progress and import it after switching device, browser or website URL. Clearing site data can erase progress. No cloud synchronization. Runtime files come from a public CDN; code runs in your own browser. Only execute code you trust.

## Files
index.html, style.css, data.js, app.js, worker.js. `build_data.py` is the optional editable data generator (standard library only); re-run it to regenerate data.js and tracks.json. No package install needed for the static site. 

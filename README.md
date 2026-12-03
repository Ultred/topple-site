# topple-site

The website for Topple, the cosy block-tower party game by Plume & Throttle: a small landing page and the
privacy policy Google Play links to. Plain static HTML and CSS, deployed on Vercel.

- `index.html`: the landing page
- `privacy/index.html`: the privacy policy (update its effective date when the app's data use changes)
- `updates/index.html`: the version history, generated from the game repo's CHANGELOG.md by `python tools/site_updates.py` (run in the game repo); versions "in progress" stay off until they ship
- `assets/`: styles, the app icon, the key art and character poses (ChatGPT; sources in the game repo `art/source/web_*`), power stickers and in-game screenshots

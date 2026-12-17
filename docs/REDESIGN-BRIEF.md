# Topple website redesign brief

For the agent doing the redesign (Codex). Read `AGENTS.md` first: its rules win over anything here. Work on a new branch from `launch-ads` (for example `redesign`), never on `main`, and don't merge it. A person reviews it first.

## The goal

Rebuild the Topple home page in the **same design approach as our Puff website**, with **Topple's own identity**. Same studio, same craft, two different games. Someone who sees both sites should feel they come from the same studio, and should never confuse one game for the other.

The Puff site to study:

- Live: https://puff-site-chi.vercel.app/
- Source on this machine: `C:\puff-site\public\` (`index.html`, `puff.css`, `puff.js`, `privacy/`, `terms/`, `404.html`)
- Its design notes and review rounds: `C:\puff-site-work\design-notes.md`

Take Puff's **structure, techniques and quality bar**. Never take Puff's art, fish, ocean colours, sounds, music, wording or story.

## What to take from Puff

1. **Art-led opening.** A full-bleed painted scene fills the first screen. The game's own painted wordmark sits large, with a short two-line headline in clean type, the copy in the lower left and two actions: a solid pill button and a text link.
2. **Floating pill header.** Brand on the left, section links, one main action. It becomes a menu on phones.
3. **Each section changes the light.** Puff goes from dark reef, to a clear gameplay spread, to a warm comic, to a pale questions section. The page tells its story through those changes instead of boxes and cards.
4. **Gameplay in a tilted phone.** A poster in a tilted device. "Watch" opens a `<dialog>` with the real video, native controls and captions. Escape closes it and focus returns to the button.
5. **One small toy you can play on the page.** Puff has "Hold to puff up, release to boost", using the game's real drawings, with a pointer, Space or Enter, and sound only if the visitor turns it on.
6. **A swipeable strip with snap.** Puff uses it for its story paintings: arrows, arrow keys and touch, with a horizontal scroll fallback without JavaScript.
7. **FAQ as `<details>` disclosures** on a pale section.
8. **Footer** with a big "Say hello" email line, the legal links, "Back to top" and a **"Pause motion"** control.
9. **Craft details:**
   - big, tight display type and generous edge spacing (see `--edge` and `--display` in `puff.css`);
   - a gentle camera drift on scroll that stops under `prefers-reduced-motion` and with "Pause motion";
   - a skip link, visible focus rings and keyboard paths for everything;
   - a branded 404 page;
   - self-hosted fonts and no requests to other sites;
   - the page works with JavaScript off (the video link opens the MP4, the strip scrolls).

## What stays Topple

- **Colours:** Topple's palette in `assets/style.css`:
  - `--ink #3b2618`, `--muted #7d6450`, `--soft #fbf6ee`, `--cream #fff4e0`
  - `--tomato #e8573a`, `--gold #ffcf4a`, `--night #2a1a16`, `--line #efe3d1`, `--outline #5a3a22`
  - accents `--sea #4fa3d6` and `--leaf #6cbb5a`

  Topple's light is a warm lamplit room at night (wood, brown, cream, tomato), not water.
- **Type:** Fredoka (headings, wordmark feel) and Nunito (body), the game's own fonts. **Self-host them** from the game's font files in `C:\topple\game\assets\fonts\` (`Fredoka-Variable.ttf`, `Nunito-Variable.ttf` and their OFL licence files), converted to WOFF2 in `assets/fonts/` with the licences next to them. Remove the Google Fonts links from every page.
- **Voice:** warm and playful, short sentences, the studio speaks as "we". Facts and banned words are in `AGENTS.md`.
- **The logo:** the painted TOPPLE logo (`assets/logo.png`, `assets/logo_kawaii.png`), and the ringed-logo treatment from the store art (`C:\topple\art\store\v2\land_1.png`, made by `C:\topple\art\tools\store_compose_v2.py`).

## Sections, Puff → Topple

| # | Puff | Topple version | Material |
|---|---|---|---|
| 1 | Hero: reef scene, "Puff. A little fish. A big escape." | The lamplit room with a tall wobbly tower and nervous block faces. Headline **"Pull it. Read it. Stack it. Don't drop it."** One intro line: a cosy block-tower party game for 1 to 4 players on Android. Main button **Get it on Google Play** with "Contains ads · optional purchase" under it; text link **Watch the trailer**. | `assets/keyart.jpg`, `assets/logo*.png`, `C:\topple\art\store\v2\land_1.png`, `feature_1024x500.png` |
| 2 | Gameplay in a tilted phone | Same pattern: the trailer in a tilted phone, opened in a `<dialog>`. Label it "In-game footage". Add a WebVTT caption file (on-screen text and any narration). | `assets/trailer.mp4` (4 MB), `assets/trailer-poster.jpg`; the narration text is in `C:\topple\docs\research\trailer.md` and the trailer tools |
| 3 | "Hold to puff up" toy | **"Pull a block" toy:** a small tower of 3 to 4 rows. Press and drag (or hold Space/Enter) to slide one block out. Go slowly and the tower stays calm; go fast and it sways and the faces panic. Release to see what's written on the block, for example "Go again!" or a sample dare, then reset. Sound stays off until the visitor turns it on. Keep it small and honest: it's a taste, not the game. | Block faces and poses: `assets/poses/*.png`; more in `C:\topple\art\` and the game's block art; screenshots `assets/shot_*.jpg` |
| 4 | (Puff has none) | **Three ways to play:** Quick play (1 to 3 bots: Easy, Normal or Hard), Pass & Play (2 to 4 on one phone), Play nearby (2 to 4 phones on the same Wi-Fi or a hotspot). Each with a real screenshot. Avoid three identical cards: use a layout with some rhythm. | `assets/shot_*.jpg`, `C:\topple\art\store\v2\phone_*.png` |
| 5 | Story strip with snap | **Powers & pranks strip:** one panel per power and attack, using its sticker, its exact game name and a one-line description taken from the game's own text (`C:\topple\game\data\effects.json`). | `assets/powers/*.png` (`quake.png` is "Earthquake") |
| 6 | (Puff has none) | **Truth or Dare:** a card that flips between a few real sample truths and dares from the game's sets (`C:\topple\game\data\td_sets.json`: Friends, Family, Party). Say that Game night unlocks with one ad or Remove ads, and that making your own sets comes with Remove ads. Add one line that every dare is optional. | game data files above |
| 7 | FAQ | Keep the launch FAQ answers in meaning (from the `launch-ads` `index.html`; `AGENTS.md` lists the ones that must stay). | |
| 8 | Footer | "Say hello" with `plumeandthrottle@gmail.com`; links to Google Play, Updates, Privacy policy, **Terms & Conditions**; "Back to top"; "Pause motion"; "© 2026 Plume & Throttle". | |

## Other pages

- `privacy/`, `terms/`, `updates/`, `join/`: give them the new header, footer and type, with **no change to their wording** (`privacy/` and `terms/` are legal texts; `updates/` is generated by `C:\topple\tools\site_updates.py`, so change the page template in that script as well and keep its output byte-identical to the page).
- A branded `404.html` like Puff's. Serving it on Cloudflare needs `"not_found_handling": "404-page"` in `wrangler.jsonc`. `AGENTS.md` says not to change that file, so add the page and **list this as a request** in your report.

## Limits

- Any single file under 25 MB (Cloudflare's limit). Keep the first screen light: serve images as WebP/AVIF with `srcset`, lazy-load below the fold, and preload only the hero image and fonts.
- No trackers, analytics, cookies or embeds; no request to any other domain.
- No new art that looks AI-made. Use the game's art. If something is missing, list it instead of inventing it.

## Done means

- Checked in a real browser at 360, 390, 768, 1024, 1440 and 1920 wide: no overlap, cut-off or sideways scroll.
- Keyboard: every link, the menu, the video dialog, the toy, the strip and the FAQ work, with visible focus.
- Reduced motion and "Pause motion" stop every moving part. With JavaScript off, the page is still usable.
- axe-core: no serious or critical issues on every page. The network tab shows no request to another domain.
- A search of the whole site finds no banned word from `AGENTS.md`.
- Screenshots of each section at 390 and 1440 wide saved in `docs/redesign-shots/`.
- A short report: what you changed, which materials you used where, anything from this brief or `AGENTS.md` you couldn't keep, and your requests (such as the 404 setting).

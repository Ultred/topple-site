# Rules for agents working on topple-site

The website for Topple, an Android block-tower party game by the studio Plume & Throttle. Plain static HTML and CSS served by the Cloudflare Worker `topple` at https://topple.plumethrottle.workers.dev. You are free to redesign the look and layout of the home page; the redesign brief is `docs/REDESIGN-BRIEF.md` (on `launch-ads`). Everything below must survive the redesign exactly; if a design idea needs one of these to change, stop and ask instead.

## Branches and deploys

- A push to `main` deploys the live site (`.github/workflows/deploy.yml`). Never push to `main`. Work on your own branch.
- Start from the branch `launch-ads`, not `main`: it holds the launch copy (ads, purchases, privacy) that goes live on launch day. `main` still has the closed-test copy.
- Don't change `.github/`, `wrangler.jsonc` or `.assetsignore`, and don't add a build step, a framework, `package.json` or a bundler. The site stays hand-written HTML and CSS that works by opening the files.

## Files and addresses that must not move or change

| Path | Rule |
| --- | --- |
| `/privacy/` (`privacy/index.html`) | The privacy policy Google Play, AdMob's consent message and the game's About screen link to. Don't edit its wording; restyle only if it keeps every sentence. Its address must stay `/privacy/`. |
| `/terms/` (`terms/index.html`) | The Terms & Conditions. Same rule as the privacy policy: restyle only, keep every sentence and the address. |
| `/app-ads.txt` | Must stay at the site root with exactly `google.com, pub-8494400364135673, DIRECT, f08c47fec0942fa0`. AdMob reads it; changing it stops ad revenue. |
| `/updates/` | Generated from the game repo's CHANGELOG by a script; don't hand-edit its entries. |
| `/join/` | Keep the address working (old tester links point to it). |
| `/favicon.png`, `/assets/icon.png`, `/assets/og.jpg` | Keep these paths (the app and shared links use them). |
| The site address | `https://topple.plumethrottle.workers.dev/`; keep it in `og:url` and `og:image`. |

## What every version of the home page must keep

- A `<title>`, `<meta name="description">` and the `og:title`, `og:description`, `og:type`, `og:url` and `og:image` tags.
- The Google Play link, exactly: `https://play.google.com/store/apps/details?id=com.plumethrottle.topple` (main button near the top and again at the end), with "Contains ads · optional purchase" next to or under the main button. Google requires that the page doesn't hide that the game has ads and an in-app purchase.
- Links to `/privacy/` and `/terms/` in the footer of every page, and the contact email `plumeandthrottle@gmail.com`.
- "© 2026 Plume & Throttle" in the footer.
- The FAQ answers about paying and data, in meaning: no account or purchase is needed to play every mode; ads are short rewarded videos you choose to watch; Remove ads is an optional one-time purchase; we collect nothing ourselves, and Google AdMob may use the advertising ID (with consent where the law requires it).

## Words and claims

The page must say only what the game does. These are banned anywhere on the site:

- "free", "free to play", "100% free", "no ads", "ad-free", "no data collected", "doesn't collect data", "fully offline", "best", "#1", "award-winning".
- Another game's or company's name (for example Jenga, Tumbling Tower, Kerplunk, Jackbox), even as a comparison.
- A person's name for who made it, or "solo dev" / "one-person studio". The maker is always "Plume & Throttle" or "we".

Facts, using the game's own names:

- Modes: Quick play (you against 1 to 3 bots: Easy, Normal or Hard), Pass & Play (2 to 4 players on one phone), Play nearby (2 to 4 phones on the same Wi-Fi or a phone hotspot).
- Offline: Quick play and Pass & Play work without an internet connection. Play nearby needs the same Wi-Fi or a hotspot. Watching an ad or buying Remove ads needs a connection.
- Powers: Go again, Reverse, Earthquake (never "Quake"), Safe ("a shield that saves you once"), Dynamite. Attacks: Double trouble, You choose, Bottom only, Blindfold, Steal, Touch move, Speed round. Bombs can be thrown at a friend.
- Truth or Dare sets: Friends, Family, Party, and Game night (unlocked by one rewarded ad, or with Remove ads). Making your own sets comes with Remove ads.
- Audience: 13 and over. Android only (no iPhone version; don't show an App Store badge).
- Never describe a feature that isn't in the game. When unsure, leave it out and ask.

## Look and assets

- Images must not look AI-made. Reuse the art in `assets/` (key art, character poses, power stickers, in-game screenshots). If you add an image, say where it came from so it can be credited.
- No third-party scripts, trackers, analytics, cookies, web fonts from other domains or embeds: the privacy policy says the site and the studio collect nothing, and every outside request would make that false. Self-host anything you need in `assets/`.
- Keep it fast and accessible: real text (not text baked into images), alt text on meaningful images, enough contrast, works on a 360px-wide phone, respects `prefers-reduced-motion`.

## Before you finish

- Open `index.html`, `privacy/`, `updates/` and `join/` in a browser at phone and desktop widths; every link works.
- Search your diff for the banned words above.
- List what you changed and anything from this file you couldn't keep, so a person can review it before the branch is merged.

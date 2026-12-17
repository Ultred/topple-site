# Topple redesign review

Local branch `redesign` starts at `launch-ads` (`0be1680`). Open [the home page](../index.html) directly. Compare the eight sections at [390 pixels](redesign-shots/390/) and [1440 pixels](redesign-shots/1440/).

## Changes and materials

- The opening uses the studio’s `art/source/web_keyart.png`, the painted `logo_kawaii.png`, a rim based on `art/store/v2/land_1.png` and the existing app icon. Puff informed the page structure. All artwork and sounds are Topple’s.
- The tilted phone uses `trailer-poster.jpg`. The original trailer ended with a claim excluded by the launch rules. The studio’s newer `trailer/out/topple-play-promo-0.1.1.mp4` is encoded at 720 × 1280 under the existing URL. The 16 WebVTT cues follow the narration and on-screen events. Keep the local-file fallback in `index.html` synchronized with `assets/trailer.vtt`.
- The pull demo uses the game’s room, table, mat, wood, faces and hand, plus five opt-in effects from `game/assets/sfx`. The cards use the paper and tape art. The remaining characters come from `assets/poses`. The powers use all 12 stickers, with names and shortened descriptions from `effects.json`. Six prompts come from `td_sets.json`.
- The phone fan uses `shot_pull.jpg`, `art/store/raw/v2/setup.png` and `build/nearby_shots/after_phone_nearby.png`. Local WOFF2 files come from the game’s Fredoka and Nunito, with their OFL licences. The fixed weights avoid thin rendering in WebKit.
- Privacy, terms, updates and join keep their addresses and wording. The companion template edit in `C:\topple\tools\site_updates.py` belongs to the game repository and needs separate review. Regeneration matched the committed page byte for byte.

## Verification

Chrome checks covered all six requested widths, keyboard controls, dialog focus and captions, motion settings, direct files, touch, disabled JavaScript and a nested missing URL on a local test server. WebKit also passed the phone interaction checks. No serious or critical axe-core issues or third-party page requests. The largest file is the 6.8 MB trailer. Media downloads start on demand.

## Before launch

1. Confirm public access to the Google Play listing. The required URL returned HTTP 404 when signed out. The three Google policy and support links returned 200.
2. Supply the launch date for the protected `EFFECTIVE_DATE_AT_LAUNCH` placeholders on both legal pages.
3. Review the superlative in the version 0.1.1 graphics entry in the game changelog. It conflicts with the word list. The entry was preserved under the rule against changing generated wording. The font licences also retain their original legal wording.
4. To serve the custom missing-page design, approve a separate change to `"not_found_handling": "404-page"` in `wrangler.jsonc`. The Worker configuration, deployment workflow, ignore file, ad declaration, favicon, icon and social image are unchanged.

## Visual review

The design direction was *The page is the object* (seed 1656977038, no redraw). A nervous tower in the opening becomes a block visitors can pull. My final ratings are 8.8 for design, 9 for usability, 8.8 for creativity and 9 for content. The horizontal sticker strip and warm cream palette follow the brief. The trailer stays inside its dialog so it does not play during scrolling.

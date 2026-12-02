# Topple landing page research (2026-12-02)

Scope: what makes a game landing page convert, tasteful kawaii micro-animation, ranked fixes for this page, and tester signup for Google Play. Confidence: high = primary/official source or two independent sources; medium = one good source; low = secondary, old or aggregator.

Not done: I did not open Awwwards/One Page Love galleries or individual game sites (Untitled Goose Game, A Short Hike, Unpacking, Townscaper, Monument Valley, Alto, Supercell, Nintendo mini-sites). Nothing below is claimed about them. Chris Zukowski's HowToMarketAGame checklist PDF would not parse, so his advice is taken from his Game Developer articles.

## 1. What makes a game landing page convert

| Claim | Conf. | Source (date) | Supporting quote |
|---|---|---|---|
| The CTA and the game name belong above the fold, and the CTA should be direct | medium | [Xsolla, Elements of a video game landing page](https://www.xsolla.com/blog/elements-of-a-video-game-landing-page) (2021-10-11) | "It should be direct, clear, and encourage action"; "The name of the game is the other essential element that must be above the fold." |
| Show the game loop as moving gameplay, with the UI visible. Avoid logos, cinematic and slow establishing shots | medium | [Zukowski, "The simplest trailer to make for your Steam page"](https://gamedeveloper.com/business/the-simplest-trailer-to-make-for-your-steam-page) (2021-04-19) | "Show the game loop"; keep HUD/UI on as "visual shorthand for what genre the game is"; avoid "Logos and cinematic shots without player interaction". (Paraphrased by the fetch tool; his own term is "a glorified animated GIF".) |
| You get about the first 5 seconds of attention. Put your best material early | low | Search-result summary of Zukowski's Steam advice; I did not open the original page | Snippet only: "first 5 seconds when someone arrives". Treat as a lead. |
| Keep GIFs light because heavy pages hurt. Short copy that is not duplicated, with personality, converts better | medium | [Game Developer, About This Game section](https://www.gamedeveloper.com/business/how-to-improve-the-about-this-game-section-on-your-steam-store-page) (2021-05-10) | "not everyone is blessed with fast internet"; Valve warned pages over 15MB+ may have animated GIFs removed; short description and overview "shouldn't duplicate content". |
| Keep nav discreet on a landing page | low | Xsolla (2021) | "Navigation is actually contradictory to a landing page's purpose." |
| Show reviews or social proof if you have any | low | Xsolla (2021) | "If your game has received reviews from anyone, proudly display those." |
| Mobile speed matters | low (2017) | [Game Developer, Best Practices: Game Websites](https://www.gamedeveloper.com/game-platforms/best-practices-game-websites-and-landing-pages) (2017-07-12) | "an average of 25% of readers abandon the page after only four seconds" |
| One CTA, one-field form, video above the fold are linked to higher conversion | low | Search-result aggregator summary (Shopify, Flint, etc.), not opened and not primary | Figures such as "266%" and "86%" are marketing-blog statistics. Do not quote the numbers. Direction only. |

Disagreement: Xsolla (2021) discourages embedded videos because they send visitors to a third party platform. Zukowski says a short gameplay loop is the core asset. These can both hold. A self-hosted, muted, looping MP4/WebM on the page is a GIF, not a YouTube embed. This is my conclusion.

No source I opened gives a measured conversion lift for kawaii or cosy game pages. All page-level advice is practitioner opinion (medium to low).

## 2. Micro-animations for a kawaii, cosy page

| Claim | Conf. | Source | Quote |
|---|---|---|---|
| Animate only `opacity` and `transform` so work stays on the compositor | high | [web.dev, Animations guide](https://web.dev/articles/animations-guide) | "restrict animations to `opacity` and `transform` to keep animations on the compositing stage." and "Avoid any property that triggers layout or paint unless it's absolutely necessary." |
| Honour reduced motion by putting animation inside `no-preference`. Remove decorative motion (parallax, surprise reveals, autoplaying video) and keep functional feedback | high | [web.dev, prefers-reduced-motion](https://web.dev/articles/prefers-reduced-motion) | "preferably to the point where all non-essential movement is removed"; lists "fancy parallax effects, surprising reveal animations, autoplaying videos". |
| IntersectionObserver is the right tool for scroll reveals, with no scroll-event polling on the main thread | high | [MDN, Intersection Observer API](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API) | "Deciding whether or not to perform tasks or animation processes based on whether or not the user will see the result." Scroll-handler detection "can cause performance problems". |
| CSS scroll-driven animations (`animation-timeline: view()`, `animation-range`) give scroll reveals with no JS | medium | [Chrome for Developers](https://developer.chrome.com/docs/css-ui/scroll-driven-animations) | Example: `animation: auto linear reveal both; animation-timeline: view(); animation-range: entry 25% cover 50%;`. Support listed on that page: Chrome 115+, Edge 115+, Firefox 159+, Safari 26+. I did not cross-check the Firefox and Safari numbers on caniuse. |
| Feature-detect with `@supports` | high | [MDN, scroll-driven animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations) | Uses `@supports not (scroll-timeline: --main-timeline)` as the fallback test. |
| `animation-timeline` must come after the `animation` shorthand | high | Chrome page above | "animation-timeline must be declared after the animation shorthand as the shorthand will reset non-included longhands to their initial value." |

Techniques that fit the brand (my suggestions built on the rules above, not sourced as "what kawaii sites do"):
- Hero idle: slow `transform: rotate(-1.2deg) translateY(0)` to `rotate(1.2deg) translateY(-6px)` over 4s, `ease-in-out`, infinite alternate, applied to the hero image. Use `transform-origin: 50% 100%` so the tower sways from its base.
- Blinking faces: only worthwhile if the faces are separate layers (a transparent PNG/SVG of eyes). A flat JPG cannot blink. Otherwise pulse a sticker with a small `scaleY(0.9)` squish.
- Hover squish: `:hover { transform: scale(1.04, 0.96) }` with a springy `cubic-bezier(.34,1.56,.64,1)`. The page already does a lift and rotate on `.power`. Add `:active` squish for touch.
- Scroll-reveal: `.reveal` starts at `opacity:0; transform: translateY(16px)`. IntersectionObserver adds `.in` once and then unobserves. The pure-CSS alternative is `animation-timeline: view()` inside `@supports (animation-timeline: view())`.
- Staggered grid: set `style="--i:3"` per card and use `transition-delay: calc(var(--i) * 60ms)`.
- Guard: gate all of it with `@media (prefers-reduced-motion: no-preference)`. Parallax is the one effect to skip entirely, because the web.dev guidance names it.
- No-JS safety: only hide `.reveal` when a `js` class is on `<html>`, or content stays invisible if the script fails.

Gap in the current CSS: the existing reduced-motion block sets `transition: none` only. It does not stop `animation`, which matters once keyframes are added.

## 3. Ranked improvements for this page

Observed on the current page (read from `index.html` and `style.css`):
- The only CTA is a `mailto:` button.
- The hero is a static image.
- There is no gameplay motion, no FAQ, no press kit, no OG size or twitter tags, and no platform badge.
- The power stickers have empty `alt`, which is fine as decoration, but the hero image has no `width` and `height`.

| # | Improvement | Why | Effort |
|---|---|---|---|
| 1 | Replace `mailto` with a real signup form (see section 4): one field "Gmail / Google account email", a clear line "Only used to invite you to the Android test" and a thank-you state | A mailto fails with no mail client, keeps no record and can't be tracked (see section 4). The CTA is the page's whole job. | S to M |
| 2 | Add a looping gameplay clip (muted, `autoplay loop muted playsinline`, WebM+MP4, under about 1.5MB, with `poster`) in or right under the hero showing pull, reveal, topple | Zukowski's rule: show the loop, UI on. The page currently shows a drawing and four stills, so a visitor never sees the game move. | M (needs a screen recording) |
| 3 | Hero idle sway plus hover and active squish on the button, cards and stickers, in `prefers-reduced-motion: no-preference` only | Cheap delight that matches the brand. Compositor-only properties are safe. | S |
| 4 | Scroll-reveal fade-up with IntersectionObserver (class added once) and a stagger on the sticker grid. Optionally progressive-enhance with `view()` | Gives the page rhythm without a framework. IntersectionObserver is the MDN-endorsed method. | S |
| 5 | Add a short FAQ (Is it free? Which Android versions? Does it need internet? How many players? When?) using native `<details>` | Answers testers' doubts before they leave. Also good for search. FAQ as a landing element is common practice, but I found no measured lift. | S |
| 6 | Add a second CTA at the bottom, after "Play your way", and repeat "Android, Google Play, coming soon" as a small badge-style chip | One goal, repeated, matches the single-CTA advice (low-confidence stats) and Xsolla's "CTA above the fold". The page ends with only a footer now. | S |
| 7 | Performance and polish: set `width`/`height` on hero and shots, `fetchpriority="high"` on the hero (not lazy), convert JPG/PNG to WebP/AVIF, `display=swap` is already in the Google Fonts URL (fine). Consider self-hosting the two fonts to drop the third-party round trip | The 25%-abandon-at-4s stat is old (2017) but speed is real. Preventing layout shift is cheap. | S |
| 8 | Fix the reduced-motion block to also cancel `animation` and add `:focus-visible` rings on the button and links | Required once keyframes exist. Keyboard focus styling is missing. | S |
| 9 | Social/OG: add `og:type`, `og:url`, `twitter:card=summary_large_image`, `og:image` absolute URL with size (1200x630), and a `<meta name="theme-color">` | Shared links look right. The current OG image path is relative, and many scrapers want absolute. (Absolute-URL requirement from general knowledge, not checked here.) | S |
| 10 | Tiny press kit page `/press/` (logo, 4 screenshots zipped, one-paragraph description, contact) | Standard in game-site advice (Game Developer 2017, Xsolla). Low urgency until there is press interest. | M |

## 4. Google Play testers: Google Group or form vs mailto

Facts from Google's help pages (high confidence, official):
- A new personal developer account needs a closed test before production: "At least 12 testers must be opted in to your closed test when you apply for production access" and "they must have been opted in continuously for the preceding 14 days." ([Play Console Help 14151465](https://support.google.com/googleplay/android-developer/answer/14151465), undated page)
- Opting out early voids the tester: "Testers who opt in, test for fewer than 14 days, and then opt out do not count toward the requirement." (same page)
- Testers need a Google account: "Users need a Google Account or a Google Workspace account to join a test." ([Help 9845334](https://support.google.com/googleplay/android-developer/answer/9845334))
- Two ways to list testers: email lists (up to 2,000 testers per list, 50 lists per track) or Google Groups ("there is no limit to the group's size"). For a Group test, "users must join the group before opting into your test." Each tester must "opt in using the link." (same page)
- Pre-registration is a separate Play feature. Limits: 90 days, two apps at a time. Personal accounts created after 2023-11-13 must meet the testing requirement first. ([Help 9859047](https://support.google.com/googleplay/android-developer/answer/9859047)) A search-result summary also says to turn it on at least 2 weeks before marketing (from Google Ads help, snippet only, low confidence).

Mailto vs form (low to medium: secondary blogs):
- Secondary sources say a mailto "breaks for visitors without an email client, exposes your address to spam, and keeps no record of messages", and that "Links to contact forms are trackable, mailtos are not." They also say that on mobile a mailto opens the native mail app, which helps a quick contact. ([MailtoMaker comparison](https://mailtomaker.pages.dev/blog/mailto-vs-contact-forms), a small site; I saw it only in a search result, not opened.) Quoted conversion numbers in that result conflict (forms "3 to 10x" vs mailto better on mobile), so I discard them.

Practical recommendation (my conclusion from the official rules above):
1. Collect the tester's Google account email (Gmail or Workspace), since that is what Play lists use. Say so in the form label, because a non-Google email cannot be a tester.
2. Simplest workable setup: a Google Form (one required email field, plus an optional "device / Android version") whose responses go to a Sheet. Paste the emails into a Play Console email list (it holds 2,000), or add them to a Google Group. An email list needs no Group join step, so fewer testers drop out between sign-up and opt-in.
3. Reply to each signup with the opt-in link. The link works only "when an app status is 'Published'" per the help page (a closed test needs a published release on that track).
4. Over-recruit. The only support for 15 to 20 testers is a ProAndroidDev blog and a Dev.to post that I saw only in search snippets (low confidence). The logic is sound anyway: one tester who opts out before day 14 does not count.
5. Update `/privacy/` before launch: it should say what the signup stores (email only), why and how to be removed.
6. A hosted form embedded or linked from the site needs no backend. Keep the mailto as a visible fallback ("or email us").
7. Do not buy testers. Search shows many paid "12 testers" services. I did not evaluate them. They may breach the testing intent (from general knowledge, not checked).

## Disagreements and gaps
- No measured data for "kawaii page converts better." All of section 2 on brand fit is my judgement.
- Several sources are old (2017, 2021). I found no 2024 to 2026 indie landing page study I could open. Treat them as long-standing practitioner advice.
- CRO percentages (single CTA, video lift) came only from aggregator search snippets and are not cited as findings.
- Browser support for scroll-driven animations is from Chrome's page. Verify on caniuse before relying on Firefox or Safari.
- Not checked: Awwwards/One Page Love, specific game sites, presskit() docs, Nintendo/Supercell sites.

## Sources
- https://www.xsolla.com/blog/elements-of-a-video-game-landing-page
- https://gamedeveloper.com/business/the-simplest-trailer-to-make-for-your-steam-page
- https://www.gamedeveloper.com/business/how-to-improve-the-about-this-game-section-on-your-steam-store-page
- https://www.gamedeveloper.com/game-platforms/best-practices-game-websites-and-landing-pages
- https://web.dev/articles/animations-guide
- https://web.dev/articles/prefers-reduced-motion
- https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
- https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_scroll-driven_animations
- https://developer.chrome.com/docs/css-ui/scroll-driven-animations
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://support.google.com/googleplay/android-developer/answer/9845334
- https://support.google.com/googleplay/android-developer/answer/9859047
- https://mailtomaker.pages.dev/blog/mailto-vs-contact-forms (search result only)

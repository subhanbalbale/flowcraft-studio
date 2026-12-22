# REFERENCE-NOTES: slateteams.com

Extracted 2026-12-22 with `tools/clone-extract.mjs` into `reference/` (dom, styles, css, js, fonts, screenshots at 375/768/1280/1440/1920).
Slate is an AI video editing SaaS for marketing teams. We clone the craft (structure, rhythm, type scale, motion feel), never its identity, copy, photos or logo.

## Structure (home page, top to bottom)
1. Sticky header: logo left, centred pill nav (grey `#e6e6e3` capsule, 5 links), text link + dark pill CTA right. Mobile: logo, text link, round dark menu button.
2. Hero: two-line H1 at about 64px desktop, left aligned, two pill buttons (dark filled + white). Below it a row of three rounded portrait media cards (center card tall, sides offset lower) with a floating white "prompt" capsule overlapping the center card.
3. Big centred statement paragraph (about 36px, weight 600) explaining the product in one sentence.
4. Logo strip ("Trusted by 400+ brands") as small cards with icon + name.
5. Feature blocks: one huge yellow (`#f5d451`) rounded panel with a short H3 and a round dark arrow button, then alternating image/text feature rows, each with a short punchy H3 and a round arrow link.
6. Social proof H2 + testimonials carousel.
7. "For every team" use-case grid (5 cards).
8. Product index grid (7 cards).
9. Closing CTA ("Your next post is just a click away") and a footer with textured canvas art.

## Type
- One family: **Outfit** (Google Font, free), weights 400/500/600/700. Body 16/24 at weight 500 (heavier than usual body text).
- Scale seen: 12, 14, 16, 18.7, 20, 22, 27, 36, 44.5, 55, 64, 144 px. Display line-height about 1.05; negative tracking about -0.02em on every size above 14px.
- Headings are short, declarative, period-ended sentences ("Say the edit. Rio makes it.").

## Colour (reference values, contrast checked with `tools/contrast.mjs`)
| Role | Value | Check |
|---|---|---|
| Page background | `#f5f5f4` warm off-white | n/a |
| Ink (text, dark buttons) | `#0d2e30` deep teal-black | 13.27:1 on page bg, pass |
| Muted text | `#627778` | **4.35:1 on `#f5f5f4`, FAILS 4.5**; 4.74:1 on white, pass |
| Accent panel | `#f5d451` yellow | ink on yellow 9.94:1, pass |
| Brand mark | `#5cf03a` green | logo and small accents only |
| Surfaces | white cards, `#e6e6e3` capsules | |
These are Slate's identity. FlowCraft gets its own palette (question below).

## Spacing and shape
- Content max width about 1209px with about 108px side gutters at 1440; 20px gutters at 375.
- Radii: 15px (cards, most common), 35px (large panels and media), full pill (buttons, nav capsule), 5 and 10px for small chips.
- Generous vertical rhythm: sections separated by about 160 to 240px on desktop.
- Soft shadow only on the floating capsule; everything else is flat.

## Motion
- No GSAP, no Lenis, no ScrollTrigger, no video files. Astro islands with small custom scripts (`CursorMagic`, `CursorWord`, `Flip`, `CSSPlugin`).
- Measured transitions: links change background over 400ms `cubic-bezier(0.645,0.045,0.355,1)`; an island scales in over 600ms with a springy `cubic-bezier(0.34,1.45,0.45,1)`.
- Hero cards auto-advance like Instagram stories (progress bars on top).

## What the reference does badly (we do not copy these)
1. Muted text `#627778` on the off-white page fails WCAG AA (4.35:1).
2. Nine WebGL canvases plus Meta Pixel, Meta CAPI, Segment and Amplitude scripts. Heavy for 4G India; FlowCraft keeps zero third-party JS and zero WebGL.
3. Autoplaying media in the hero. Our floor bans autoplay video.
4. Full-page screenshot stitches the page three times (sticky and virtualised sections), a sign that layout depends on JS for height.
5. Feature H3s are clever but keyword-empty ("Say the edit. Rio makes it."). For ranking, our headings must carry the entity and the query (question-headed H2s with 40 to 60 word answers), while keeping Slate's short, confident tone in the supporting lines.
6. Huge 144px display numbers and yellow panel are memorable but repeat; we need one strong accent moment, not three.

## What maps well to FlowCraft
- Pill nav + dark pill CTA: fits "WhatsApp Subhan" as the one primary action.
- Three-card hero row: can show three real shipped products (MySiteMaker app, Derby review page, NFC standee) using existing `assets/showcase/` and `assets/nfc/` images, no stock people.
- Floating capsule over the hero: can become a static "Paste your Google Maps link" StarScanner teaser (no JS needed until StarScanner launches).
- Logo strip: the 8 verified client names as text cards (no client logos unless supplied).
- Big accent panel: one per page, for the direct-builder promise.
- Use-case grid: the six products/services.
- Product index grid: maps to the page architecture (11 pages).

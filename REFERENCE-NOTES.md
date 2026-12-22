# REFERENCE-NOTES: web-ignite.de

Extracted 22 Dec 2026 with `tools/clone-extract.mjs` into `reference/`. The earlier slateteams study is kept in `reference-slateteams/` and `REFERENCE-NOTES-slateteams.md`.

## What it is

A German web agency (Web Ignite, Ostwestfalen) selling websites, SEO and custom software. It is close to FlowCraft Studio's own offer: services, a free website audit, a project configurator, and tools the agency built. Built with Astro, static HTML, no GSAP, no Three.js, no WebGL. All motion is CSS.

## Page structure (top to bottom, 6,956px tall at 1440)

1. **Top bar** (dark): location tag on the left; email, phone and a "free website check" link on the right.
2. **Header** (white): logo, nav with two dropdowns (services, tools), search button, outline "Contact" pill, dark "Start project" pill with a blue circle arrow.
3. **Hero** (pale blue-grey with soft blue glow): centred uppercase H1 over three lines, mixing 800 and 300 weights ("WIR ENTWICKELN / DIGITALE LÖSUNGEN / DIE WIRKEN."), with a blue full stop. One line of sub copy. Primary blue pill, white outline pill, round arrow button. Four **3D CSS icon tiles** float around it.
4. **Marquee band** (dark): huge service words scroll sideways, alternating solid and outlined text, with blue four-point stars between.
5. **Services list**: eyebrow "LEISTUNGEN", split-weight H2, then 5 numbered rows. Each row has a name and tagline, one sentence, and tag chips. No cards; hairline dividers.
6. **Work**: three project cards, each with a laptop-and-phone mockup, a category line and the name.
7. **Award line**: one quiet line, "Four awards at CSS Design Awards".
8. **Website audit** (dark panel with blue blur blobs): H2, one sentence, URL input with a blue "Run audit" button, five ticked checks underneath.
9. **Approach**: H2 on the left, paragraph on the right, then 4 numbered steps in columns.
10. **Tools they built**: 3 white cards with icon, small caps label, name, sentence and link.
11. **Blog**: 3 rows with category and title, arrow at the end.
12. **Careers**: text on the left, 3 job cards on the right.
13. **Plan your project** (big blue panel): H2, sentence, two buttons, two ticks, and a **live configurator widget** (pick a package, see a starting price, "Next").
14. **Footer** (dark): "LET'S TALK." with email and phone pills, then 4 link columns.
15. Floating chat button bottom right.

## Type

- One family: **Plus Jakarta Sans** at 300, 400, 600, 700 and 800 (free, OFL, on Google Fonts).
- Headings uppercase in 16 places. The signature move: the important words in **800**, the rest in **300**, on the same line.
- Scale at 1440: H1 76/79 (-1.52px tracking), H2 43/47 (-0.43px), card titles 27/32, body 17/27 at 400, small labels 12 to 13 uppercase with wide tracking.
- Mobile H1 about 34px, still uppercase and still split-weight.

## Colour

| Role | Value | Contrast (contrast.mjs) |
|---|---|---|
| Ink (text, dark bands) | `#0a1320` | 18.63:1 on white |
| Muted text | `#4a5566` | 7.55:1 on white, 6.90:1 on `#f2f5f9` |
| Accent blue | `#1d4fd8` | white on blue 6.64:1; blue on white 6.64:1 |
| Muted on dark | `#aeb8c7` | 9.30:1 on ink |
| Light blue on dark | `#7faaf9` | 8.00:1 on ink |
| Pale section ground | `#f2f5f9` | |
| Line | `#e6eaf0` | |

Every text pair passes AA.

## Shape and depth

- Pills everywhere (`999px`): buttons, chips, inputs.
- Cards at 14 to 22px radius, panels at 28px.
- The **3D tile**: a rounded square with a stacked `box-shadow` extrusion (nine 1px offsets in a darker shade), an inner top highlight and a coloured glow. Pure CSS, no images.
- Soft blurred blue blobs (`blur1.webp`, `blur2.webp`) drift behind the dark panels.
- Header uses `backdrop-filter: saturate(1.4) blur(10px)`.
- Content width 1320px; text blocks 560 to 760px.

## Motion (all CSS keyframes, from `animations.json` and the CSS)

| Name | What it does | Timing |
|---|---|---|
| `lnIn` | Heading lines rise in and unclip (`clip-path` inset) | 900ms |
| `fadeUp` | Paragraphs and blocks rise 14px and fade in | 800ms, `cubic-bezier(0.22, 1, 0.36, 1)`, 80ms stagger |
| `popIn` | Hero 3D tiles scale in | 900ms |
| `float` | Tiles bob 12px with a slight rotation | 7s loop |
| `mq` | Marquee slides half its width | 38s loop |
| `blobDrift` / `drift` | Blur blobs wander and grow 6% | 14 to 20s loops |
| hover | Buttons and links | 150 to 200ms colour and transform |

There is no scroll-linked (scrubbed or pinned) motion and no page transitions. It feels alive because of the floating tiles, the marquee and the reveals, not because of heavy effects.

## What the reference does badly (we do not copy these)

- Motion stops at reveals. Subhan asked for award-level animation, so we add a scroll-driven layer on top (see the contract).
- The hero is centred and generic once the tiles are removed. Ours needs the founder portrait or mascot as its anchor.
- The marquee word list ("3D printing", "game development") is a list of services with no proof attached.
- The careers section is padding for a studio of one; we skip it.
- The chat bubble opens a form, not WhatsApp, which is how Indian customers actually reach a business.

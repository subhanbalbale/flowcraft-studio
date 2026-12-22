# DESIGN-CONTRACT: FlowCraft Studio redesign

Status: **APPROVED by Subhan, 22 Dec 2026.**
Mode: Redesign, Reference pipeline (DESIGN-CORE). Reference: slateteams.com (see `REFERENCE-NOTES.md`).
Work happens on a new git branch `redesign`; `main` stays as the live site until you approve the result.

Every product fact below was read from the product's own code on 22 Dec 2026, with the file it came from. Nothing is guessed. Items marked **OPEN** need your answer before that copy is written; until then the page shows "Custom quote" or the item is left out.

---

## 1. Design decisions (Subhan said "your call"; reasons given)

| Area | Decision | Chose X over Y because |
|---|---|---|
| Structure | Slate's structure and motion, our own palette, type and content | Its pill nav, card hero and single accent panel suit a product house; borrowing only the "feel" would mean inventing a layout with no reference |
| Palette | Your logo colours: navy `#0f172a`, off-white `#f5f5f4`, white cards, pink `#ff2e93` for one accent panel per page, muted text `#475569` | Keeps the brand you already have. Slate's teal and yellow are Slate's identity |
| Font | **Outfit** only, self-hosted woff2, weights 400/500/600/700 | Same family as the reference, free, one file. A second body font adds a request for little gain |
| Hero | Mascot in the centre card, MySiteMaker app and the Derby review page on the side cards. The centre card has a `<figure>` slot for `assets/subhan-balbale-founder-flowcraft-studio.jpg` that swaps in when you upload it | You asked for your portrait in the centre later. The mascot already exists so nothing breaks today |
| Floating capsule | Static "Paste your Google Maps link" capsule over the hero, linking to the free grader once Star Scanner launches (until then it says "Free audit, launching soon") | Reuses Slate's best idea with zero JavaScript |
| Motion | CSS only. Links: 400ms background change `cubic-bezier(0.645,0.045,0.355,1)`. Cards: 600ms scale-in `cubic-bezier(0.34,1.45,0.45,1)` on first view. Everything off under `prefers-reduced-motion` | Matches the reference's measured timings without GSAP or WebGL |
| Not copied | Auto-advancing story cards, WebGL canvases, tracking scripts, failing grey text | Breaks your 4G and autoplay rules (see REFERENCE-NOTES "does badly") |

### Contrast table (tool: `contrast.mjs`, run 22 Dec 2026)
| Pair | Ratio | Use |
|---|---|---|
| `#0f172a` on `#f5f5f4` | 16.36:1 pass | all body and heading text |
| `#475569` on `#f5f5f4` | 6.95:1 pass | muted text |
| `#0f172a` on `#ff2e93` | 5.16:1 pass | text on the pink panel |
| `#ffffff` on `#ff2e93` | 3.46:1 **fail** | never used |
| `#ff2e93` on `#f5f5f4` | 3.17:1 (UI/large only) | icons and borders only, never text |
| `#ffffff` on `#0f172a` | 14+ :1 pass | dark pill buttons |

### Type scale (from the reference, rounded)
14 / 16 (body, inputs) / 18 / 20 / 22 / 28 / 36 / 44 / 56 / 64 px. Display line-height 1.05, tracking -0.02em above 14px. `text-wrap: balance` on headings, `tabular-nums` on prices.

### Shape and spacing
Radius 15px cards, 35px panels and media, full pill for buttons and nav. Max width about 1200px; gutters 20px at 375, 108px at 1440. Flat surfaces, one soft shadow on the floating capsule.

### Technical floor
WCAG 4.5:1 text; 16px minimum for body and all inputs; 44x44 touch targets; `:focus-visible` ring; `overflow-x: clip`; `grid-cols-[minmax(0,1fr)]` + `min-w-0`; 0px overflow at 320 and 375; zero third-party JS, zero WebGL, zero autoplay, no `backdrop-filter`.

---

## 2. Verified fact sheet (source of truth for all copy)

### MySiteMaker (Live, https://mysitemaker.in)
Source: `Documents\sitemaker` (`lib/payments.ts`, `lib/home-content.ts`, `data/templates.ts`, `data/niches.ts`, `app/refunds/page.tsx`).
- Price on FlowCraft Studio: **₹3,999 launch offer, ₹4,999 regular, once** (Subhan, 22 Dec 2026: offers will keep rotating, show ₹3,999). Kept in one constant in `build/shell.py`.
- Warning: mysitemaker.in's own code ends the ₹3,999 offer on **26 Dec 2026 00:00 IST** and then charges ₹4,999 (`payments.ts:60,115`). To keep both sites matching, extend `NEXT_PUBLIC_OFFER_ENDS_AT` on mysitemaker.in before then.
- Hosting included, renewal ₹0. Free `yourname.mysitemaker.in` address, or connect your own domain (you buy it, usually ₹800 to ₹1,500 a year; setup is free).
- Flow, in its own words: "Three steps. You see the site before you pay." Pick trade and layout, auto-fill from rough notes or a Google Maps link, preview live, pay once by UPI, live within 24 hours.
- **10 layouts, 5 colour themes, 20 trades.** The old "60 designs" claim is retired and must not appear.
- Each site ships with WhatsApp enquiry buttons, call and directions buttons, LocalBusiness JSON-LD, and an AI-written SEO title and description.
- 3 free layout redesigns; further assisted redesigns ₹1,000 each. Full refund before build.
- Custom tier: "from ₹7,999" (`app/refunds/page.tsx:62`).

### Star Scanner and Subhan's Smart Review System (SSRS), Launching soon
Source: `Documents\Star Scanner\Star Scanner` (`src/lib/pricing.ts`, `entity.ts`, `maps/score.ts`, `ReviewClient.tsx`).
- Name in the app: **"Star Scanner"** (the product) and **"Subhan's Smart Review System (SSRS)"** (the review system). Credit line: "Star Scanner · Subhan's Smart Review System (SSRS) · Engineered by Subhan Balbale · FlowCraft Studio".
- Domain on FlowCraft Studio: **`https://starscanner.flowcraftstudio.in`** (Subhan, 22 Dec 2026), held in one `STARSCANNER_ORIGIN` constant. It does not resolve yet (checked 22 Dec 2026), so the site shows "Launching soon" with no outbound link until the DNS is live. The Star Scanner app itself is still configured for `starscanner.mysitemaker.in` (`apphosting.yaml:31`) and needs the same change.
- **Free grader:** paste a Google Maps link. One score out of 100: reviews against the top 3 nearby competitors (25), search positions on up to 4 local searches (25), your website on 12 checks plus Google's phone speed test (20), rating (15), profile completeness (15). Weights are published. Free, 5 audits a day per visitor.
- **SSRS price: ₹2,000 a month per outlet.** Prepaid plans: 3 months ₹5,000, 6 months ₹9,000 (most popular), 12 months ₹16,000 (works out to ₹1,333 a month). Paid by UPI to Subhan directly, no GST, no auto-charge, no refunds once paid. 2+ outlets: quote on WhatsApp.
- Review flow: QR plaque at the counter (NFC tags are sold separately by FlowCraft). Android in-app browsers hand off to Chrome so Google is already signed in. The customer taps a star and gets a finished draft from a pool written for that business (8 x 6 x 5 x 6 = 1,440 sentence frames, so "1,000+ combinations" is accurate). Personalised mode lets the customer pick up to 3 dishes or services and an occasion. They copy it and post it from their own Google account.
- Ratings 1 to 3 get no draft. They get a private feedback form and a WhatsApp line to the owner, **and by default the same public Google link** ("You can post this publicly too. Nothing here stops you.").
- Google profile connect (paying customers): read-only reply rate, views, calls, directions and search keywords.
- Pre-launch blockers in its checklist: Google Maps API key, Firebase deploy, secrets, email, renewal payment path.

### LeadsFlowPro (in active build, invite-only)
Source: `Documents\leads flow pro` (README, CONTEXT.md, `lib/pipeline/pitch.ts`).
- Search about 280 business types in an area, city, state or all of India through Google Places. Flags businesses with no site of their own (Zomato, Swiggy, Instagram or Petpooja links count as no site). Rule-based pitch reasons that cannot invent a fact. WhatsApp pitch templates, follow-up dates, faceted filters, bulk status, CSV and Google Sheets export, cloud sync.
- 5 to 20 leads per search, 200 leads a day. Access is whitelist only.
- Price on the site: **Ask for a quote** (Subhan, 22 Dec 2026). No figure is published.

### Super-SPA (Subhan Performance Analytics) and monthly SEO retainers
Source: `D:\GitRepos\03-seo-and-geo`.
- Five weighted pillars: technical, content depth against live competitors, local and GBP signals, AI-search citability, conversion and tracking. Also: competitor sitemap analysis, AI-crawler permissions, 40 to 50 word answer checks, Core Web Vitals through Google's public speed API, multi-outlet scans up to 60 pages.
- Each audit produces a report, a competitor file, a GBP file, a prioritised fix list, ready-to-paste schema, robots.txt and llms.txt, and at month end a before and after report and a client PDF.
- Cadence: Day 0 baseline, Day 14 check, Day 30 before and after report. Every report ends in two lists: what Subhan does and what the owner does.
- **Honest limit:** Super-SPA has no backlink index. Its own client guide says paid tools keep link data it does not. Copy may say "you do not pay for ₹15,000 to ₹40,000 a month of SEO tool subscriptions inside your retainer". Copy may not say "replaces Ahrefs or Semrush". Backlink building is manual outreach work, described as such.
- Retainer price: **Ask for a quote** (Subhan, 22 Dec 2026). No figure is published.

### Business software: set up, customised and supported by Subhan (Custom quote)
Source: `D:\GitRepos\archive\Billing-and-POS-Softwares` (its README and each project's LICENSE, read 22 Dec 2026).
These four are open-source projects written by other teams. Subhan installs them on the client's own machine or server, sets them up for the business (menu, GST rates, branches, printers), customises them and supports them. The site says exactly that and credits each project. It never says Subhan wrote them, and never uses another company's brand name (no "Petpooja clone").

| Software | Author and licence | What the client gets (from its README) | Screenshot |
|---|---|---|---|
| OrderRestro restaurant POS | Nodedr Infotech, AGPL-3.0 | counter and dine-in billing with thermal printing, UPI QR at the counter, table map with split and transfer, kitchen display, recipe-level stock deduction, staff PINs and shifts, multi-branch dashboard | project's own `docs/screenshots/` |
| Free GST Billing Software | DiceCodes, MIT | CGST, SGST and IGST worked out from the customer's state, HSN/SAC rates, GSTR-1 and GSTR-3B summaries, thermal and A4 invoices, fully offline | project's own `docs/screenshots/dashboard.png` |
| DRXStore pharmacy and retail POS | GPL-3.0 | barcode billing, batch and expiry tracking, low-stock alerts, customer credit ledger (udhar khata) | none in the project: a drawn illustration, captioned "Illustration" |
| Fleetbase delivery and dispatch | Fleetbase, AGPL-3.0 | live rider GPS, automatic assignment to the nearest rider, customer tracking links over WhatsApp or SMS | project's own `.github/assets/` |

- Screenshots are the projects' own images with a credit line under each. No image is made up to look like a real screen; where none exists the picture is labelled as an illustration.
- AGPL note for client work: if Subhan changes OrderRestro or Fleetbase and runs it for a client over the internet, the changed source must be offered to its users. The page says "open source, so you are never locked in", which is true and a selling point.
- The `subhan-portfolio-v2` copy ("Offline SQLite + ESC/POS", "KOT thermal printing") describes these same tools and is consistent with them.

### NFC counter stands and cards (Custom quote)
Assets exist: `assets/nfc/nfc-google-standee.png`, `nfc-business-card.jpg`, `nfc-keychain.jpg`, `nfc-keyfob.webp`. Old ₹899, ₹999 and ₹499 prices are removed.

### Brands worked with (named with Subhan's OK, 22 Dec 2026)
Logos already on disk, copied into `assets/clients/` at build time, shown as a greyscale logo strip with the brand name as text and alt text:
| Brand | What Subhan did (from the project folders) | Logo file |
|---|---|---|
| Shahi Durbar | website, live at shahidurbar.com (HTTP 200, 22 Dec 2026), for Merchant Foods and Hospitality Pvt Ltd | `aliceingelato website\images\logo-shahi-durbar.png` |
| Ice Cream Factory | website work for the same group | `aliceingelato website\images\logo-ice-cream-factory.png` |
| Alice in Gelato Land | website work for the same group | `aliceingelato website\images\logo-alice-gelatoland.png` |
| B&B Hotel Derby (London, UK) | smart review page | `bb-hotel-derby-smart-review\bb-derby-horizontal-logo.png` |
| Delight Services | Delight Hub, the review and WhatsApp platform FlowCraft Studio built for Delight Services (Subhan, 22 Dec 2026: "we can tell that it is our app") | `fame pilot clone\frontend\public\delight-logo.png` |
The other three from the old list (Abu Zayed Bait Al Mandi, Brite Caterers, Baithak Restaurant) are left out. No invoice figures or contacts appear.

### Founder
Subhan Balbale. Software Engineer, SEO Strategist & Founder of FlowCraft Studio and MySiteMaker. Navi Mumbai. Studying for a BCA at Amity University Online. +91 93724 07018, subhanilyasbalbale@gmail.com. sameAs: LinkedIn, GitHub, Instagram (`_flowcraft.studio`), mysitemaker.in, mysitemaker.in/about.

---

## 3. Page and keyword map (one main query per page, no overlap)

| Page | Main query (title + H1) | Supporting queries (H2s, answers) | Must not target |
|---|---|---|---|
| `index.html` | FlowCraft Studio, Navi Mumbai | software studio founded by Subhan Balbale; products list | individual developer, SEO terms |
| `about.html` | **Subhan Balbale** | Subhan Balbale developer, Subhan Balbale Navi Mumbai, founder of MySiteMaker | "web developer Navi Mumbai" |
| `website-developer-navi-mumbai.html` | **freelance web developer in Navi Mumbai** | independent / solo / full stack developer Navi Mumbai, hire a developer directly, best individual developer in Navi Mumbai (as an H2 buyer guide), Vashi, Nerul, Seawoods, Kharghar, Belapur, Panvel, Airoli (one section, plain text, no doorway pages), Next.js and AI automation developer | the brand name as H1 |
| `sitemaker.html` (+301 from `/mysitemaker`, `/mysitemaker.html`) | MySiteMaker website builder | website for small business India, ₹4,999 website | developer queries |
| `starscanner.html` | Star Scanner free Google Business Profile audit | GBP score vs competitors, website health check | review system price |
| `reviews.html` | Subhan's Smart Review System (SSRS) | Google review system for restaurants, QR review stand, more Google reviews | the free audit |
| `nfc.html` (restored, redirect removed) | NFC Google review stand and NFC business card | tap to review card India | review software |
| `seo-retainers.html` (new) | **local SEO expert in Navi Mumbai** | SEO strategist, Google Business Profile optimization Navi Mumbai, monthly SEO retainer, Super-SPA | web developer queries |
| `custom-software.html` (new) | restaurant POS and GST billing software in Navi Mumbai (setup and support) | pharmacy billing software, offline GST billing, delivery dispatch software, open-source POS with no per-bill commission | website builder queries |
| `leadsflowpro.html` | LeadsFlowPro Google Maps lead finder | leads without website India | |
| `links.html` (new) | none, `noindex, follow` | bio link hub | |
| `404.html` | none, `noindex, follow` | | |

"Best individual developer in Navi Mumbai" is a real-estate results page today (search, 22 Dec 2026). It gets one honest buyer-guide H2 on the local page ("How to pick the best individual developer in Navi Mumbai") rather than a page of its own.

## 4. Content rules
- Each page: 4 to 8 question-headed H2s, each followed by a 40 to 60 word direct answer, then detail. Every `FAQPage` item matches a visible `<details>` block word for word.
- Name the entity, not "we" or "it": Subhan Balbale, FlowCraft Studio, MySiteMaker, Star Scanner, SSRS, Super-SPA, LeadsFlowPro. Always "FlowCraft Studio", never bare "FlowCraft" (an unrelated AI diagram tool owns that name).
- Comparison table on the local page: Subhan directly vs a Navi Mumbai agency vs a template freelancer (who writes the code, who you talk to, turnaround, who owns the code, SEO built in, pricing). Agency and builder price ranges are labelled "typical, varies by provider", as MySiteMaker already does.
- No invented numbers, awards, testimonials or client counts. No PIN code. No em dashes. Humanizer pass on every page.
- One `SITE_ORIGIN` constant in `build/shell.py` drives canonicals, `og:url`, JSON-LD `@id`, sitemap, robots and llms files. Commented launch-day `netlify.app -> flowcraftstudio.in 301!` line in `_redirects`.
- `Person` is `#subhan` on every page (about.html's `#developer` is removed).

## 5. OPEN: facts only Subhan can give
1. **Review gating switch.** SSRS lets an owner switch off the Google link for 1 to 3 star customers (`showGoogleOnLow`, `src/lib/store/common.ts:154-160`). The code itself calls this review gating. While that switch exists, the site can say "every customer gets the same Google link by default", not "zero gating". Fix it in the Star Scanner repo (remove the switch) and the site can say "always".
2. ~~LeadsFlowPro price~~ settled: ask for a quote.
2. ~~Delight Services credit~~ settled: name Delight Services and say FlowCraft Studio built Delight Hub for them.
3. ~~MySiteMaker price~~ settled: ₹3,999 launch, ₹4,999 regular. Extend the offer date on mysitemaker.in so the two sites agree after 26 Dec.
4. ~~Client names~~ settled: 5 brands above.
5. ~~Dispatch software~~ settled: Fleetbase, set up by Subhan.
6. ~~POS screenshots~~ settled: projects' own screenshots, credited; DRXStore gets a labelled illustration.
7. ~~Star Scanner domain~~ settled: `starscanner.flowcraftstudio.in`.
9. ~~Past installs~~ settled: none yet, so the software page says "available to set up" and implies no past installs.
8. ~~SEO retainer price~~ settled: ask for a quote.

## 6. Verification (after build)
`npm run build`; stale-string scan (`SiteMaker` without "My", `₹5,999`, `₹2,999`, `8500`, `₹899`, `₹999`, `₹499`, `#developer`, any 6-digit PIN, gating words); FAQ-to-JSON-LD 1:1 check; `verify.mjs` at 320/375/768/1280/1440; `contrast.mjs`; `graphify update .`; Super-SPA v5 re-audit into `vault/personal/flowcraft-studio`; Agent vs Owner off-page list.

# DESIGN-CONTRACT v2: FlowCraft Studio on Next.js + Firebase

**Status: waiting for Subhan's `approve`.** Accent colour is decided (blue). Items still marked *recommended, your pick needed* are final once you approve.

Visual reference for this contract: `mockups/home-v2.html` and its screenshots.

Reference: https://web-ignite.de/ (teardown in `REFERENCE-NOTES.md`). The verified facts and prices in `DESIGN-CONTRACT-static-v1.md` still apply; only design, stack and copy length change.

## 1. Look and feel (cloned from the reference, own identity)

| Decision | Choice |
|---|---|
| Structure | Same rhythm as web-ignite: top bar, pill header, centred split-weight hero with floating 3D tiles, dark marquee, numbered service rows, work cards, dark audit panel, process steps, tools cards, project configurator, dark footer |
| Dark sections | Yes, like the reference: top bar, marquee, audit panel, footer. Everything else light. *Recommended, your pick needed* |
| Accent colour | **Blue `#1d4fd8`**, chosen by Subhan on 22 Dec 2026 after seeing both mockups. White on blue 6.64:1. The logo keeps its pink dot |
| Ink, muted, ground | `#0a1320`, `#4a5566`, `#f2f5f9` (all AA, checked with contrast.mjs) |
| Font | Plus Jakarta Sans 300 to 800, self-hosted (free, OFL, the reference's own font). Uppercase headings with key words in 800, the rest in 300 |
| Shapes | Pills for buttons and chips, 16 to 22px cards, 28px panels, CSS 3D icon tiles |
| Hero anchor | 3D tiles for Websites, Reviews, Software and Local SEO around the headline |
| Brands | The five client logos in an endless sliding row of white cards, which pauses on hover |
| Founder section | "Meet Subhan Balbale" on the home page and the About page. Until Subhan sends a portrait, the card shows the mascot, which looks toward the cursor and reacts when tapped. The portrait replaces it in one step when it arrives |
| Custom cursor | A blue dot with a trailing ring. The ring becomes a soft halo over buttons and links, a filled blue circle with an arrow over cards, and white on dark sections. Buttons pull slightly toward the cursor. Desktop mouse only; phones and "reduce motion" keep the normal cursor |
| Floating WhatsApp button | None. WhatsApp sits in the header, the planner and the footer |
| Dark colour | Subhan found the dark cards distracting (22 Dec). Content sections stay light; only the thin marquee band and the footer are dark |
| Page order | One idea per section: hero, brands, "Which one do you need?" (prices), what Subhan builds (3 rows), Google reviews (SSRS) with the free audit, founder, products, lead form, footer. Each product is explained in one place only, and the meaning comes before the product name |
| Lead form | Replaces the planner. Three questions, one at a time, with tap-to-answer buttons and a progress bar: what you need, when you want to start, then name and WhatsApp number. Thank-you screen with reply hours. In the build, each lead is saved to Firestore and sent to Subhan's phone straight away |
| Positioning and copy | From `COPY.md`: MySiteMaker (₹3,999) is for businesses that only need to be online; custom websites, online stores and software are built by Subhan on a quote and ranked with Super-SPA. A "Two ways to get online" section makes that split clear, and a products section lists Super-SPA (in daily use), Star Scanner as the home of Subhan's Smart Review System (launching soon), MySiteMaker (live) and LeadsFlowPro (under maintenance). The dark section on the home page is SSRS itself, with the free audit as a strip below it |
| Copy length | Short. At most about 40 visible words per section, one idea per screen; details live on the product pages |

## 2. Motion (reference motion plus a scroll layer, because you asked for award-level)

| Layer | What it does |
|---|---|
| From the reference | Headline lines unclip upward, blocks fade up with an 80ms stagger, 3D tiles pop in and float, marquee loops, blue or pink blur blobs drift |
| Added on top (GSAP ScrollTrigger + Lenis smooth scroll) | Hero tiles follow the mouse and spread apart as you scroll. The process steps pin while the step number scrubs. Work cards tilt on hover. Numbers count up. Page transitions fade between routes |
| Rules | Transform and opacity only, no layout jank. Everything turns off under "reduce motion". All text is in the HTML for Google before any script runs |

Motion level: *recommended: reference plus scroll layer, your pick needed.* The alternatives are reference CSS only (lighter) or a WebGL hero (heaviest, slower on cheap phones).

## 3. Stack

| Part | Choice | Why |
|---|---|---|
| Framework | Next.js 16 + React 19 + TypeScript + Tailwind 4 | Same versions as Star Scanner, so one stack across your products |
| Data | Firestore (content, prices, leads), Storage (images) | Admin edits go live without a redeploy |
| Rendering | Public pages pre-rendered; an admin save refreshes only the changed pages | Fast pages, good SEO |
| Admin login | The signed, 12-hour cookie session from Star Scanner's `adminSession.ts`, with its own secret | Proven in your code; one operator |
| Hosting | Firebase App Hosting. *Recommended, your pick needed* (the other option is staying on Netlify) | Same setup as Star Scanner |
| Firebase project | A new project for FlowCraft Studio. *Recommended, your pick needed* | Keeps the site's data apart from Star Scanner's paying customers |
| URLs | Clean URLs (`/sitemaker`); old `.html` addresses 301 to them | Nothing ranks yet, so the move is safe now |

## 4. Admin panel, version 1 (my call)

1. **Leads inbox**: quote form and configurator submissions, status (New, Contacted, Won, Lost), notes, source page.
2. **Prices and offers**: MySiteMaker price and offer end date, review system plans. The offer badge hides itself when the date passes.
3. **Product status**: Star Scanner "Launching soon" or "Live", LeadsFlowPro "Invite only" or "Open".
4. **Work**: add or edit case studies with logo, screenshots, link, and a required "client gave permission" tick.
5. **SEO per page**: title and description with length warnings, plus a Google and WhatsApp preview.
6. **FAQs per page**: edits update the FAQ schema automatically.

Version 2, later: blog and guides, real testimonials with consent, and a GSC and GA4 dashboard.

## 5. Build order (you see each phase before the next starts)

1. Scaffold, design system and the **home page** only, verified at 320 to 1440 with motion frames. You review it.
2. The other pages: developer, MySiteMaker, Star Scanner, reviews, NFC, LeadsFlowPro, SEO, software, about.
3. Admin panel and Firestore wiring, quote form and configurator.
4. Deploy, redirects, sitemap, Search Console.

## 6. Not copied from web-ignite

Its name, logo, copy, photos, project mockups, careers section and chat form. Our chat button opens WhatsApp.

## 7. Portrait and personal ranking (so a search for "Subhan Balbale" shows you with your photo)

What we build:
- One person, one id. Star Scanner and MySiteMaker already point every page at `https://mysitemaker.in/about#subhan` as the canonical Person record (see Star Scanner `src/lib/entity.ts`). The new site uses the same `@id`, so search engines see one Subhan Balbale across all three sites.
- The About page becomes the single home of the "Subhan Balbale" entity: the portrait, the name as H1, and `ProfilePage` + `Person` schema with `image` pointing at the portrait and `sameAs` linking LinkedIn, GitHub, Instagram and mysitemaker.in.
- The portrait file is named `subhan-balbale.jpg`, with descriptive alt text and its own `ImageObject` (width, height, caption). The About page's share preview uses it.
- The home founder section, the llms files and every product page credit link to the About page, so Google and AI assistants meet the same person and photo everywhere.

What only you can do:
- Use the **same photo** on LinkedIn, GitHub, Instagram and anywhere you are listed. Matching photos help Google link your profiles into one person.
- After launch, submit the site in Search Console. When a Google knowledge panel appears for your name, claim it with "Get verified".
- Build mentions on other sites: credit links on client sites, a MySiteMaker launch on Product Hunt, LinkedIn articles, interviews or podcasts.

Honest limit: Google and AI assistants decide whether to show a knowledge panel or a photo. We can give them everything they need, but no one can force it.

Portrait to send: a recent photo of your face, at least 1200px tall, plain or soft background, good light, the same one you will use on LinkedIn.

## 8. Instagram accounts (checked 22 Dec 2026)

- Personal: instagram.com/__subhan.10_ goes in the Person `sameAs`. Today it says "AI Engineer & Software Architect", "Creator of LeadsFlowPro & SiteMaker", "Dubai" and links to flowcraftstudio.netlify.app. Every one of those clashes with the site, Star Scanner and MySiteMaker, so the bio is fixed before the link is added.
- Studio: instagram.com/_flowcraft.studio goes in the Organization `sameAs` only. Star Scanner's `FOUNDER_SAME_AS` lists it under the Person; move it to the studio record there too. Its bio still sells "Motion Videos" and links to the old netlify domain.
- The personal profile photo is 150px, full body, at night. It cannot be the portrait.

Subhan is based in Ulwe, Navi Mumbai (confirmed 22 Dec). Final bios for both Instagram accounts and LinkedIn are in `PROFILE-BIOS.md`.

Both links point to the new site's About page (personal) and home page (studio) on launch day.

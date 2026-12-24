# Design contract v3: FlowCraft Studio, "Playful and clear"

**Status: approved by Subhan on 24 December 2026.** Drawings of Home come next; website code starts only after those are approved.

Drawings: https://claude.ai/artifact/9KsBhfQbFDF5j9rv7GP8sb (row D and "Pictures for D"). The rules behind this contract are in `REDESIGN-PROMPT.md`; the facts are in `REDESIGN-AUDIT.md`. The previous contract is kept in `DESIGN-CONTRACT-v2-blue.md`.

## 1. What Subhan decided

| Question | Decision |
|---|---|
| Direction | D: the feel of family.co, with our own characters |
| Delight Hub and the Delight Services logo | Both come off the site |
| Price for custom websites | "Written quote" only, no starting price |
| Client work | Shahi Durbar and B&B Hotel Derby may be shown. Subhan confirms he has permission |
| Portrait | Subhan sends it later. Until then his name in large type, no AI face |
| Quotes and results | None until real ones arrive. No empty boxes and no made-up ones |
| Hero icon tiles | Replaced by the characters |
| Cartoon mascot | Removed |
| Custom mouse cursor | Removed |
| Moving logo slider | Replaced by two project cards |

## 2. What we take from the reference

Measured on https://family.co on 24 December 2026.

| We take | We do not take |
|---|---|
| White page, centred hero, one idea per section, a lot of space | Its characters, pictures, words, font or code |
| Friendly flat characters around the headline on computers, in one row on phones | Its app-only layout |
| Headings 68px on computers and 44px on phones in the hero, 44px and 32px in sections | Its light grey small text |
| Quick button response, 100 to 200 milliseconds | |

## 3. Colours

| Name | Colour | Used for |
|---|---|---|
| Ink | `#1F1A2E` | Text, main buttons |
| White | `#FFFFFF` | Page background |
| Soft grey | `#F6F4F1` | Second button, quiet areas |
| Grey text | `#5D586B` | Supporting text on white (6.83:1) |
| Card text | `#4A4459` | Supporting text on coloured cards (7.7:1 or more) |
| Marigold, berry, tomato, green, sky, lilac | `#FFBF35` `#E8336D` `#FF6542` `#16B26B` `#46AEFF` `#9B84FF` | Characters and pictures only, never small text |
| Card tints | `#FFF1CF` `#FFE4EC` `#E2F2FF` `#DDF5E8` `#ECE7FF` | One tint for each service, the same on every page |
| Error text | `#B4123F` | Form errors, always with words (6.78:1) |

- **Service tints:** websites marigold, reviews pink, Google growth sky, software lilac, projects green.
- **No dark sections.** The footer is soft grey. The site stays light when the phone is in dark mode.
- **Logo:** the present mark stays as it is, beside the name.

## 4. Type

| Use | Font | Computer | Phone |
|---|---|---|---|
| Hero heading | Gabarito 600 | 60 to 64px | 40px |
| Section heading | Gabarito 600 | 44 to 52px | 30 to 34px |
| Card heading | Gabarito 600 | 27px | 26px |
| Body | Figtree 400 to 700 | 17 to 20px | 16 to 17px |

Both fonts are free and will be hosted on our own site. Headings are in normal sentence case. No text is smaller than 14px, and body lines stay under 75 characters.

## 5. Layout and shapes

| Item | Rule |
|---|---|
| Page width | 1200px at most; 20px side margin on phones |
| Space between sections | 120 to 160px on computers, 72 to 88px on phones |
| Corners | Cards 28px, buttons fully round, phone frames 28px |
| Buttons | Main: ink with white words. Second: soft grey. At least 48px tall, and they always show words |
| Shadows | Almost none. Colour and space separate things |
| Tap areas | At least 44px |
| Focus | A 3px ink outline with a gap, visible on every link and button |
| Variety | Cards of different sizes. No row of three equal icon cards. Not every section is centred |

## 6. Pictures and characters

- **The cast:** shop, chai, star, map pin, phone, bag, tooth, cupcake and salon bottle. Flat colour, simple faces, ink arms and legs. They are drawn as code (SVG), so they stay sharp and light.
- **One job each:** shop for websites, star for reviews, pin for Google growth, phone for software. They support the words and never replace them.
- **How many:** about five characters in the Home hero, one or two in other sections, and none beside client work, prices or the form.
- **Scenes:** counter, QR stand, salon, clinic, cafe and street are drawn. The four shops carry a visible "Example, not a client" label that never covers a character. The QR stand uses a real, tested code.
- **Hand with phone:** not made. The phone character and real screens in a plain phone frame do that job.
- **Product screens:** real captures only. Demo details are labelled "Demo data" or "Example".
- **Record:** every picture gets a line in `web/IMAGE-SOURCES.md` with how it was made, the date and its label.

## 7. Motion

| Moment | What happens |
|---|---|
| Hero | The characters pop in once, then a real product screen comes to life once: a Google listing turns into a report, on phones too. All of it settles within 5 seconds |
| Home story | One scroll scene on the street: a grey shop gets its website, then reviews, then a dashboard, and turns bright. Labelled "Example" |
| Work | A project's screen grows into its own page where the browser supports it; elsewhere the page simply opens |
| Small touches | Buttons, form steps and the menu respond within 200ms |

Only position, size and opacity move. Words are never hidden while waiting for motion. With reduced motion on, or JavaScript off, everything is visible and still. No new library is needed, and the present smooth-scroll library (Lenis) is removed so that scrolling feels normal.

## 8. Pages

Menu: **Websites · Google growth · Software · Work · About**, plus the **Start a project** button. All present addresses stay.

| Page | The one section made only for it |
|---|---|
| Home `/` | The street story |
| Websites `/website-developer-navi-mumbai` | A live site you can scroll, and "ready or custom?" help |
| Google growth `/seo-retainers` | A sample monthly report, labelled "Sample report" |
| Software `/custom-software` | A working product screen; other makers' systems in a separate, credited area |
| Reviews `/reviews` | The customer's four taps, shown on a phone |
| QR and NFC `/nfc` | The stand, from tap to page |
| Star Scanner `/starscanner`, MySiteMaker `/sitemaker` | Short handover pages with real screens |
| LeadsFlowPro `/leadsflowpro` | "Under maintenance", with "Tell me when it is back" |
| Work `/work`, `/work/shahi-durbar`, `/work/bb-hotel-derby` (new) | Project stories |
| About `/about` | Name in large type, then the portrait when it arrives |
| Contact `/contact`, Privacy `/privacy` (new) | The form and hours; a simple privacy draft for Subhan to review |
| Links `/links` and the 404 page | New style only |

**Home, in order:** hero, proof strip, what do you need, a real project, software we built, how it works, who you will work with, questions, start. At most 9 phone screens. The coloured cards in drawing D become the four "What do you need?" doors, each with its price or "Written quote". On phones a real product screen closes the hero.

## 9. Words

- **Headline:** "Get your business online, found on Google and easier to run."
- **Buttons:** "Tell us what you need", "Message on WhatsApp", "See the live site", "Get my free Google report".
- Simple English in short sentences. No jargon on sales pages, no em dashes, no false urgency, and no promise of rankings, reviews or sales.
- Every customer gets the same Google review link. We never write that only happy customers are asked.
- Prices come from `web/src/lib/settings.ts` and `/admin`, never typed into a page.

## 10. Facts to put right during the build

- Every wrong fact and page bug in sections 4 and 5 of `REDESIGN-AUDIT.md` is fixed, including "launching soon" for Star Scanner.
- Every price and product fact is compared with the live products on the day of release.
- Delight Hub: no mentions left on any page or in the `llms` text. Its images are deleted only after Subhan confirms.
- Shahi Durbar, Ice Cream Factory and Alice in Gelato Land are shown as one client group.
- The LeadsFlowPro label follows its status in `/admin`. No price and no "Try it" button while it is down.
- Star Scanner gets a payment link only if it can approve orders. Otherwise we link only to the free report.

## 11. Not allowed

Dark sections, gradients, glass effects, floating WhatsApp button, custom cursor, logo slider, countdowns, invented clients, quotes, stars or numbers, other people's software shown as ours, stock people, outside scripts, and copies of family.co's artwork.

## 12. Still needed from Subhan

None of these stops the Home drawing.

| Item | Needed for |
|---|---|
| Portrait, at least 1200px tall | Home and About |
| One client quote and one dated result | Project pages |
| Yes or no: may we say Super-SPA is used for every client? | Google growth page |
| Which untested open-source systems to remove or mark "on request" | Software page |
| Telegram secrets, and the `www` address fix | Lead alerts and visitors who type www. Exact steps come before launch |

## 13. What happens after `approve`

1. Home is drawn in sets of one to three sections, phone and computer side by side, and each set is approved.
2. Home is built on a new branch and previewed on this computer.
3. The other pages follow in the order given in the prompt.
4. The checks in section 12 of `REDESIGN-PROMPT.md` run, with evidence.
5. Commit, push and deploy each need their own yes.

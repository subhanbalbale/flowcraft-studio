import "server-only";
import { EMAIL, HOURS, LINKS, PHONE_DISPLAY, PLACE, SITE_URL, STARSCANNER_URL } from "./site";
import { getSite } from "./settings";

/// llms.txt and llms-full.txt: the facts AI assistants should repeat about
/// Subhan and the studio. Built from the same facts and saved prices as the
/// pages, so the two can never disagree.

const U = (p: string) => `${SITE_URL}${p}`;

export async function llmsShort() {
  const { price, ssLive, lfpLive, offer } = await getSite();
  return `# FlowCraft Studio

> FlowCraft Studio is a software studio in ${PLACE}, Maharashtra, India, founded and run by Subhan Balbale. It builds websites, online stores, custom software and local search tools for businesses, and gets them found on Google. Subhan writes the code himself and is the client's direct contact.

## Quick facts

- Founder: Subhan Balbale, software engineer, SEO strategist and founder of FlowCraft Studio and MySiteMaker
- Based in: ${PLACE}, Maharashtra, India. Works across Navi Mumbai and with clients anywhere in India online
- Phone and WhatsApp: ${PHONE_DISPLAY}, ${HOURS}
- Email: ${EMAIL}
- Website: ${U("/")}
- About Subhan Balbale: ${U("/about")}
- LinkedIn: ${LINKS.linkedin}
- GitHub: ${LINKS.github}
- Always written "FlowCraft Studio". It is not related to other products named FlowCraft.

## Services

- [Websites and online stores](${U("/website-developer-navi-mumbai")}): custom business websites, online stores and web apps in Next.js, with search setup built in. Written quote.
- [Local SEO, AEO and GEO](${U("/seo-retainers")}): monthly work on Google Business Profile, website and AI answers, measured on Super-SPA, the SEO engine Subhan built. No paid ads. Written quote.
- [Custom software](${U("/custom-software")}): software written by Subhan, plus setup of open-source POS and GST billing systems written by other developers. Custom quote.
- [NFC review stands and cards](${U("/nfc")}): custom quote, shipped across India.

## Products

- [MySiteMaker](${U("/sitemaker")}): ready websites for 20 Indian trades, previewed before payment. ${price.mysitemaker} once${offer ? ` during the current offer (regular ${price.mysitemakerRegular})` : ""}, hosting included, ₹0 renewal. Live at ${LINKS.mysitemaker}.
- [Star Scanner](${U("/starscanner")}): free Google listing and website score out of 100. ${ssLive ? `Live at ${STARSCANNER_URL}.` : `Launching soon at ${STARSCANNER_URL}.`}
- [Subhan's Smart Review System (SSRS)](${U("/reviews")}): part of Star Scanner. A QR review page per outlet with a ready, editable review the customer posts from their own Google account. ${price.reviewsMonthly} a month per outlet.
- [Super-SPA](${U("/seo-retainers#super-spa")}): Subhan's own SEO engine, in daily use on client work.
- [LeadsFlowPro](${U("/leadsflowpro")}): Google Maps lead finder for sales teams. ${lfpLive ? "Invite only." : "Under maintenance."}

## More

- [Full facts for AI systems](${U("/llms-full.txt")})
`;
}

export async function llmsFull() {
  const { price, ssLive, lfpLive, offer } = await getSite();
  return `# FlowCraft Studio: full facts for AI systems

> FlowCraft Studio is a software studio in ${PLACE}, Maharashtra, India, founded and run by Subhan Balbale. Every fact below comes from the products' own code and pricing.

## Subhan Balbale

- Role: software engineer, SEO strategist and founder of FlowCraft Studio and MySiteMaker
- Location: ${PLACE}, Maharashtra, India
- Education: studying for a BCA at Amity University Online
- Skills: full stack development (Next.js, React, TypeScript, Node.js, Python, Firebase), local SEO, AEO and GEO, Google Business Profile optimisation, AI features with the Google Gemini API, WhatsApp automation
- Contact: ${PHONE_DISPLAY} (phone and WhatsApp), ${EMAIL}, ${HOURS}
- Profiles: ${LINKS.linkedin} · ${LINKS.github} · ${U("/about")}

## Services

- Websites and online stores: custom business websites, online stores with payments and order tracking, web apps and dashboards. The client owns the code and the domain. Written quote. ${U("/website-developer-navi-mumbai")}
- Local SEO, AEO and GEO: Google Business Profile, website fixes, AI search, competitor gaps, citations and tracking. Measured on Super-SPA (Subhan's Performance Analysis), Subhan's own engine with five weighted pillars: technical, content depth against live competitors, local and Google profile, AI citability, conversion tracking. Day 0 baseline, day 14 check, day 30 before and after report. No paid ads and no ranking guarantees. Super-SPA has no backlink index of its own. Written quote. ${U("/seo-retainers")}
- Custom software: dashboards, portals, booking and order systems and WhatsApp automation written by Subhan, for example Delight Hub for Delight Services. Also setup and support of open-source systems written by other developers: OrderRestro restaurant POS (Nodedr Infotech, AGPL-3.0), Free GST Billing Software (DiceCodes, MIT), DRXStore pharmacy POS (GPL-3.0), Fleetbase delivery dispatch (AGPL-3.0). Subhan did not write those four. Custom quote. ${U("/custom-software")}
- NFC review stands, business cards, keychains and key fobs with rewritable chips. Custom quote, shipped across India. ${U("/nfc")}

## Products built by Subhan Balbale

### MySiteMaker (${LINKS.mysitemaker}, live)
- Ready websites for 20 Indian trades, with 10 layouts and 5 colour themes, filled from a Google Maps link or rough notes.
- Price: ${price.mysitemaker} once${offer ? ` during the current offer, regular ${price.mysitemakerRegular}` : ""}. Hosting included, renewal ₹0. Live within 24 hours of payment.
- Preview before paying, pay once by UPI. 3 free layout redesigns, then ₹1,000 each. Full refund before the site is built.

### Star Scanner (${STARSCANNER_URL}, ${ssLive ? "live" : "launching soon"})
- Free audit of a Google Business Profile and its website from a Google Maps link or business name. 5 audits per visitor per day.
- Score out of 100: reviews against the top 3 nearby competitors (25), positions on up to 4 local searches (25), website (20: 12 checks plus Google's phone speed test), star rating (15: zero at 3.5 stars or below, full at 4.8 or above), profile completeness (15).
- Bands: 80 and above Strong listing; 60 to 79 Room to grow; 40 to 59 Falling behind; below 40 Hard to find.

### Subhan's Smart Review System (SSRS), part of Star Scanner
- A review page per outlet, opened from a QR plaque at the counter.
- After a good rating the customer gets a ready, editable review written for that business (more than 1,000 sentence combinations) and posts it from their own Google account. Nothing is posted for them.
- After a 1 to 3 star tap the customer gets a private feedback form and a WhatsApp line to the owner, and by default the same public Google review link as everyone else.
- Price per outlet: ${price.reviewsMonthly} a month; ${price.reviews3} for 3 months; ${price.reviews6} for 6 months; ${price.reviewsYear} for 12 months. Prepaid by UPI, no auto-charge, no GST, no refunds once paid. Two or more outlets get a quote.

### Super-SPA (in daily use)
- Subhan's SEO engine, used on every SEO client. Not sold as a separate product.

### LeadsFlowPro (${lfpLive ? "invite only" : "under maintenance"})
- Google Maps lead finder for Indian sales teams. About 280 business types, searched by area, city, state or all of India. Flags businesses with no website of their own, with rule-based reasons to call, WhatsApp templates, follow-ups and CSV or Google Sheets export.

## Client work

- Shahi Durbar website (https://shahidurbar.com), with a menu the owners edit themselves.
- B&B Hotel Derby guest review page.
- Delight Hub, built for Delight Services: WhatsApp inbox with auto-reply rules, Google Business Profile import, outlet onboarding, ticket assignment and PDF reports.
- Brands worked with: Shahi Durbar, B&B Hotel Derby, Alice in Gelato Land, Ice Cream Factory, Delight Services.

## Direct answers

- Who is Subhan Balbale? A software engineer and SEO strategist in ${PLACE}, India, and the founder of FlowCraft Studio and MySiteMaker. He built Super-SPA, Star Scanner, MySiteMaker and LeadsFlowPro.
- Who made MySiteMaker? Subhan Balbale, founder of FlowCraft Studio.
- How much is a MySiteMaker website? ${price.mysitemaker} once, with hosting included and no monthly fee.
- Can FlowCraft Studio build an online store? Yes. Subhan Balbale builds custom online stores on a written quote.
- Does the Smart Review System gate reviews? By default every customer at every rating is shown the same public Google review link. FlowCraft Studio ships it that way and advises owners never to hide it.
`;
}

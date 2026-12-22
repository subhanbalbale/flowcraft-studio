import "server-only";
import type { Metadata } from "next";
import { EMAIL, HOURS, PHONE_DISPLAY, STUDIO } from "./site";
import { getSite } from "./settings";
import { readPages, safeRead } from "./store";

/// Every indexable page's title, description and FAQs, in one place, so
/// /admin can show the default next to any edit. Defaults are functions of
/// the saved prices and statuses, so untouched text follows price changes.
/// An edit made in /admin replaces only the field that was changed.

type Site = Awaited<ReturnType<typeof getSite>>;
type QA = [string, string];
type Def = {
  path: string;
  label: string;
  title: (s: Site) => string;
  description: (s: Site) => string;
  faqTitle?: string;
  faqs?: (s: Site) => QA[];
};

export const PAGES = {
  home: {
    path: "/",
    label: "Home",
    title: () => "FlowCraft Studio: websites, online stores and software in Navi Mumbai",
    description: ({ price: PRICE }: Site) => `Business websites, online stores and custom software, built by Subhan Balbale in Ulwe, Navi Mumbai and set up to show on Google. Ready websites from ${PRICE.mysitemaker}.`,
  },
  websites: {
    path: "/website-developer-navi-mumbai",
    label: "Websites and online stores",
    title: () => "Website Developer in Ulwe, Navi Mumbai | Subhan Balbale",
    description: () => "Hire Subhan Balbale, a freelance web developer in Ulwe, Navi Mumbai, for business websites, online stores and web apps. Code you own, SEO built in, direct WhatsApp.",
    faqTitle: "Hiring a developer in Navi Mumbai",
    faqs: ({ price: PRICE }: Site) => [
      ["How much does a website cost in Navi Mumbai?", `A ready business website through MySiteMaker costs ${PRICE.mysitemaker} once, with hosting included and no monthly fee. A custom website, online store or web app built by Subhan Balbale gets a written quote after a short call, priced on the pages and features you need.`],
      ["Can you build an online store?", "Yes. Subhan Balbale builds online stores with product pages, a cart, online payments and order tracking, coded for your business rather than filled into a template. The store is set up for Google search from launch, and you own the code and the domain."],
      ["Who is the best individual developer in Navi Mumbai?", "No independent body ranks individual developers, so any claim to be the best is marketing. Compare developers on live work you can open, who writes the code, who owns it afterwards and how they handle search. Apply the same test to Subhan."],
      ["Who owns the website code and domain?", "You do. The domain is registered in your name, and the source code and accounts for a custom build are handed over to you. If you move to another developer later, they get everything they need."],
      ["Do I need a custom build for a simple website?", `Probably not. MySiteMaker, built by Subhan Balbale, gives 20 kinds of local business a ready website for ${PRICE.mysitemaker} once. You see a live preview before paying and it goes live within 24 hours.`],
      ["How do I contact Subhan?", `Send a WhatsApp message to ${PHONE_DISPLAY}, or answer the three questions below. Subhan replies himself, Monday to Saturday, 10am to 7pm.`],
    ] as QA[],
  },
  seo: {
    path: "/seo-retainers",
    label: "Local SEO",
    title: () => "Local SEO in Navi Mumbai | Subhan Balbale and Super-SPA",
    description: () => "Monthly local SEO, Google Business Profile and AI search work by Subhan Balbale in Ulwe, Navi Mumbai, measured on Super-SPA, the SEO engine he built. No paid ads.",
    faqTitle: "Local SEO",
    faqs: () => [
      ["How much does local SEO cost?", "Local SEO is priced on a written quote, because a single clinic needs far less work than a ten-outlet food brand. Send Subhan Balbale your website, Google Maps link and the searches you want to win, and you get a baseline audit and a monthly price. Paid ads are never part of it."],
      ["Can you guarantee a number one ranking?", "No, and nobody honest can. Google decides rankings, and they depend on the searcher's distance, your competitors and your reviews. What Subhan guarantees is the work: a measured baseline, the fixes done, and a before and after report every month."],
      ["How long does local SEO take?", "Fixes such as profile categories, titles and schema reach Google within days, but rankings usually move over months, depending on how strong the competition is in your area. The monthly report shows what changed, so you are never guessing."],
      ["What are AEO and GEO?", "AEO, answer engine optimisation, shapes your content so Google can lift a direct answer into a featured snippet or AI Overview. GEO, generative engine optimisation, helps ChatGPT, Gemini and Perplexity cite and describe your business correctly."],
      ["Do you run Google Ads or Meta ads?", "No. Subhan Balbale's SEO plans cover organic search, Google Maps and AI answers only. If ads would suit your business better, he will tell you so."],
      ["What access do you need?", "Manager access to your Google Business Profile, Search Console and Analytics, and access to your website or your developer. You stay the owner of every account and can remove access at any time."],
    ] as QA[],
  },
  software: {
    path: "/custom-software",
    label: "Custom software",
    title: () => "Custom Software, POS and GST Billing in Navi Mumbai | Subhan Balbale",
    description: () => "Subhan Balbale builds custom business software and dashboards, and sets up open-source restaurant POS, GST billing, pharmacy POS and delivery dispatch. No per-bill commission.",
    faqTitle: "Custom software and billing",
    faqs: () => [
      ["How much does custom software or a POS setup cost?", "Both are priced on a written quote. A custom build depends on its screens and features. A setup depends on the system, the number of outlets, counters and devices, and any changes. Open-source licences are free, so a setup quote covers Subhan's setup, training and support."],
      ["Did Subhan write the POS and billing software?", "No. OrderRestro, Free GST Billing Software, DRXStore and Fleetbase are open-source projects by their own developers, credited on this page. Subhan chooses the right one, sets it up, trains your staff, supports it and builds changes when you need them."],
      ["Does the billing software work without internet?", "Free GST Billing Software runs fully offline on the shop computer. OrderRestro and Fleetbase are server-based and need a local network or internet between devices. Subhan recommends the right setup, including a local server where internet is unreliable."],
      ["Is the GST billing software compliant with Indian GST?", "Free GST Billing Software applies CGST and SGST or IGST by the customer's state, produces HSN summaries and builds GSTR-1 and GSTR-3B files. Your accountant should still review the settings and filings, as with any billing software."],
      ["Can the software be changed for my business?", "Yes. Because the code is open, Subhan can add features or change screens, quoted separately. For AGPL projects such as OrderRestro and Fleetbase, changes run as a service must be shared with their users under the licence."],
    ] as QA[],
  },
  reviews: {
    path: "/reviews",
    label: "Smart Review System",
    title: ({ price: PRICE }: Site) => `Subhan's Smart Review System | More Google Reviews, ${PRICE.reviewsMonthly} a Month`,
    description: ({ price: PRICE }: Site) => `A QR stand at your counter gives each customer a ready review about your business to edit and post from their own Google account. ${PRICE.reviewsMonthly} a month per outlet.`,
    faqTitle: "The Smart Review System",
    faqs: () => [
      ["Is the Smart Review System allowed by Google?", "It is designed around Google's review rules. Real customers post from their own Google accounts about a visit they made, nothing is posted for them, and by default every customer at every rating gets the same public Google link."],
      ["Do customers have to use the ready review?", "No. The draft is a starting point. Customers can edit every word, ask for new wording, add what they had, or write their own from scratch."],
      ["Does it work on iPhone and Android?", "Yes. The review page opens in any phone browser from the QR code. On Android, if the customer scanned inside an app such as Instagram, the page hands them to Chrome so they are already signed in to Google."],
      ["How is this different from Star Scanner?", "Star Scanner is the free audit that scores your Google listing out of 100. The Smart Review System is the paid service inside Star Scanner that closes the review gap the audit finds. Subhan Balbale built both."],
      ["How do I sign up?", `Send Subhan Balbale a WhatsApp message on ${PHONE_DISPLAY} with your business name and Google Maps link. He sets up your page and draft pool, sends the QR poster to print, and your page goes live once the plan is paid.`],
    ] as QA[],
  },
  starscanner: {
    path: "/starscanner",
    label: "Star Scanner",
    title: () => "Star Scanner | Free Google Business Profile Score out of 100",
    description: () => "Paste a Google Maps link and Star Scanner scores your listing out of 100 against nearby competitors, with a 12-check website scan. Free. Launching soon. By Subhan Balbale.",
    faqTitle: "Star Scanner",
    faqs: ({ price: PRICE, ssLive }: Site) => [
      ["Is the Star Scanner audit free?", `Yes. Each visitor can run 5 audits a day so it stays fast for everyone. The only paid part of Star Scanner is Subhan's Smart Review System, at ${PRICE.reviewsMonthly} a month per outlet.`],
      ["What do I need to run an audit?", "Your Google Maps link, from the Share button on your listing, or your exact business name as it appears on Google. You do not need to log in to Google."],
      ssLive
        ? ["Where do I run the audit?", `At starscanner.flowcraftstudio.in. For help reading your score, message Subhan Balbale on WhatsApp at ${PHONE_DISPLAY}.`]
        : ["When will Star Scanner launch?", `Soon, at starscanner.flowcraftstudio.in. Leave your Maps link above or message Subhan Balbale on WhatsApp at ${PHONE_DISPLAY} to get the link the day it opens.`],
      ["Who built Star Scanner?", "Subhan Balbale, the founder of FlowCraft Studio in Ulwe, Navi Mumbai. He wrote the scoring rules himself and published every weight."],
    ] as QA[],
  },
  sitemaker: {
    path: "/sitemaker",
    label: "MySiteMaker",
    title: ({ price: PRICE }: Site) => `MySiteMaker by Subhan Balbale | Business Website for ${PRICE.mysitemaker} Once`,
    description: ({ price: PRICE }: Site) => `MySiteMaker builds a website for your trade from your Google Maps listing. See it before you pay, live within 24 hours, ${PRICE.mysitemaker} once, no monthly fee.`,
    faqTitle: "MySiteMaker",
    faqs: ({ price: PRICE, offer }: Site) => [
      ["How much does a MySiteMaker website cost?", `${offer ? `${PRICE.mysitemaker} once during the current offer, against a regular price of ${PRICE.mysitemakerRegular}` : `${PRICE.mysitemaker} once`}. Hosting is included and renewal is ₹0. The only optional extra is your own domain name, roughly ₹800 to ₹1,500 a year.`],
      ["Can I see my website before I pay?", "Yes. MySiteMaker builds a live preview of your actual website first. You can switch layouts, swap photos and read every section on your phone, and you pay by UPI only when you want to publish it."],
      ["How long does it take to go live?", "Within 24 hours of payment. Connecting your own domain can take a little longer while the domain settings update."],
      ["Who made MySiteMaker?", `Subhan Balbale, a software engineer in Ulwe, Navi Mumbai, and the founder of FlowCraft Studio. He handles support himself on ${PHONE_DISPLAY}, Monday to Saturday, 10am to 7pm, and at support@mysitemaker.in.`],
      ["What if I need more than MySiteMaker offers?", "For an online store, bookings, logins, a custom design or a trade outside the 20 covered, Subhan Balbale builds it as a custom project with a written quote."],
    ] as QA[],
  },
  nfc: {
    path: "/nfc",
    label: "NFC stands and cards",
    title: () => "NFC Google Review Stands and NFC Business Cards | FlowCraft Studio",
    description: () => "NFC counter stands, business cards, keychains and key fobs from FlowCraft Studio. One tap opens your Google review page, menu or WhatsApp. Custom quote, shipped across India.",
    faqTitle: "NFC stands and cards",
    faqs: () => [
      ["Which phones can read an NFC stand or card?", "iPhone XS and newer read NFC tags without an app, and so do NFC-enabled Android phones, where NFC is on by default on most models. Review stands also carry a QR code for older phones."],
      ["Can I change the link after printing?", "Yes. Every piece uses a rewritable chip, so a new phone number, a new menu or a new review page does not make your cards or stand useless."],
      ["Do you deliver outside Navi Mumbai?", "Yes. Every piece is programmed and tested, then shipped across India by tracked courier. Delivery is part of your quote."],
      ["Do I need the Smart Review System to use a review stand?", "No. A stand can point straight at your normal Google review link. With the Smart Review System, the same tap opens a page with a ready review written for your business."],
    ] as QA[],
  },
  leadsflowpro: {
    path: "/leadsflowpro",
    label: "LeadsFlowPro",
    title: () => "LeadsFlowPro | Find Businesses Without a Website, by Subhan Balbale",
    description: ({ lfpLive }: Site) => `LeadsFlowPro searches Google Maps for local businesses across India and flags the ones with no website of their own. ${lfpLive ? "Invite only; ask for access." : "Under maintenance; ask to be told when it is back."}`,
  },
  about: {
    path: "/about",
    label: "About Subhan",
    title: () => "Subhan Balbale | Software Engineer and SEO Strategist, Ulwe, Navi Mumbai",
    description: () => "Subhan Balbale is a software engineer and SEO strategist in Ulwe, Navi Mumbai, founder of FlowCraft Studio and builder of Super-SPA, Star Scanner and MySiteMaker.",
    faqTitle: "About Subhan",
    faqs: () => [
      ["Is Subhan Balbale a freelancer or an agency?", "An independent engineer who runs FlowCraft Studio as his own studio. There are no account managers or junior developers; clients work with Subhan directly from the first call to the last fix."],
      ["Where is Subhan Balbale based?", "In Ulwe, Navi Mumbai, Maharashtra. He works with businesses across Navi Mumbai, including Vashi, Nerul, Kharghar, Belapur and Panvel, and online with clients across India and abroad."],
      ["What technology does Subhan Balbale use?", "Next.js, React, TypeScript, Node.js, Python and Firebase, the Google Gemini API for AI features, and Schema.org JSON-LD for search."],
      ["How do I contact Subhan Balbale?", `WhatsApp or call ${PHONE_DISPLAY}, or email ${EMAIL}. He replies himself, ${HOURS}.`],
    ] as QA[],
  },
} satisfies Record<string, Def>;

export type PageKey = keyof typeof PAGES;
export type FaqItem = { q: string; a: string };
export type PageOverride = { title?: string; description?: string; faqs?: FaqItem[] };

export const isPageKey = (k: string): k is PageKey => Object.hasOwn(PAGES, k);

/// Defaults and saved edits side by side, for the admin.
export async function pageParts(key: PageKey) {
  const [site, all] = await Promise.all([getSite(), safeRead(readPages, {} as Record<string, PageOverride>)]);
  const d: Def = PAGES[key];
  const defaults = { title: d.title(site), description: d.description(site), faqs: (d.faqs?.(site) ?? []).map(([q, a]) => ({ q, a })) };
  return { site, def: d, defaults, override: (all[key] ?? {}) as PageOverride };
}

/// What a page renders: the saved edit where there is one, else the default.
export async function pageCopy(key: PageKey) {
  const { site, def, defaults, override } = await pageParts(key);
  return {
    site,
    title: override.title ?? defaults.title,
    description: override.description ?? defaults.description,
    faqTitle: def.faqTitle ?? "",
    faqs: (override.faqs ?? defaults.faqs).map(({ q, a }) => [q, a] as QA),
  };
}

export async function pageMetadata(key: PageKey): Promise<Metadata> {
  const { title, description } = await pageCopy(key);
  const path = PAGES[key].path;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    // A page-level openGraph replaces the layout's, file-based banner included, so it is named here.
    openGraph: {
      siteName: STUDIO, locale: "en_IN", type: key === "about" ? "profile" : "website", title, description, url: path,
      images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "FlowCraft Studio" }],
    },
  };
}

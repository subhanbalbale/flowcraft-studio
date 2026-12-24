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
    faqTitle: "Questions",
    faqs: ({ price: PRICE }: Site) => [
      ["How much does a website cost?", `A ready website is ${PRICE.mysitemakerLine.replace(" until ", " once until ")}. Hosting is included and there is no monthly fee. Custom work gets a written quote. You pay half to start and half when it is ready to go live.`],
      ["How long does it take?", "You can make a ready website yourself in about an hour. It is live within 6 working hours of your payment. For custom work, we agree a date with you before we start."],
      ["Who owns the website?", "With a custom website, you own the web address and the code. We hand both over to you."],
      ["Can I change things later?", "Yes. On a ready website you can change the words, photos, timings and design yourself. On a custom website, we can add a simple page where you edit your menu or services."],
      ["What if I need help later?", `Message us on WhatsApp, ${HOURS}. For custom work, your quote also says what support costs.`],
    ] as QA[],
  },
  websites: {
    path: "/website-developer-navi-mumbai",
    label: "Websites and online stores",
    title: () => "Website Developer in Ulwe, Navi Mumbai | Subhan Balbale",
    description: () => "Business websites and online stores by Subhan Balbale, a web developer in Ulwe, Navi Mumbai. Make a ready one yourself, or get a quote for a custom one.",
    faqTitle: "Questions about websites",
    faqs: ({ price: PRICE }: Site) => [
      ["How much does a website cost in Navi Mumbai?", `A ready website is ${PRICE.mysitemakerLine.replace(" until ", " once until ")}. Hosting is included and there is no monthly fee. A website designed for you gets a written quote, based on the pages and features you need.`],
      ["Can you build an online store?", "Yes. We build stores with product pages, a cart, online payments and order tracking. It is a custom project, so it gets a written quote."],
      ["Who owns the website and the web address?", "With a custom website, you do. The address is registered in your name and we hand over the code. A ready website is hosted on MySiteMaker, and you can connect your own address to it."],
      ["How do I choose a web developer in Navi Mumbai?", "Open the websites they have built. Ask who will do the work, who owns it afterwards and what changes cost later. Ask us the same questions."],
      ["Will my website show on Google?", "We set up every website so Google can read it. Nobody can promise a position. If you want monthly help with that, see our Google growth page."],
    ] as QA[],
  },
  seo: {
    path: "/seo-retainers",
    label: "Google growth",
    title: () => "Local SEO in Navi Mumbai | Google growth by Subhan Balbale",
    description: () => "Monthly local SEO by Subhan Balbale in Navi Mumbai: your Google listing, website and AI search, with a plain report every month. Try one month first.",
    faqTitle: "Questions about Google growth",
    faqs: () => [
      ["How much does it cost?", "You get a written quote. One clinic needs far less work than a brand with ten outlets. Send your website and Google Maps link, and we tell you the price for a month."],
      ["Can I try it for one month?", "Yes. Take one month and stop there if you like. We recommend three months, because the first month mostly fixes what is wrong and search takes longer to change."],
      ["How long before I see a change?", "Fixes to your listing can show within days. Your place in search usually moves over 3 to 6 months, and it depends on the shops near you."],
      ["What access do you need?", "You add us as a manager of your Google listing, and as a viewer of your website's visitor numbers if you have them. You stay the owner, and you can remove us at any time. We never ask for your password."],
      ["Do I need a website?", "No. We can start with only your Google listing."],
      ["Do you run paid ads?", "No. This work is for the normal results on Google Search and Google Maps."],
    ] as QA[],
  },
  software: {
    path: "/custom-software",
    label: "Custom software",
    title: () => "Custom Software, POS and GST Billing in Navi Mumbai | Subhan Balbale",
    description: () => "Custom software by Subhan Balbale in Navi Mumbai: billing, bookings, reports and WhatsApp tools. We also set up open-source POS and GST billing.",
    faqTitle: "Questions about software",
    faqs: () => [
      ["How much does custom software cost?", "You get a written quote. The price depends on how many screens you need, who will use them and what they must connect to. You pay half to start and half when it is ready to go live."],
      ["Did you write the billing systems you set up?", "No. Free GST Billing Software, OrderRestro, DRXStore and Fleetbase were made by other people, and we name them on this page. We set them up, train your team and help you afterwards."],
      ["Can billing work without internet?", "Yes. Free GST Billing Software is made to run on the shop computer without internet. Tell us if your internet is weak, and we will plan for it."],
      ["Does it make GST bills and reports?", "Free GST Billing Software makes GST bills, and GSTR-1 and GSTR-3B files. Ask your accountant to check the settings before you use them for a return."],
      ["Who owns the software?", "If we write it for you, you own the code. Open-source systems stay with their makers, under their own licences."],
    ] as QA[],
  },
  work: {
    path: "/work",
    label: "Work",
    title: () => "Our work: a client website and our own software | FlowCraft Studio",
    description: () => "Open the Shahi Durbar website we built for a Mumbai dessert company, and the software Subhan Balbale made: Star Scanner, MySiteMaker and Super-SPA.",
  },
  shahi: {
    path: "/work/shahi-durbar",
    label: "Work: Shahi Durbar",
    title: () => "Shahi Durbar: one website for three dessert brands | FlowCraft Studio",
    description: () => "How we built shahidurbar.com for a Mumbai dessert company: a menu their team can edit, a store locator, and franchise enquiries sent to WhatsApp.",
  },
  reviews: {
    path: "/reviews",
    label: "Google reviews",
    title: () => "Google Review QR Page for Shops | Subhan's Smart Review System",
    description: ({ price: PRICE }: Site) => `A QR at your counter gives every customer a short review to edit and post from their own Google account. ${PRICE.reviewsMonthly} a month for each outlet.`,
    faqTitle: "Questions about reviews",
    faqs: () => [
      ["Is this allowed by Google?", "Google does not check or approve tools like this one. Its rules ask for real reviews, and the same chance to post for every customer. Here every customer gets the same Google link, at any star. You can hide that link from unhappy customers in your settings, but it breaks Google's rules and your reviews can be removed, so leave it on."],
      ["Do customers have to use the ready review?", "No. They can change every word, ask for new wording, or write their own on Google."],
      ["Does it work on iPhone and Android?", "Yes. The QR opens a normal web page on any phone. The customer needs a Google account to post."],
      ["Is this the same as Star Scanner?", "Yes. Star Scanner is our software. It has a free report on your Google listing, and this review page, which is paid."],
      ["What happens when my plan ends?", "Nothing is charged by itself. Your page stays on for 3 more days, then it stops until you renew."],
    ] as QA[],
  },
  starscanner: {
    path: "/starscanner",
    label: "Star Scanner",
    title: () => "Star Scanner | Free Google Business Profile Score out of 100",
    description: () => "Type your business name and get a free score out of 100 for your Google listing: reviews, places in search, website, rating and profile. By Subhan Balbale.",
    faqTitle: "Questions about Star Scanner",
    faqs: () => [
      ["Is it really free?", "Yes. You do not need an account, and we do not ask for a card. The paid part is the review page."],
      ["What do I need?", "Your business name and area, or your Google Maps link."],
      ["Do you need my Google password?", "No. The report reads only what Google shows to everyone."],
      ["Who made Star Scanner?", "Subhan Balbale, the founder of FlowCraft Studio in Navi Mumbai."],
    ] as QA[],
  },
  sitemaker: {
    path: "/sitemaker",
    label: "MySiteMaker",
    title: ({ price }: Site) => `MySiteMaker by Subhan Balbale | Business Website for ${price.mysitemaker} Once`,
    description: ({ price }: Site) => `A ready website for your shop, for ${price.mysitemaker} once. See it on your phone before you pay. Live within 6 working hours, with no monthly fee.`,
    faqTitle: "Questions about MySiteMaker",
    faqs: ({ price }: Site) => [
      ["How much does it cost?", `${price.mysitemakerUntil ? `${price.mysitemaker} once until ${price.mysitemakerUntil}, then ${price.mysitemakerRegular} once` : `${price.mysitemaker} once`}. Hosting is included and there is nothing to pay each month.`],
      ["Can I see it before I pay?", "Yes. You make the whole website first and look at it on your own phone. You pay by UPI only when you want to put it online."],
      ["How long until it is live?", `Within 6 working hours of your payment. We work ${HOURS}.`],
      ["Who made MySiteMaker?", `Subhan Balbale, who runs FlowCraft Studio. For help, call or message ${PHONE_DISPLAY}, or write to support@mysitemaker.in.`],
    ] as QA[],
  },
  nfc: {
    path: "/nfc",
    label: "QR and NFC stands",
    title: () => "NFC Google Review Stands and NFC Business Cards | FlowCraft Studio",
    description: () => "NFC counter stands, business cards, keychains and key fobs. One tap opens your Google review page, menu or WhatsApp. Written quote, sent across India.",
    faqTitle: "Questions about stands and cards",
    faqs: () => [
      ["Which phones can tap?", "iPhone XS, XR and newer, and most Android phones with NFC switched on. Every counter stand also has a QR, so any phone with a camera can scan it."],
      ["Can I change the link later?", "The chip can be pointed to a new link at any time. A printed QR cannot be changed, so tell us early if your link may change."],
      ["Do you deliver outside Navi Mumbai?", "Yes, anywhere in India by tracked courier. The delivery cost is in your quote."],
      ["Do I need your Google reviews plan?", "No. A stand can open your normal Google review link. With the plan, it opens a page that also gives the customer a short review to edit."],
    ] as QA[],
  },
  leadsflowpro: {
    path: "/leadsflowpro",
    label: "LeadsFlowPro",
    title: () => "LeadsFlowPro | Find Businesses Without a Website, by Subhan Balbale",
    description: ({ lfpLive }: Site) => `LeadsFlowPro searches Google Maps in India and shows businesses with no website of their own. ${lfpLive ? "Invite only; ask for access." : "Under maintenance; ask to be told when it is back."}`,
  },
  about: {
    path: "/about",
    label: "About Subhan",
    title: () => "Subhan Balbale | Software Engineer and SEO Strategist, Ulwe, Navi Mumbai",
    description: () => "Subhan Balbale is a software engineer in Ulwe, Navi Mumbai. He runs FlowCraft Studio and built MySiteMaker, Star Scanner and Super-SPA.",
    faqTitle: "Questions about me",
    faqs: () => [
      ["Are you a freelancer or an agency?", "I work on my own and run FlowCraft Studio as my studio. You deal with me from the first message to the last fix."],
      ["Where do you work?", "I am in Ulwe, Navi Mumbai. I work with businesses in Vashi, Nerul, Kharghar, Belapur, Panvel and nearby, and online with businesses across India."],
      ["What do you build with?", "Next.js, React, TypeScript, Node.js, Python and Firebase. For features that write or read text I use the Google Gemini API."],
      ["How do I reach you?", `WhatsApp or call ${PHONE_DISPLAY}, or email ${EMAIL}. I reply ${HOURS}.`],
    ] as QA[],
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: () => "Contact FlowCraft Studio | WhatsApp, Phone and Email, Navi Mumbai",
    description: () => `Message or call Subhan Balbale at FlowCraft Studio in Ulwe, Navi Mumbai: ${PHONE_DISPLAY}. We reply ${HOURS}.`,
  },
  privacy: {
    path: "/privacy",
    label: "Privacy",
    title: () => "Privacy | FlowCraft Studio",
    description: () => "What flowcraftstudio.in asks for, why, where it is kept, how long we keep it, and how to have your name and number deleted.",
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

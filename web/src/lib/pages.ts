import "server-only";
import type { Metadata } from "next";
import { EMAIL, FOUNDER, HOURS, PHONE_DISPLAY, PORTRAIT, STUDIO } from "./site";
import { getSite } from "./settings";
import { readPages, safeRead } from "./store";

/// Every indexable page's title, description and FAQs, in one place, so
/// /admin can show the default next to any edit. Defaults can use the saved
/// product statuses.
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
    title: () => "Website and Software Company in Navi Mumbai | FlowCraft Studio",
    description: () => "FlowCraft Studio designs websites and online stores, builds custom software and helps people find you on Google. By Subhan Balbale, Navi Mumbai.",
    faqTitle: "Common questions",
    faqs: () => [
      ["Who will I talk to?", "Subhan. The same person designs it, builds it and replies to you on WhatsApp."],
      ["Do you work outside Navi Mumbai?", "Yes. We work with businesses anywhere in India on WhatsApp and calls."],
      ["I already have a website. Can you make it better?", "Yes. Send us the link. We will tell you what is worth keeping and what we would change."],
      ["What is SSRS?", "SSRS is Subhan's Smart Review System, created by Subhan Balbale. It works inside Star Scanner. Your customer gets a short review about what they really had, changes any word, and posts it from their own Google account. The set of reviews can be new every 30 days."],
      ["Can you promise first place on Google?", "No, and nobody honestly can. We fix what holds you back, and show you what changed."],
    ] as QA[],
  },
  websites: {
    path: "/website-developer-navi-mumbai",
    label: "Websites",
    title: () => "Website Developer in Navi Mumbai | FlowCraft Studio",
    description: () => "Websites designed and built by Subhan Balbale in Ulwe, Navi Mumbai. Made for your brand, easy to use on a phone, and set up so Google can read them.",
    faqTitle: "Questions about websites",
    faqs: () => [
      ["How long does a website take?", "It depends on the number of pages and what the website must do. We give you a date once we know what you need."],
      ["Who owns the website?", "You do. The web address is registered in your name and we hand over the code."],
      ["Can I change things myself later?", "Yes. We can add a simple page where your team changes the menu, services or photos."],
      ["How do I choose a website designer in Navi Mumbai?", "Open the websites they have built, on your own phone. Ask who will do the work, who owns it afterwards and who you call when something breaks. Ask us the same questions."],
      ["Will my website show on Google?", "We set up every website so Google can read it. Nobody can promise a position. If you want monthly help with that, see our Google page."],
    ] as QA[],
  },
  stores: {
    path: "/online-store-development",
    label: "Online stores",
    title: () => "Online Store Website Maker in Navi Mumbai | FlowCraft Studio",
    description: () => "Online stores with product pages, a bag, online payment and order tracking. Designed and built for your brand by Subhan Balbale in Navi Mumbai.",
    faqTitle: "Questions about online stores",
    faqs: () => [
      ["Can customers pay online?", "Yes. We connect a payment company to your store, and the money goes to your own account with them. They check your business papers first and charge their own fee."],
      ["Can I add products myself?", "Yes. You get a simple page to add products, change photos and mark something as sold out."],
      ["Do I need delivery ready before I start?", "No. We can start with orders that reach you on WhatsApp or in your store panel, and add a delivery company later."],
      ["I sell on Instagram. Do I need a store?", "Not always. If you answer the same questions and send the same photos all day, a store saves that time. If you get a few orders a week, we will tell you to wait."],
      ["Who owns the store?", "You do. The web address, the product list and the code are yours."],
    ] as QA[],
  },
  restaurants: {
    path: "/restaurant-website-design",
    label: "Restaurant and cafe websites",
    title: () => "Restaurant and Cafe Website Design | FlowCraft Studio",
    description: () => "Websites for restaurants, cafes, caterers and dessert brands: a photo menu your team can change, all your outlets, and enquiries sent to WhatsApp.",
    faqTitle: "Questions about food websites",
    faqs: () => [
      ["Can we change the menu ourselves?", "Yes. Your team gets its own page to change dishes and photos. Shahi Durbar's team does this today."],
      ["We are already on Zomato and Swiggy. Why have a website?", "Those apps show you next to every other kitchen. Your own website shows only you, and it can carry things the apps do not, like catering, parties and franchise enquiries."],
      ["Can one website show many outlets or brands?", "Yes. Shahi Durbar, Ice Cream Factory and Alice in Gelatoland share one website, with a store locator for all outlets."],
      ["Can people order from the website?", "Yes. An order button can open WhatsApp or your page on a delivery app, or we can build ordering into the website."],
      ["Can you help with our Google listing too?", "Yes. That is separate monthly work, because hours, photos and menus keep changing."],
    ] as QA[],
  },
  software: {
    path: "/custom-software",
    label: "Custom software",
    title: () => "Custom Software and Billing in Navi Mumbai | FlowCraft Studio",
    description: () => "Custom software by Subhan Balbale in Navi Mumbai: billing, bookings, reports and WhatsApp messages, made for the way you already work.",
    faqTitle: "Questions about software",
    faqs: () => [
      ["How do we start?", "Send a photo of your bill book, register or sheet on WhatsApp. We tell you which screens you need and what each one does."],
      ["Did you write the open-source systems you set up?", "No. Other people made them, and we name every maker on this page. We set them up, train your team and help you afterwards."],
      ["Can billing work without internet?", "It can be planned that way. Tell us early if your internet is weak, because it changes how we build it."],
      ["Does it make GST bills and reports?", "Free GST Billing Software, which we can set up for you, makes GST bills and GSTR-1 and GSTR-3B files. Ask your accountant to check the settings before you use them for a return."],
      ["Who owns the software?", "If we write it for you, you own the code. Open-source systems stay with their makers, under their own licences."],
    ] as QA[],
  },
  seo: {
    path: "/seo-retainers",
    label: "Found on Google",
    title: () => "Local SEO in Navi Mumbai | FlowCraft Studio",
    description: () => "Monthly local SEO by Subhan Balbale in Navi Mumbai: your Google listing, your website and what AI tools say, with a plain report every month.",
    faqTitle: "Questions about Google",
    faqs: () => [
      ["Can I try it for one month?", "Yes. Take one month and stop there if you like. We recommend three months, because the first month mostly fixes what is wrong and search takes longer to change."],
      ["How long before I see a change?", "Fixes to your listing can show within days. Your place in search usually moves over 3 to 6 months, and it depends on the businesses near you."],
      ["What access do you need?", "You add us as a manager of your Google listing, and as a viewer of your website's visitor numbers if you have them. You stay the owner, and you can remove us at any time. We never ask for your password."],
      ["Do I need a website?", "No. We can start with only your Google listing."],
      ["Do you run paid ads?", "No. This work is for the normal results on Google Search and Google Maps."],
    ] as QA[],
  },
  reviews: {
    path: "/reviews",
    label: "Google reviews (SSRS)",
    title: () => "Google Review QR for Your Business | Subhan's Smart Review System",
    description: () => "SSRS helps your customers write a Google review about what they really had. Scan, tap, edit and post. The set of reviews can be new every 30 days.",
    faqTitle: "Questions about SSRS",
    faqs: () => [
      ["Is this allowed by Google?", "Google does not check or approve tools like this one. Its rules ask for real reviews, and the same chance to post for every customer. Here every customer gets the same Google link, at any star. You can hide that link from unhappy customers in your settings, but it breaks Google's rules and your reviews can be removed, so leave it on."],
      ["Do customers have to use the ready review?", "No. They can change every word, ask for new wording, or write their own on Google."],
      ["Does a new set come every 30 days by itself?", "No. On plans of 3 months or more, you can ask for a new set once your current one is 30 days old. Subhan checks the request before the new set goes live."],
      ["Does it work on iPhone and Android?", "Yes. The QR opens a normal web page on any phone. The customer needs a Google account to post."],
      ["Is SSRS the same as Star Scanner?", "SSRS is the review system inside Star Scanner. Star Scanner also has a free report on your Google listing."],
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
      ["Is the report really free?", "Yes. You do not need an account, and we do not ask for a card. The review page is a separate paid plan."],
      ["What do I need?", "Your business name and area, or your Google Maps link."],
      ["Do you need my Google password?", "No. The report reads only what Google shows to everyone."],
      ["Who made Star Scanner?", "Subhan Balbale, the founder of FlowCraft Studio in Navi Mumbai."],
    ] as QA[],
  },
  sitemaker: {
    path: "/sitemaker",
    label: "MySiteMaker",
    title: () => "MySiteMaker by Subhan Balbale | FlowCraft Studio",
    description: () => "MySiteMaker lets you make your own business website. Pick a design, add your details and see it finished on your phone before you decide.",
    faqTitle: "Questions about MySiteMaker",
    faqs: () => [
      ["Can I see it before I pay?", "Yes. The preview is free. You make the whole website first and look at it on your own phone. You pay only to put it online."],
      ["How long until it is live?", `Within 6 working hours of your payment. We work ${HOURS}.`],
      ["Can I change it later?", "Yes. You can change the words, photos, timings and design yourself, even when it is live."],
      ["Who made MySiteMaker?", "Subhan Balbale, who runs FlowCraft Studio. For help, write to support@mysitemaker.in."],
    ] as QA[],
  },
  work: {
    path: "/work",
    label: "Our work",
    title: () => "Our Work: Websites and Software | FlowCraft Studio",
    description: () => "Websites we built for Shahi Durbar and Brite Caterers, and the software Subhan Balbale made: MySiteMaker, Star Scanner and Super-SPA.",
  },
  shahi: {
    path: "/work/shahi-durbar",
    label: "Our work: Shahi Durbar",
    title: () => "Shahi Durbar: one website for three dessert brands | FlowCraft Studio",
    description: () => "How we built shahidurbar.com for a Mumbai dessert company: a menu their team can edit, a store locator, and franchise enquiries sent to WhatsApp.",
  },
  about: {
    path: "/about",
    label: "About Subhan",
    title: () => "Subhan Balbale | Web Developer in Navi Mumbai, Creator of SSRS",
    description: () => "Who is Subhan Balbale? A software engineer and SEO strategist in Navi Mumbai. Founder of FlowCraft Studio, maker of MySiteMaker, Star Scanner and SSRS.",
    faqTitle: "Questions about Subhan",
    faqs: () => [
      ["What is Subhan Balbale known for?", "Subhan Balbale created Subhan's Smart Review System (SSRS) and Star Scanner, and founded FlowCraft Studio and MySiteMaker in Navi Mumbai."],
      ["Is Subhan Balbale a freelancer or an agency?", "Subhan works on his own and runs FlowCraft Studio as his studio. You deal with him from the first message to the last fix."],
      ["Where is Subhan Balbale based?", "In Ulwe, Navi Mumbai. He can meet you across Navi Mumbai, Mumbai and Thane, or do everything on WhatsApp and calls. He works with businesses all over India."],
      ["What does he build with?", "Next.js, React, TypeScript, Node.js, Python and Firebase. For features that write or read text he uses the Google Gemini API."],
      ["How do I contact Subhan Balbale?", `WhatsApp or call ${PHONE_DISPLAY}, or email ${EMAIL}. He replies ${HOURS}.`],
    ] as QA[],
  },
  contact: {
    path: "/contact",
    label: "Contact",
    title: () => "Contact FlowCraft Studio | WhatsApp, Phone and Email, Navi Mumbai",
    description: () => `Message or call Subhan Balbale at FlowCraft Studio in Ulwe, Navi Mumbai: ${PHONE_DISPLAY}. We reply ${HOURS}.`,
  },
  nfc: {
    path: "/nfc",
    label: "QR and NFC stands",
    title: () => "NFC Google Review Stands and NFC Business Cards | FlowCraft Studio",
    description: () => "NFC counter stands, business cards, keychains and key fobs. One tap opens your Google review page, menu or WhatsApp. Sent across India.",
    faqTitle: "Questions about stands and cards",
    faqs: () => [
      ["Which phones can tap?", "iPhone XS, XR and newer, and most Android phones with NFC switched on. Every counter stand also has a QR, so any phone with a camera can scan it."],
      ["Can I change the link later?", "The chip can be pointed to a new link at any time. A printed QR cannot be changed, so tell us early if your link may change."],
      ["Do you deliver outside Navi Mumbai?", "Yes, anywhere in India by tracked courier."],
      ["Do I need your Google reviews plan?", "No. A stand can open your normal Google review link. With the plan, it opens a page that also gives the customer a short review to edit."],
    ] as QA[],
  },
  leadsflowpro: {
    path: "/leadsflowpro",
    label: "LeadsFlowPro",
    title: () => "LeadsFlowPro | Find Businesses Without a Website, by Subhan Balbale",
    description: ({ lfpLive }: Site) => `LeadsFlowPro searches Google Maps in India and shows businesses with no website of their own. ${lfpLive ? "Invite only; ask for access." : "Under maintenance; ask to be told when it is back."}`,
  },
  privacy: {
    path: "/privacy",
    label: "Privacy",
    title: () => "Privacy | FlowCraft Studio",
    description: () => "What flowcraftstudio.in asks for, why, where it is kept, how long we keep it, and how to have your name and number deleted.",
  },
  terms: {
    path: "/terms",
    label: "Terms",
    title: () => "Terms | FlowCraft Studio",
    description: () => "How paid work with FlowCraft Studio goes: the written quote, changes, who owns the work, what we fix for free and how to stop.",
  },
  refunds: {
    path: "/refunds",
    label: "Refunds",
    title: () => "Refunds | FlowCraft Studio",
    description: () => "When FlowCraft Studio returns your money, what cannot be returned, how to ask and how long it takes.",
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
      images: key === "about" && PORTRAIT ? [{ url: PORTRAIT, alt: FOUNDER }] : [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "FlowCraft Studio" }],
    },
  };
}

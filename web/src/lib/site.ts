/// Every fact the site states, in one place. Prices and statuses are checked
/// against Star Scanner's `pricing.ts` and `entity.ts` and MySiteMaker's live
/// site; change them here, never in a component. The admin panel (phase 3)
/// takes these over from Firestore.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://flowcraftstudio.in").replace(/\/$/, "");

export const STUDIO = "FlowCraft Studio";
export const FOUNDER = "Subhan Balbale";
export const PLACE = "Ulwe, Navi Mumbai";
export const HOURS = "Monday to Saturday, 10am to 7pm";

export const PHONE_DISPLAY = "+91 93724 07018";
export const PHONE_E164 = "+919372407018";
export const EMAIL = "subhanilyasbalbale@gmail.com";

export const whatsapp = (text?: string) =>
  `https://wa.me/${PHONE_E164.slice(1)}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const LINKS = {
  mysitemaker: "https://mysitemaker.in",
  linkedin: "https://www.linkedin.com/in/subhanbalbale/",
  github: "https://github.com/subhanbalbale",
  instagramStudio: "https://www.instagram.com/_flowcraft.studio/",
  instagramPersonal: "https://www.instagram.com/__subhan.10_/",
};

/// One Person record shared by every site Subhan runs (Star Scanner and
/// MySiteMaker point here too), so search engines see one person.
export const FOUNDER_ID = "https://mysitemaker.in/about#subhan";

export const STARSCANNER_URL = "https://starscanner.flowcraftstudio.in";

export type Status = "live" | "soon" | "fix";

export const PRODUCTS: {
  name: string;
  href: string;
  status: Status;
  statusLabel: string;
  kicker?: string;
  body: string;
  icon: "chart" | "star" | "browser" | "pin";
}[] = [
  {
    name: "Super-SPA",
    href: "/seo-retainers#super-spa",
    status: "live",
    statusLabel: "In daily use",
    body: "SEO engine. Scores a website on five pillars against the competitors ranking for its search: technical health, content, local signals, AI search and tracking.",
    icon: "chart",
  },
  {
    name: "Star Scanner",
    href: "/starscanner",
    status: "soon",
    statusLabel: "Launching soon",
    kicker: "Home of Subhan's Smart Review System",
    body: "Finished, editable reviews for every customer at the counter, plus a free audit that scores your Google listing out of 100 against the businesses near you.",
    icon: "star",
  },
  {
    name: "MySiteMaker",
    href: "/sitemaker",
    status: "live",
    statusLabel: "Live",
    body: "Website builder. Websites for 20 kinds of Indian business, made from a Google Maps link.",
    icon: "browser",
  },
  {
    name: "LeadsFlowPro",
    href: "/leadsflowpro",
    status: "fix",
    statusLabel: "Under maintenance",
    body: "Lead finder. Finds businesses on Google Maps that still have no website of their own, with a reason to call each one.",
    icon: "pin",
  },
];

/// Logo files are 120px tall; `w` is the width at that height.
export const CLIENTS = [
  { file: "shahi-durbar", w: 362, name: "Shahi Durbar" },
  { file: "bb-hotel-derby", w: 447, name: "B&B Hotel Derby" },
  { file: "alice-in-gelato-land", w: 458, name: "Alice in Gelato Land" },
  { file: "ice-cream-factory", w: 228, name: "Ice Cream Factory", tall: true },
  { file: "delight-services", w: 248, name: "Delight Services" },
];

export const MARQUEE = ["Online stores", "Custom websites", "Super-SPA SEO", "Custom software", "Smart Review System", "MySiteMaker"];

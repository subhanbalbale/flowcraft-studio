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

export const WA_HELLO = whatsapp("Hi Subhan, I found FlowCraft Studio and want to talk about a project.");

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
/// The free report. Pages link here, never to the paid setup, until Star Scanner can approve orders.
export const REPORT_URL = `${STARSCANNER_URL}/grader`;
export const reportLink = (live: boolean) => live ? REPORT_URL : whatsapp("Hi Subhan, I want a free report on my Google listing. My Google Maps link: ");

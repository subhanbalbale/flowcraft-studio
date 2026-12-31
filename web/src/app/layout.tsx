import type { Metadata, Viewport } from "next";
import { EMAIL, FOUNDER, FOUNDER_ID, LINKS, PORTRAIT, SITE_URL, STUDIO } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Website and Software Company in Navi Mumbai | FlowCraft Studio",
    template: "%s · FlowCraft Studio",
  },
  description: "FlowCraft Studio designs websites and online stores, builds custom software and helps people find you on Google. By Subhan Balbale, Navi Mumbai.",
  openGraph: { siteName: STUDIO, locale: "en_IN", type: "website" },
  // Until launch day the site must stay out of search results.
  robots: process.env.NEXT_PUBLIC_INDEXABLE === "1" ? undefined : { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

const ORG_ID = `${SITE_URL}/#organization`;

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: STUDIO,
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/logo-512.png`,
      email: EMAIL,
      founder: { "@id": FOUNDER_ID },
      telephone: "+91-93724-07018",
      address: { "@type": "PostalAddress", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
      areaServed: ["Ulwe", "Navi Mumbai", "Mumbai", "Thane", "India"],
      sameAs: [LINKS.instagramStudio, LINKS.mysitemaker],
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER,
      givenName: "Subhan",
      familyName: "Balbale",
      jobTitle: "Software engineer and SEO strategist",
      description: "Subhan Balbale is a software engineer and SEO strategist in Navi Mumbai, India. He founded FlowCraft Studio and MySiteMaker, and created Subhan's Smart Review System (SSRS), Star Scanner and Super-SPA.",
      image: PORTRAIT ? `${SITE_URL}${PORTRAIT}` : undefined,
      affiliation: { "@type": "CollegeOrUniversity", name: "Amity University Online" },
      worksFor: { "@id": ORG_ID },
      homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" } },
      knowsAbout: ["Web development", "Web design", "Technical SEO", "Local SEO", "Google Business Profile", "Next.js", "TypeScript", "Custom business software"],
      sameAs: ["https://mysitemaker.in/about", `${SITE_URL}/about`, LINKS.linkedin, LINKS.github, LINKS.instagramPersonal],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: STUDIO, inLanguage: "en-IN", publisher: { "@id": ORG_ID } },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {/* Movement on arrival (site.css, .mv) only when the visitor has not asked for less. If the page's own script never starts, everything shows after 5 seconds. */}
        <script dangerouslySetInnerHTML={{ __html: `(function(d){if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;d.classList.add("mv");setTimeout(function(){if(!d.dataset.live)d.classList.remove("mv")},5000)})(document.documentElement)` }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { FOUNDER, FOUNDER_ID, LINKS, SITE_URL, STUDIO } from "@/lib/site";

/// Plus Jakarta Sans, the reference's face. next/font serves it from this
/// site, so no request goes to Google when the page loads.
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "FlowCraft Studio: websites, online stores and software in Navi Mumbai",
    template: "%s · FlowCraft Studio",
  },
  description:
    "Business websites, online stores and custom software, built by Subhan Balbale in Ulwe, Navi Mumbai and set up to show on Google. Ready websites from ₹3,999.",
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
      logo: `${SITE_URL}/logo.svg`,
      founder: { "@id": FOUNDER_ID },
      telephone: "+91-93724-07018",
      address: { "@type": "PostalAddress", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" },
      areaServed: ["Ulwe", "Navi Mumbai", "Mumbai", "India"],
      sameAs: [LINKS.instagramStudio, LINKS.mysitemaker],
    },
    {
      "@type": "Person",
      "@id": FOUNDER_ID,
      name: FOUNDER,
      givenName: "Subhan",
      familyName: "Balbale",
      jobTitle: "Software engineer and SEO strategist",
      worksFor: { "@id": ORG_ID },
      homeLocation: { "@type": "Place", address: { "@type": "PostalAddress", addressLocality: "Navi Mumbai", addressRegion: "Maharashtra", addressCountry: "IN" } },
      knowsAbout: ["Technical SEO", "Local SEO", "Google Business Profile", "Next.js", "TypeScript", "Custom business software"],
      sameAs: ["https://mysitemaker.in/about", LINKS.linkedin, LINKS.github, LINKS.instagramPersonal],
    },
    { "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: STUDIO, inLanguage: "en-IN", publisher: { "@id": ORG_ID } },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={jakarta.variable} suppressHydrationWarning>
      <head>
        {/* Adds `js` before paint, so reveal-hidden blocks never flash and stay visible without JS. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  );
}

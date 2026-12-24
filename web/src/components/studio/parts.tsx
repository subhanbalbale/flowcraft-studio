import { Figtree, Gabarito } from "next/font/google";
import Link from "next/link";
import type { ReactNode } from "react";
import { SITE_URL, WA_HELLO } from "@/lib/site";
import s from "./studio.module.css";

/// Small pieces every page in the new design shares.

const gabarito = Gabarito({ variable: "--font-head", subsets: ["latin"], weight: "600", display: "swap" });
const figtree = Figtree({ variable: "--font-text", subsets: ["latin"], display: "swap" });

export const Shell = ({ children }: { children: ReactNode }) => (
  <div className={`${s.d} ${gabarito.variable} ${figtree.variable}`}>{children}</div>
);

/// Inside links use the router; outside links stay plain.
export const A = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) =>
  href.startsWith("/") ? <Link href={href} className={className}>{children}</Link> : <a href={href} className={className}>{children}</a>;

export const More = ({ href, children }: { href: string; children: ReactNode }) => <A href={href} className={s.more}>{children}</A>;

export const WaIcon = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3.6 20.4l1.2-4.2A8.4 8.4 0 1 1 8 19.3z" /><path d="M9.2 8.6c-.5 2.9 2.9 6.4 6 6.1l.6-1.6-2-1-1 .9c-.9-.4-1.6-1.2-2-2l.9-1-.9-1.9z" /></svg>
);

export const WaButton = ({ href = WA_HELLO, className = "" }: { href?: string; className?: string }) => (
  <a href={href} className={`${s.btn} ${s.soft} ${className}`}>
    <WaIcon />
    Message on WhatsApp
  </a>
);

export const Tag = ({ children, className = "" }: { children: ReactNode; className?: string }) => <span className={`${s.tag} ${className}`}>{children}</span>;

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c") }} />
);

/// The page's place under Home, for search engines.
export const Crumbs = ({ name, path }: { name: string; path: string }) => (
  <JsonLd data={{
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name, item: `${SITE_URL}${path}` },
    ],
  }} />
);

export const Next = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
);

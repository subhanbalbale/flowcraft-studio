import { Host_Grotesk } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { EMAIL, FOUNDER_ID, HOURS, SITE_URL, WA_HELLO } from "@/lib/site";
import LeadForm from "./LeadForm";
import "./site.css";

/// Small pieces every public page shares.

const host = Host_Grotesk({ variable: "--font-host", subsets: ["latin"], weight: "400", display: "swap" });

export const Shell = ({ children }: { children: ReactNode }) => <div className={`site ${host.variable}`}>{children}</div>;

/// Inside links use the router; outside links stay plain.
export const A = ({ href, className, children }: { href: string; className?: string; children: ReactNode }) =>
  href.startsWith("/") ? <Link href={href} className={className}>{children}</Link> : <a href={href} className={className}>{children}</a>;

export const Go = ({ href, children }: { href: string; children: ReactNode }) => <A href={href} className="btn">{children}</A>;
export const More = ({ href, children }: { href: string; children: ReactNode }) => <A href={href} className="more">{children}</A>;

/// Opens the form with its first question already answered.
export const Want = ({ need, className = "btn", children }: { need: string; className?: string; children: ReactNode }) => <a href="#start" className={className} data-need={need}>{children}</a>;

export const WaIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.200-1.200l-.3-.2-3.100.8.8-3-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.700 6.700 0 0 1-3.300-2.900c-.3-.4.200-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 2.900 2.900 0 0 0-.9 2.200c0 1.300.9 2.500 1.100 2.700.1.2 1.800 2.800 4.500 3.900 1.600.7 2.300.8 3.100.6.500-.1 1.500-.6 1.700-1.200.2-.6.2-1.100.2-1.200-.1-.1-.3-.2-.9-.9Z" /></svg>
);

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

/// A service page, for search engines.
export const Service = ({ path, id = `${path}#service`, name, type, about }: { path: string; id?: string; name: string; type: string; about?: string }) => (
  <JsonLd data={{
    "@type": "Service",
    "@id": `${SITE_URL}${id}`,
    url: `${SITE_URL}${path}`,
    name,
    serviceType: type,
    description: about,
    provider: { "@id": FOUNDER_ID },
    brand: { "@id": `${SITE_URL}/#organization` },
    areaServed: [{ "@type": "City", name: "Navi Mumbai" }, { "@type": "City", name: "Mumbai" }, { "@type": "City", name: "Thane" }, { "@type": "Country", name: "India" }],
  }} />
);

/// A large heading that rises into place.
export const Rise = ({ children, className = "t1" }: { children: string; className?: string }) => <h2 className={className} data-in><span className="ln1"><span>{children}</span></span></h2>;

/// The top of every page after Home.
export const Top = ({ h, p, children }: { h: string; p: string; children?: ReactNode }) => (
  <section className="top"><h1 className="t1">{h}</h1><div className="g4"><p className="t4">{p}</p>{children && <div className="acts">{children}</div>}</div></section>
);

/// A coloured picture tile with its words on white below.
export const Tile = ({ size, tone, pic, h, p, act, href, top, kind = "" }: { size: "wd" | "na" | "ha"; tone: string; pic: ReactNode; h?: string; p?: string; act?: ReactNode; href?: string; top?: boolean; kind?: string }) => {
  const H = top ? "h2" : "h3"; // straight under the page title a tile is a main heading
  return <article className={`${size} ${kind}`}>
    <div className={`pic ${tone}`} data-in>{pic}</div>
    {h && <div className="cp"><H className="t4">{href ? <A href={href}>{h}</A> : h}</H>{p && <p>{p}</p>}{act}</div>}
  </article>;
};

/// Short facts in columns. `n` numbers them, for steps.
export const Facts = ({ items, n = false }: { items: [string, ReactNode][]; n?: boolean }) => {
  const L = n ? "ol" : "ul";
  return <L className={`why g4${items.length === 3 ? " three" : ""}`}>{items.map(([h, p], i) => <li key={h}><h3 className="t4">{n && <span className="lab">{i + 1} </span>}{h}</h3><p>{p}</p></li>)}</L>;
};

/// A website that turns from a computer screen into a phone screen.
export const Frame = ({ name, alt }: { name: "shahi" | "brite"; alt: string }) => (
  <div className="frame"><div>
    <Image src={`/img/${name}-desk.webp`} alt={alt} width={1500} height={938} sizes="(max-width:820px) 100vw, 60vw" />
    <Image src={`/img/${name}-phone.webp`} alt="" width={620} height={1342} sizes="(max-width:820px) 50vw, 20vw" />
  </div></div>
);

export const Phone = ({ src, w, h, alt, className = "" }: { src: string; w: number; h: number; alt: string; className?: string }) => (
  <div className={`ph ${className}`}><Image src={src} alt={alt} width={w} height={h} sizes="(max-width:820px) 70vw, 26vw" /></div>
);

export const Finder = ({ q }: { q: string }) => <div className="find" aria-hidden="true"><b>{q}<i /></b><span /><span /><strong>Your business</strong></div>;

const bag = [1, 2, 3];
export const Bag = () => (
  <span className="v v2" aria-hidden="true"><span className="ims">{bag.map((i) => <Image key={i} src={`/img/item-${i}.webp`} alt="" width={318} height={318} sizes="340px" />)}</span><span className="add">Add to bag</span><span className="n">{bag.map((i) => <em key={i}>{i}</em>)}</span></span>
);

export const Checks = () => (
  <ul className="chk" aria-label="Example check">
    <li className="fx"><i />Slow on a phone<span><em>Fix first</em><em>Fixed</em></span></li>
    <li className="fx"><i />Page has no clear title<span><em>Fix next</em><em>Fixed</em></span></li>
    <li className="ok"><i />Google can read it<span><em>Good</em></span></li>
    <li className="ok"><i />Phone number is easy to tap<span><em>Good</em></span></li>
  </ul>
);

export const CREDIT = "Star Scanner · Subhan's Smart Review System (SSRS) · Engineered by Subhan Balbale · FlowCraft Studio";

/// Questions and answers, on the page and in the page's structured data.
export const Faq = ({ title, faqs }: { title: string; faqs: [string, string][] }) => (
  <section className="faq g4">
    <JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
    <h2 className="t2">{title}</h2>
    <div className="li">{faqs.map(([q, a], i) => <details key={q} open={!i}><summary className="t4">{q}</summary><p>{a}</p></details>)}</div>
  </section>
);

/// The end of every page: the form, then WhatsApp and email.
export const Start = ({ ssLive, need }: { ssLive: boolean; need?: string }) => (
  <section className="go" id="start">
    <div className="l">
      <div><h2 className="t1">Tell us what you need</h2><ol><li>Answer three quick questions.</li><li>Subhan replies on WhatsApp, {HOURS}.</li><li>You see the work as it takes shape and tell us what to change.</li></ol></div>
      <div><p>Or write to Subhan directly</p><div className="way"><a className="btn" href={WA_HELLO}><WaIcon />Message on WhatsApp</a><a className="btn w" href={`mailto:${EMAIL}`}>{EMAIL}</a></div></div>
    </div>
    <div><LeadForm ssLive={ssLive} start={need} /></div>
  </section>
);

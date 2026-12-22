import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu } from "./Icons";
import { EMAIL, LINKS, PHONE_DISPLAY, PHONE_E164, PLACE, whatsapp } from "@/lib/site";

/// Top bar, header and footer, shared by every page through the root layout.

export const NAV = [
  ["Websites", "/website-developer-navi-mumbai"],
  ["SEO", "/seo-retainers"],
  ["Software", "/custom-software"],
  ["Reviews", "/reviews"],
  ["About", "/about"],
] as const;

export const WA_HELLO = whatsapp("Hi Subhan, I found FlowCraft Studio and want to talk about a project.");

export function Header() {
  return (
    <>
      <div className="top"><div className="wrap">
        <div className="left"><span className="dot" />Software studio in {PLACE}</div>
        <div className="right">
          <a className="hide-m" href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a className="hide-m" href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
          <Link className="acc" href="/starscanner">Free Google listing check →</Link>
        </div>
      </div></div>
      <header><div className="wrap">
        <Link className="logo" href="/"><Image src="/logo.svg" alt="" width={40} height={40} priority />FlowCraft Studio</Link>
        <nav className="main" aria-label="Main">{NAV.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}</nav>
        <div className="hbtns">
          <details className="mnav">
            <summary aria-label="Menu"><Menu /></summary>
            <nav aria-label="Main">
              {NAV.map(([t, h]) => <Link key={h} href={h}>{t}</Link>)}
              <Link href="/sitemaker">MySiteMaker</Link>
              <Link href="/#start">Start a project</Link>
            </nav>
          </details>
          <Link className="pill ink" href="/#start"><span className="t">Start a project</span><span className="circ"><ArrowUpRight /></span></Link>
        </div>
      </div></header>
    </>
  );
}

const COLS: [string, [string, string][]][] = [
  ["Services", [
    ["Custom websites", "/website-developer-navi-mumbai"],
    ["Local SEO", "/seo-retainers"],
    ["Custom software and POS", "/custom-software"],
    ["Google reviews", "/reviews"],
    ["NFC stands and cards", "/nfc"],
  ]],
  ["Products", [
    ["MySiteMaker", "/sitemaker"],
    ["Star Scanner", "/starscanner"],
    ["Super-SPA", "/seo-retainers#super-spa"],
    ["LeadsFlowPro", "/leadsflowpro"],
  ]],
  ["Studio", [
    ["About Subhan", "/about"],
    ["LinkedIn", LINKS.linkedin],
    ["Instagram", LINKS.instagramStudio],
    ["GitHub", LINKS.github],
  ]],
];

export function Footer() {
  return (
    <footer className="dark"><div className="wrap">
      <div className="big">
        <h2 className="h2"><span className="b">Let&apos;s</span> <span className="l">talk.</span></h2>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a className="pill dk" href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
          <a className="pill acc" href={WA_HELLO}>WhatsApp Subhan</a>
        </div>
      </div>
      <div className="fcols">
        {COLS.map(([h, links]) => (
          <div key={h}>
            <p className="fh">{h}</p>
            <ul>{links.map(([t, href]) => <li key={href}>{href.startsWith("/") ? <Link href={href}>{t}</Link> : <a href={href}>{t}</a>}</li>)}</ul>
          </div>
        ))}
        <div>
          <p className="fh">Contact</p>
          <ul>
            <li><a href={WA_HELLO}>WhatsApp {PHONE_DISPLAY}</a></li>
            <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li>{PLACE}</li>
            <li>Monday to Saturday, 10am to 7pm</li>
          </ul>
        </div>
      </div>
      <div className="copy"><span>© 2026 FlowCraft Studio, founded by Subhan Balbale · {PLACE}</span><Link href="/links">All links</Link></div>
    </div></footer>
  );
}

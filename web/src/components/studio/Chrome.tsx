import Image from "next/image";
import Link from "next/link";
import { FOUNDER, HOURS, PLACE, STUDIO, WA_HELLO } from "@/lib/site";
import { Menu, NavLink } from "./Menu";
import { WaIcon } from "./parts";
import s from "./studio.module.css";

/// Header and footer of the new design.

const SERVICES: { name: string; line: string; href: string; art: string; tone: string }[] = [
  { name: "Websites", line: "Ready-made, or designed for you", href: "/website-developer-navi-mumbai", art: "websites", tone: s.yellow },
  { name: "Google growth", line: "Monthly help to be found on Google", href: "/seo-retainers", art: "growth", tone: s.sky },
  { name: "Google reviews", line: "Ask every customer for a review", href: "/reviews", art: "reviews", tone: s.pink },
  { name: "QR and NFC stands", line: "For your counter and your tables", href: "/nfc", art: "stands", tone: s.green },
  { name: "Software", line: "Made for the way you work", href: "/custom-software", art: "software", tone: s.lilac },
];
const PRODUCTS: [string, string][] = [["MySiteMaker", "/sitemaker"], ["Star Scanner", "/starscanner"], ["LeadsFlowPro", "/leadsflowpro"]];
const STUDIO_PAGES: [string, string][] = [["Work", "/work"], ["About", "/about"], ["Contact", "/contact"]];

const COLS: [string, [string, string][]][] = [
  ["Services", SERVICES.map(({ name, href }) => [name, href])],
  ["Products", PRODUCTS],
  ["Studio", [...STUDIO_PAGES, ["Privacy", "/privacy"]]],
];

const Brand = ({ n }: { n: number }) => (
  <Link className={s.brand} href="/"><Image src="/logo.svg" alt="" width={n} height={n} loading="eager" />{STUDIO}</Link>
);

const Lines = ({ d }: { d: string }) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d={d} /></svg>
);

const Tiles = () => (
  <div className={s.tiles}>
    {SERVICES.map(({ name, line, href, art, tone }) => (
      <NavLink key={name} href={href} className={`${s.tile} ${tone}`}>
        <Image src={`/art/menu-${art}.svg`} alt="" width={104} height={104} loading="eager" fetchPriority="low" />
        <span><b>{name}</b><small>{line}</small></span>
      </NavLink>
    ))}
  </div>
);

/// Stays at the top while you scroll. Computers get a Services panel, phones and tablets one menu.
export function StudioHeader() {
  return (
    <header className={s.header}>
      <Brand n={38} />
      <nav className={s.nav} aria-label="Main">
        <Menu className={s.services} label={<>Services<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg></>}>
          <div className={s.panel}>
            <Tiles />
            <div className={s.under}>
              <p>Our own software {PRODUCTS.map(([t, h]) => <Link key={t} href={h}>{t}</Link>)}</p>
              <a href={WA_HELLO}><WaIcon />Not sure? Message us</a>
            </div>
          </div>
        </Menu>
        {STUDIO_PAGES.map(([t, h]) => <NavLink key={t} href={h}>{t}</NavLink>)}
      </nav>
      <div className={s.hbtns}>
        <Link className={`${s.btn} ${s.go}`} href="/#start">Start a project</Link>
        <a className={s.wa} href={WA_HELLO} aria-label="Message on WhatsApp"><WaIcon /></a>
        <Menu className={s.menu} label={<><span><Lines d="M4 8h16M4 16h16" />Menu</span><span><Lines d="M6 6l12 12M18 6L6 18" />Close</span></>}>
          <nav className={s.panel} aria-label="Main">
            <Tiles />
            <div className={s.pages}>{STUDIO_PAGES.map(([t, h]) => <NavLink key={t} href={h}>{t}</NavLink>)}</div>
            <Link className={s.btn} href="/#start">Start a project</Link>
          </nav>
        </Menu>
      </div>
    </header>
  );
}

export function StudioFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.fgrid}>
        <div><Brand n={34} /><p className={s.fplace}>{PLACE}<br />{HOURS}</p></div>
        {COLS.map(([h, links]) => (
          <div key={h} className={h === "Products" ? s.wide : undefined}>
            <h2>{h}</h2>
            <ul>{links.map(([t, href]) => <li key={t}><Link href={href}>{t}</Link></li>)}</ul>
          </div>
        ))}
      </div>
      <p className={s.copy}>© 2026 {STUDIO}, founded by {FOUNDER}</p>
    </footer>
  );
}

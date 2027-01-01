import Image from "next/image";
import Link from "next/link";
import { LINKS, PLACE, STUDIO } from "@/lib/site";
import { Menu, NavLink } from "./Menu";
import { A } from "./parts";

/// Header and footer.

type Item = [name: string, href: string, tone?: string];
const DO: Item[] = [
  ["Websites", "/website-developer-navi-mumbai", "sky"],
  ["Online stores", "/online-store-development", "rose"],
  ["Restaurant and cafe websites", "/restaurant-website-design", "sky"],
  ["Custom software", "/custom-software", "lilac"],
  ["Found on Google", "/seo-retainers", "lime"],
  ["Google reviews", "/reviews", "deep"],
];
const OURS: Item[] = [["MySiteMaker", "/sitemaker", "blue"], ["Star Scanner", "/starscanner", "deep"], ["SSRS, the review system", "/reviews", "rose"], ["Super-SPA", "/seo-retainers#super-spa", "lime"]];
const US: Item[] = [["Our work", "/work"], ["Subhan Balbale", "/about"], ["Contact", "/contact"]];

const Tiles = ({ items }: { items: Item[] }) => <div className="mt">{items.map(([t, h, tone]) => <NavLink key={t} href={h} className={`t4 ${tone}`}>{t}</NavLink>)}</div>;
const Logo = ({ alt = "" }) => <Image src="/logo-line.svg" alt={alt} width={300} height={36} loading="eager" />;

export function StudioHeader() {
  return (
    <header className="g4">
      <Link className="lg" href="/"><Logo alt={STUDIO} /></Link>
      <span className="lab">Websites and software, Navi Mumbai</span>
      <nav className="big" aria-label="Main">
        <Menu className="mn" label="What we do"><div className="panel"><Tiles items={DO} /></div></Menu>
        <Menu className="mn" label="Our products"><div className="panel"><Tiles items={OURS} /></div></Menu>
        {US.map(([t, h]) => <NavLink key={t} href={h}>{t}</NavLink>)}
      </nav>
      <Menu className="mn small" label={<><span>Menu</span><span>Close</span></>}>
        <nav className="panel" aria-label="Main">
          <p className="lab">What we do</p><Tiles items={DO} />
          <p className="lab">Our products</p><Tiles items={OURS} />
          <div className="us">{US.map(([t, h]) => <NavLink key={t} href={h} className="t4">{t}</NavLink>)}</div>
        </nav>
      </Menu>
    </header>
  );
}

const COLS: [string, Item[]][] = [
  ["What we do", DO],
  ["Our products", [...OURS, ["LeadsFlowPro", "/leadsflowpro"], ["QR and NFC stands", "/nfc"]]],
  ["More", [...US, ["Instagram", LINKS.instagramStudio], ["LinkedIn", LINKS.linkedin], ["Privacy", "/privacy"], ["Terms", "/terms"], ["Refunds", "/refunds"]]],
];

export function StudioFooter() {
  return (
    <footer>
      <div className="g4">
        <div><h2 className="lab">{STUDIO}</h2><p>Websites, online stores and software.<br />{PLACE}.</p><p>© 2027 {STUDIO}</p></div>
        {COLS.map(([h, items]) => <div key={h}><h2 className="lab">{h}</h2>{items.map(([t, href]) => <A key={t} href={href}>{t}</A>)}</div>)}
      </div>
      <Logo />
    </footer>
  );
}

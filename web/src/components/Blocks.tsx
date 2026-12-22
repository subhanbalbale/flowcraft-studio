import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LeadForm, NotifyForm } from "./Forms";
import { WA_HELLO } from "./Chrome";
import { HOURS, PHONE_DISPLAY, SITE_URL, STARSCANNER_URL } from "@/lib/site";
import { getSite } from "@/lib/settings";

/// The building blocks every inner page is made of, so each page file holds
/// only its words. Headings are split-weight (bold, then light), as on the home page.

export type Heading = [bold: string, light: string];

export const H = ({ h }: { h: Heading }) => <><span className="b">{h[0]}</span> <span className="l">{h[1]}</span></>;

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", ...data }) }} />;
}

/// Page hero with a breadcrumb (visible and in schema), one or two buttons.
export function PageHero({ crumb, path, tag, h, lead, ctas, children }: {
  crumb: string; path: string; tag: string; h: Heading; lead: ReactNode;
  ctas?: { label: string; href: string; ghost?: boolean }[]; children?: ReactNode;
}) {
  return (
    <section className="phero">
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: crumb, item: `${SITE_URL}${path}` },
        ],
      }} />
      <div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden>/</span><span aria-current="page">{crumb}</span></nav>
        <span className="soon"><i />{tag}</span>
        <h1><H h={h} /></h1>
        <p className="sub">{lead}</p>
        {ctas && (
          <div className="ctas">
            {ctas.map((c) => {
              const cls = c.ghost ? "pill white" : "pill acc";
              return c.href.startsWith("/") || c.href.startsWith("#")
                ? <Link key={c.href} className={cls} href={c.href}>{c.label}</Link>
                : <a key={c.href} className={cls} href={c.href}>{c.label}</a>;
            })}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}

/// A section with an eyebrow, a heading and an optional answer paragraph.
export function Sec({ id, eyebrow, h, lead, ground, children }: {
  id?: string; eyebrow: string; h: Heading; lead?: ReactNode; ground?: boolean; children?: ReactNode;
}) {
  return (
    <section className={`sec${ground ? " ground" : ""}`} id={id}><div className="wrap">
      <div className="sec-head reveal"><div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="h2" style={{ marginTop: 14 }}><H h={h} /></h2>
        {lead && <p className="slead">{lead}</p>}
      </div></div>
      {children}
    </div></section>
  );
}

/// Feature cards, two or three across.
export function Cards({ items, three }: { items: { t: string; d: ReactNode; tag?: string }[]; three?: boolean }) {
  return (
    <div className={`prods${three ? " three" : ""}`}>
      {items.map((c) => (
        <article className="prod reveal" key={c.t}>
          {c.tag && <span className="ctag">{c.tag}</span>}
          <h3>{c.t}</h3>
          <p>{c.d}</p>
        </article>
      ))}
    </div>
  );
}

export function Steps({ items }: { items: [string, string][] }) {
  return (
    <ol className="steps wide reveal">
      {items.map(([b, s]) => <li className="step" key={b}><b>{b}</b><span>{s}</span></li>)}
    </ol>
  );
}

export function Ticks({ items }: { items: string[] }) {
  return <ul className="list two reveal">{items.map((i) => <li key={i}>{i}</li>)}</ul>;
}

export function Chips({ items }: { items: string[] }) {
  return <div className="chips reveal" style={{ marginTop: 8 }}>{items.map((i) => <span className="chip" key={i}>{i}</span>)}</div>;
}

export function Table({ head, rows, note }: { head: string[]; rows: string[][]; note?: string }) {
  return (
    <div className="reveal">
      <div className="tbl"><table>
        <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
        <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>)}</tr>)}</tbody>
      </table></div>
      {note && <p className="tnote">{note}</p>}
    </div>
  );
}

/// Questions and answers, folded so the page stays short. The same text goes
/// into FAQPage schema, so what Google reads is exactly what people read.
export function Faq({ title, items }: { title: string; items: [string, string][] }) {
  return (
    <section className="sec ground" id="faq"><div className="wrap faqw">
      <JsonLd data={{
        "@type": "FAQPage",
        mainEntity: items.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
      }} />
      <div className="reveal">
        <p className="eyebrow">Questions</p>
        <h2 className="h2" style={{ marginTop: 14 }}><span className="b">{title}</span></h2>
      </div>
      <div className="faq reveal">
        {items.map(([q, a]) => (
          <details key={q}><summary><h3>{q}</h3><span className="pm" aria-hidden /></summary><p>{a}</p></details>
        ))}
      </div>
    </div></section>
  );
}

/// The three-question form, the same on every page, so a visitor can ask
/// for work wherever they decide to.
export async function Start({ title = ["Tell Subhan", "what you need."] }: { title?: Heading }) {
  const { price } = await getSite();
  return (
    <section className="sec" id="start"><div className="wrap start">
      <div className="reveal">
        <p className="eyebrow">Start a project</p>
        <h2 className="h2" style={{ marginTop: 14, fontSize: "clamp(34px,4vw,56px)" }}><span className="b">{title[0]}</span><br /><span className="l">{title[1]}</span></h2>
        <p className="lead">Three quick questions, about 20 seconds. Subhan replies on WhatsApp, {HOURS}.</p>
        <p className="alt">Rather talk now? <a href={WA_HELLO}>WhatsApp {PHONE_DISPLAY}</a></p>
      </div>
      <LeadForm price={price.mysitemaker} />
    </div></section>
  );
}

/// The free Star Scanner check: a link to the tool once it is live, until
/// then a form that hands the Maps link to Subhan on WhatsApp.
export function AuditCta({ live }: { live: boolean }) {
  return live
    ? <a className="pill acc" href={STARSCANNER_URL} style={{ justifySelf: "start" }}>Get my free score →</a>
    : <NotifyForm />;
}

/// Client work, shown with each client's permission. Screenshots are of the live sites.
export function Work({ ground }: { ground?: boolean }) {
  return (
    <Sec id="work" ground={ground} eyebrow="Client work" h={["Live for", "real businesses."]}>
      <div className="work">
        <article className="wk big reveal">
          <div className="wkmedia">
            <figure className="shot"><Image src="/work/shahi-durbar-desktop.webp" alt="The Shahi Durbar website on a laptop" width={1200} height={750} sizes="(max-width: 900px) 100vw, 720px" /></figure>
            <figure className="phone wkph"><Image src="/work/shahi-durbar-phone.webp" alt="The Shahi Durbar website on a phone" width={390} height={844} sizes="150px" /></figure>
          </div>
          <span className="tag">Website</span>
          <h3>Shahi Durbar</h3>
          <p>One website for three dessert brands from Merchant Foods: Shahi Durbar, Ice Cream Factory and Alice in Gelatoland. It has the menu, the outlets at Oberoi Mall, Viviana Mall and Andheri East, franchise enquiries and online ordering. The team changes the menu and photos from its own admin panel.</p>
          <a className="rowlink" href="https://shahidurbar.com/" target="_blank" rel="noopener">Visit shahidurbar.com ↗</a>
        </article>
        <article className="wk reveal">
          <div className="wkmedia"><figure className="phone"><Image src="/showcase/derby-review.webp" alt="The guest review page built for B&B Hotel Derby" width={390} height={844} sizes="220px" /></figure></div>
          <span className="tag">Smart Review System</span>
          <h3>B&amp;B Hotel Derby</h3>
          <p>A review page guests open from a QR code. They tap a star, get a draft about their stay to edit, and post it on Google from their own account.</p>
          <Link className="rowlink" href="/reviews">How it works →</Link>
        </article>
        <article className="wk big wide reveal">
          <div className="wkmedia">
            <figure className="shot"><Image src="/work/delight-hub-desktop.webp" alt="The Delight Hub dashboard, shown with demo data" width={1200} height={750} sizes="(max-width: 900px) 100vw, 640px" /></figure>
            <figure className="phone wkph"><Image src="/work/delight-hub-phone.webp" alt="The Delight Hub dashboard on a phone" width={390} height={800} sizes="150px" /></figure>
          </div>
          <div>
            <span className="tag">Custom software</span>
            <h3>Delight Hub</h3>
            <p>The platform built for Delight Services. Google reviews, social comments and WhatsApp chats are handled in one app, with auto-reply rules, tickets assigned to staff on a deadline, outlet onboarding and PDF reports.</p>
            <Link className="rowlink" href="/custom-software">Custom software →</Link>
            <small className="wknote">Screens shown with demo data.</small>
          </div>
        </article>
      </div>
    </Sec>
  );
}

import Link from "next/link";
import Mascot from "@/components/Mascot";
import { Cards, Faq, JsonLd, Sec, Table } from "@/components/Blocks";
import { Code } from "@/components/Icons";
import { EMAIL, FOUNDER_ID, HOURS, LINKS, PHONE_DISPLAY, PLACE, SITE_URL, whatsapp } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { getSite } from "@/lib/settings";

const PATH = "/about";

export const generateMetadata = () => pageMetadata("about");

export default async function Page() {
  const copy = await pageCopy("about");
  const { price: PRICE, products } = await getSite();
  const label = (n: string) => products.find((p) => p.name === n)!.statusLabel;
  return (
    <main>
      {/* The Person itself lives in the layout's graph under FOUNDER_ID; this page only says it is about him. */}
      <JsonLd data={{
        "@type": "ProfilePage",
        "@id": `${SITE_URL}${PATH}#page`,
        url: `${SITE_URL}${PATH}`,
        name: "About Subhan Balbale",
        mainEntity: { "@id": FOUNDER_ID },
        about: { "@id": FOUNDER_ID },
        dateModified: "2026-12-23",
      }} />
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "About Subhan Balbale", item: `${SITE_URL}${PATH}` },
        ],
      }} />

      <section className="sec" style={{ paddingTop: 50 }}><div className="wrap">
        <nav className="crumbs" aria-label="Breadcrumb" style={{ display: "flex", gap: 10, fontSize: 14, color: "var(--muted)", marginBottom: 40 }}>
          <Link href="/" style={{ color: "var(--acc)", fontWeight: 600 }}>Home</Link><span aria-hidden>/</span><span aria-current="page">About</span>
        </nav>
        <div className="founder">
          <div className="portrait reveal">
            <Mascot /><span className="hint">Tap me</span>
            <div className="tile wht" aria-hidden><Code /></div>
            <div className="badge"><span><b>Subhan Balbale</b><br /><span style={{ color: "var(--muted)" }}>Founder, FlowCraft Studio</span></span><span className="chip">{PLACE}</span></div>
          </div>
          <div className="reveal">
            <p className="eyebrow">About</p>
            <h1 className="h2" style={{ marginTop: 14, fontSize: "clamp(40px,5vw,72px)" }}><span className="b">Subhan Balbale</span></h1>
            <p className="lead" style={{ fontWeight: 600, color: "var(--ink)" }}>Software engineer, SEO strategist and founder of FlowCraft Studio.</p>
            <p className="lead">Subhan builds websites, online stores, Google review tools and business software from {PLACE}, then does the SEO that gets them found. He writes the code himself and answers clients on WhatsApp himself.</p>
            <div style={{ display: "flex", gap: 12, marginTop: 30, flexWrap: "wrap" }}>
              <a className="pill acc" href={whatsapp("Hi Subhan, I read your profile and want to talk.")}>WhatsApp Subhan</a>
              <a className="pill ghost" href={LINKS.linkedin}>LinkedIn</a>
              <a className="pill ghost" href={LINKS.github}>GitHub</a>
            </div>
          </div>
        </div>
      </div></section>

      <Sec ground eyebrow="In short" h={["Who is", "Subhan Balbale?"]}
        lead="Subhan Balbale is a full stack engineer and SEO strategist based in Ulwe, Navi Mumbai. He built Super-SPA, Star Scanner with its Smart Review System, MySiteMaker and LeadsFlowPro, built work for Shahi Durbar, B&B Hotel Derby and Delight Services, and is studying for a BCA at Amity University Online.">
        <Table
          head={["", "Details"]}
          rows={[
            ["Based in", `${PLACE}, Maharashtra, India`],
            ["Founder of", "FlowCraft Studio, MySiteMaker"],
            ["Studying", "BCA, Amity University Online"],
            ["Phone and WhatsApp", PHONE_DISPLAY],
            ["Email", EMAIL],
            ["Hours", HOURS],
          ]}
        />
      </Sec>

      <Sec eyebrow="What he works on" h={["Four kinds", "of work."]}
        lead="Most projects mix two or three of them, for example an online store that is also set up to rank on Google Maps.">
        <Cards items={[
          { t: "Full stack engineering", d: "Next.js, React, TypeScript, Node.js, Python and Firebase. MySiteMaker and Star Scanner are built on this stack." },
          { t: "AI and automation", d: "Google Gemini features grounded in real business data, and WhatsApp workflows. MySiteMaker drafts a site from rough notes; Star Scanner drafts review text from a business's own menu." },
          { t: "Technical and local SEO, AEO and GEO", d: "Schema markup, Google Business Profile ranking, competitor gaps and getting cited in AI answers, measured on Super-SPA, the engine he built." },
          { t: "Business software", d: "Custom dashboards and portals, plus restaurant POS, GST billing, pharmacy POS and delivery dispatch set up on proven open-source systems." },
        ]} />
      </Sec>

      <Sec ground eyebrow="Shipped" h={["What has", "Subhan built?"]}>
        <Table
          head={["Product or project", "What it does", "Status"]}
          rows={[
            ["Super-SPA", "His own SEO, local and AI search engine", "In daily use"],
            ["Star Scanner", "Free Google listing and website score", label("Star Scanner")],
            ["Smart Review System", `Counter QR review pages, ${PRICE.reviewsMonthly} a month per outlet`, label("Star Scanner")],
            ["MySiteMaker", `Business websites for 20 trades, ${PRICE.mysitemaker} once`, "Live"],
            ["LeadsFlowPro", "Google Maps lead finder for sales teams", label("LeadsFlowPro")],
            ["Shahi Durbar website", "Brand website with a menu the owners edit", "Live"],
            ["B&B Hotel Derby", "Guest review page", "Delivered"],
            ["Delight Hub", "Review and WhatsApp platform for Delight Services", "Built for the client"],
          ]}
        />
      </Sec>

      <Faq title={copy.faqTitle} items={copy.faqs} />

      <section className="sec"><div className="wrap">
        <div className="band reveal">
          <p>Have a project in mind? Tell Subhan in three quick questions.</p>
          <Link className="pill acc" href="/#start">Start a project →</Link>
        </div>
      </div></section>
    </main>
  );
}

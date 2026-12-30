import Image from "next/image";
import { Tabs } from "@/components/studio/live";
import { Checks, Crumbs, Facts, Faq, Finder, Go, JsonLd, More, Rise, Service, Start, Tile, Top, Want } from "@/components/studio/parts";
import { GOOGLE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, reportLink, SITE_URL } from "@/lib/site";

const PATH = "/seo-retainers";
export const generateMetadata = () => pageMetadata("seo");

/// The sample report: an example cafe with made-up numbers, labelled as one.
/// `n` holds [last month, this month] for each line of COUNTS.
const COUNTS = ["Calls", "Direction requests", "Website visits"];
const MONTHS = [
  {
    n: [[18, 19], [64, 61], [120, 126]],
    why: "Direction requests fell by 3. The Sunday hours on Google were wrong for half the month.",
    did: ["Corrected the Sunday opening hours", "Added 14 menu items to the Google listing", "Put a call button at the top of the website"],
    need: ["Three photos of the front of the shop"],
    next: ["A page for birthday cake orders", "New photos on the listing"],
  },
  {
    n: [[19, 24], [61, 70], [126, 151]],
    why: "All three went up after the new cake page.",
    did: ["Wrote a page for birthday cake orders", "Added 12 new photos to the listing", "Made the website open faster on phones"],
    need: ["Photos of the new cakes"],
    next: ["Answers to questions customers ask", "The same shop details on other sites"],
  },
  {
    n: [[24, 22], [70, 83], [151, 178]],
    why: "Calls fell by 2. The shop was closed for four days.",
    did: ["Answered six questions customers ask on WhatsApp", "Made the name, phone and area match on five other sites", "Fixed three links that did not open"],
    need: ["Nothing this month"],
    next: ["A page for party orders", "A faster menu page"],
  },
];

const Report = ({ m }: { m: (typeof MONTHS)[number] }) => (
  <>
    <dl className="nums">{m.n.map(([was, now], k) => <div key={COUNTS[k]}><dt>{COUNTS[k]}</dt><dd className="t2">{now}</dd><dd className="lab">was {was}</dd></div>)}</dl>
    <p className="why1">{m.why}</p>
    <div className="lists">{([["What we did", m.did], ["What we need from you", m.need], ["Next month", m.next]] as const).map(([h, l]) => <div key={h}><h3>{h}</h3><ul>{l.map((t) => <li key={t}>{t}</li>)}</ul></div>)}</div>
  </>
);

export default async function Google() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("seo");
  return (
    <>
      <Service path={PATH} name="Monthly local SEO" type="Local search engine optimisation and Google Business Profile optimisation" />
      <JsonLd data={{
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#super-spa`,
        name: "Super-SPA (Subhan's Performance Analysis)",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Windows, macOS, Linux",
        description: "Subhan Balbale's own SEO software. It scores a website on technical health, content against live competitors, local and Google Business Profile details, AI search and tracking, with weights that change by type of business.",
        creator: { "@id": FOUNDER_ID },
      }} />
      <Crumbs name="Found on Google" path={PATH} />
      <Top h="Be easier to find on Google" p="Every month we work on your Google listing and your website, and show you what changed. This is called local SEO."><Want need={GOOGLE}>Get found</Want></Top>
      <section className="tiles">
        <Tile top size="wd" tone="lime" pic={<Finder q="cake shop near me" />} h="When someone nearby searches" p="We work on the things that decide if they see you, and if they call." />
        <Tile top size="na" tone="sky" pic={<Image className="fit" src="/home/example-google-report.webp" alt="Example report with sample numbers: your reviews and search places next to the businesses near you" width={560} height={915} sizes="(max-width:820px) 80vw, 26vw" />} h="Next to the others" p="We compare you with the businesses near you. Sample numbers." />
      </section>

      <section id="report">
        <div className="g4 head"><Rise>A report you can read</Rise><p className="lab">One page every month, in plain words. Some numbers go down, and we show those too.</p></div>
        <div className="rep lilac"><div className="card"><Tabs label="Choose a month" tabs={MONTHS.map((m, i) => [`Month ${i + 1}`, <Report key={i} m={m} />])} /><small>Sample report for Sunrise Cafe, an example cafe with made-up numbers.</small></div></div>
      </section>

      <section>
        <div className="g4 head"><Rise>What we work on</Rise></div>
        <Facts items={[
          ["Your Google listing", "The right category, hours, photos, posts and menu."],
          ["Your website", "A page for each thing you sell, clear titles, and faster on phones."],
          ["What AI tools say", "Clear facts and short answers, so tools like ChatGPT can describe your business correctly."],
          ["Businesses near you", "What they show customers that you do not show yet."],
        ]} />
      </section>

      <section>
        <div className="g4 head"><Rise>How a month goes</Rise></div>
        <Facts items={[
          ["Day 1", "We check your listing, your website and the businesses near you."],
          ["Day 14", "We open everything again and correct what slipped."],
          ["Day 30", "You get the report, a short video that explains it, and the plan for next month."],
        ]} />
      </section>

      <section className="g4 big2">
        <h2 className="t2 half">Nobody can promise you first place on Google</h2>
        <div className="half"><p className="t4">Google decides the order. It depends on where the customer is, who else is near you and your reviews. We promise the work and the report. We never buy links or reviews.</p><More href={reportLink(ssLive)}>See where you stand today, free</More></div>
      </section>

      <section className="tiles" id="super-spa">
        <Tile size="ha" tone="sky" pic={<Checks />} h="Super-SPA, our own SEO software" p="It opens every page of your website and of the businesses near you, then lists what to fix first. A salon and an online store are checked in different ways, because customers find them in different ways. We use it for you, so there is nothing to learn." act={<Go href="/work">See our work</Go>} />
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

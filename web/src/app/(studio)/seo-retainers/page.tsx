import Image from "next/image";
import Ask from "@/components/studio/Ask";
import Faq from "@/components/studio/Faq";
import { A, JsonLd, More } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, reportLink, SITE_URL } from "@/lib/site";

const PATH = "/seo-retainers";

export const generateMetadata = () => pageMetadata("seo");

/// The sample report: an example cafe with made-up numbers, labelled as one.
/// `n` holds [last month, this month] for each line of COUNTS.
const COUNTS = ["Calls", "Direction requests", "Website visits"];
const MONTHS = [
  {
    sum: "Fixing what was wrong",
    n: [[18, 19], [64, 61], [120, 126]],
    why: "Direction requests fell by 3. The Sunday hours on Google were wrong for half the month.",
    did: ["Corrected the Sunday opening hours.", "Added 14 menu items with prices to the Google listing.", "Put a call button at the top of the website."],
    need: ["Three photos of the front of the shop."],
    next: ["A page for birthday cake orders.", "New photos on the listing."],
  },
  {
    sum: "A new page for cakes",
    n: [[19, 24], [61, 70], [126, 151]],
    why: "",
    did: ["Wrote a page for birthday cake orders.", "Added 12 new photos to the listing.", "Made the website open faster on phones."],
    need: ["Prices for the new cakes."],
    next: ["Answers to questions customers ask.", "The same shop details on other sites."],
  },
  {
    sum: "Closed for four days",
    n: [[24, 22], [70, 83], [151, 178]],
    why: "Calls fell by 2. The shop was closed for four days.",
    did: ["Answered six questions customers ask on WhatsApp.", "Made the name, phone and area match on five other sites.", "Fixed three links that did not open."],
    need: ["Nothing this month."],
    next: ["A page for party orders.", "A faster menu page."],
  },
];
const MOST = COUNTS.map((_, k) => Math.max(...MONTHS.flatMap((m) => m.n[k])));
const SHOW = [s.grM1, s.grM2, s.grM3];
const PICK = [s.grP1, s.grP2, s.grP3];

const WORK = [
  ["Your Google listing", "The right category, hours, photos, posts and menu."],
  ["Your website", "A page for each thing you sell, clear titles, and faster on phones."],
  ["What AI tools say about you", "Clear facts and short answers, so tools like ChatGPT can describe your shop correctly."],
  ["The shops near you", "What they show customers that you do not show yet."],
];
const DAYS = [
  ["Day 1: where you stand", "We check your listing, your website and the shops near you."],
  ["Day 14: are the fixes live?", "We open everything again and correct what slipped."],
  ["Day 30: your report", "Before and after, a short video that explains it, and the plan for next month."],
];
const TOOL = ["Can Google read it?", "Does it answer what people search?", "Are the shop details right?", "Can AI tools quote it?", "Is it easy to call you?"];

const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#16B26B" /><path d="M6.8 12.4l3.5 3.5 6.9-7.8" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>;
const Ring = ({ c }: { c: string }) => <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke={c} strokeWidth="4" /></svg>;

export default async function GoogleGrowth() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("seo");
  return (
    <main className={s.wrap}>
      <JsonLd data={{
        "@graph": [
          {
            "@type": "Service",
            "@id": `${SITE_URL}${PATH}#service`,
            name: "Monthly local SEO",
            serviceType: "Local search engine optimisation and Google Business Profile optimisation",
            provider: { "@id": FOUNDER_ID },
            brand: { "@id": `${SITE_URL}/#organization` },
            areaServed: [{ "@type": "City", name: "Navi Mumbai" }, { "@type": "Country", name: "India" }],
            offers: { "@type": "Offer", description: "Written quote", priceCurrency: "INR" },
          },
          {
            "@type": "SoftwareApplication",
            "@id": `${SITE_URL}/#super-spa`,
            name: "Super-SPA (Subhan's Performance Analysis)",
            applicationCategory: "BusinessApplication",
            operatingSystem: "Windows, macOS, Linux",
            description: "Subhan Balbale's private website checking tool. It scores a website on technical health, content against live competitors, local and Google Business Profile details, AI search and tracking, with weights that change by type of business.",
            creator: { "@id": FOUNDER_ID },
          },
          {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
              { "@type": "ListItem", position: 2, name: "Google growth", item: `${SITE_URL}${PATH}` },
            ],
          },
        ],
      }} />

      <section className={s.lead}>
        <h1>Be easier to find on Google</h1>
        <p className={s.sub}>Every month we work on your Google listing and your website, and show you what changed. It is called local SEO: helping people near you find your shop.</p>
        <div className={s.leadBtns}><A className={s.btn} href="/#start">Get a written quote</A><a className={`${s.btn} ${s.soft}`} href="#report">See a sample report</a></div>
      </section>

      <section className={s.grRep} id="report">
        <div className={s.grIntro}><h2 className={s.h2s}>See what you get every month</h2><p>One page, in plain words. Some numbers go down, and we show those too.</p></div>
        <fieldset className={s.pick}>
          <legend className={s.sr}>Choose a month</legend>
          {MONTHS.map((m, i) => <label key={m.sum}><input type="radio" name="month" className={PICK[i]} defaultChecked={!i} />Month {i + 1}<span>{m.sum}</span></label>)}
        </fieldset>
        <div className={s.grPaper}>
          {MONTHS.map((m, i) => (
            <div key={m.sum} className={SHOW[i]}>
              <div className={s.grTop}><div><h3>Sunrise Cafe</h3><p>Month {i + 1}</p></div><span>Sample report</span></div>
              <div className={s.grIn}>
                <h4>From Google, before and now</h4>
                <dl className={s.grNum}>
                  {m.n.map(([was, now], k) => (
                    <div key={COUNTS[k]}>
                      <dt>{COUNTS[k]}<span>was {was}</span></dt>
                      <dd>{now}</dd>
                      <dd className={s.grBar} aria-hidden="true">{[was, now].map((v, j) => <i key={j} style={{ width: `${(v * 100) / MOST[k]}%` }} />)}</dd>
                    </div>
                  ))}
                </dl>
                {m.why && <p className={s.grWhy}>{m.why}</p>}
                <div className={s.grLists}>
                  <div><h4>What we did</h4><ul>{m.did.map((t) => <li key={t}><Tick />{t}</li>)}</ul></div>
                  <div><h4>What we need from you</h4><ul>{m.need.map((t) => <li key={t}><Ring c="#ffbf35" />{t}</li>)}</ul></div>
                  <div><h4>Next month</h4><ul>{m.next.map((t) => <li key={t}><Ring c="#46aeff" />{t}</li>)}</ul></div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <p className={`${s.grSide} ${s.grSmall}`}>Example cafe with made-up numbers. Yours would show your own.</p>
      </section>

      <section className={s.grWork}>
        <div className={s.grMap}><Image src="/art/map.svg" alt="Drawing of a map with one bright pin standing out from the grey ones" width={460} height={260} /></div>
        <div><h2 className={s.h2}>What we work on</h2><ul>{WORK.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ul></div>
      </section>

      <section>
        <h2 className={s.h2}>How a month goes</h2>
        <div className={s.grDots} aria-hidden="true">{Array.from({ length: 30 }, (_, i) => [1, 14, 30].includes(i + 1) ? <i key={i} className={s.grKey}>{i + 1}</i> : <i key={i} />)}</div>
        <ol className={s.grDays}>{DAYS.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol>
        <div className={s.grFirst}>
          <p>You can try one month and stop there. We recommend three, because search moves slowly.</p>
          <p>Want to see where you stand first? <More href={reportLink(ssLive)}>Get my free report</More></p>
        </div>
      </section>

      <section className={s.grNo}>
        <h2>Nobody can promise you first place on Google</h2>
        <div>
          <p>Google decides the order. It depends on where the customer is, the shops near you and your reviews.</p>
          <p>We promise the work and the report. We never buy links or reviews.</p>
        </div>
      </section>

      <section className={s.grTool} id="super-spa">
        <h2 className={s.h2s}>We built our own tool for this</h2>
        <div>
          <p>It is called Super-SPA. It reads your website and the websites of shops near you, then lists what to fix first. A salon and an online store are scored differently, because customers find them in different ways. It is private, so there is nothing for you to buy or learn.</p>
          <ul>{TOOL.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />

      <Ask h="What do you want to be found for?" p="Send your website and Google Maps link. We reply with what it takes and what it costs." />
    </main>
  );
}

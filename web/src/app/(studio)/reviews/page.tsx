import Faq from "@/components/studio/Faq";
import { JsonLd, WaIcon } from "@/components/studio/parts";
import SampleReview from "@/components/studio/SampleReview";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { inr } from "@/lib/settings";
import { reportLink, SITE_URL, whatsapp } from "@/lib/site";

const PATH = "/reviews";
const WA = whatsapp("Hi Subhan, I want a Google review page for my shop. My Google Maps link: ");

export const generateMetadata = () => pageMetadata("reviews");

const GET = [
  ["Your own review page", "With your shop name, and a link you can also send on WhatsApp."],
  ["A QR to print", "A stand and an A4 poster, ready for a local press. One print costs about ₹40."],
  ["Reviews written around your shop", "They use your menu or your services. On plans of 3 months or more, ask for a fresh set every month."],
  ["Private messages from customers", "Sign in to read them, then reply on WhatsApp."],
];

export default async function Reviews() {
  const { site: { price: { reviewsNums: p }, ssLive }, faqTitle, faqs } = await pageCopy("reviews");
  const plans: [number, number][] = [[1, p.m1], [3, p.m3], [6, p.m6], [12, p.m12]];
  const name = (m: number) => `${m} month${m > 1 ? "s" : ""}`;
  const start = <a className={s.btn} href={WA}><WaIcon />Set it up on WhatsApp</a>;
  return (
    <main className={s.wrap}>
      <JsonLd data={{
        "@type": "Service",
        "@id": `${SITE_URL}/#ssrs`,
        name: "Subhan's Smart Review System (SSRS)",
        serviceType: "Google review collection for local businesses",
        description: "A QR review page for each outlet. Customers tap a star and get a short review to edit and post from their own Google account. By default every customer, at every rating, gets the same public Google review link.",
        provider: { "@id": `${SITE_URL}/#organization` },
        isRelatedTo: { "@id": `${SITE_URL}/#starscanner` },
        areaServed: { "@type": "Country", name: "India" },
        offers: plans.map(([m, n]) => ({ "@type": "Offer", name: name(m), price: String(n), priceCurrency: "INR" })),
      }} />
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Google reviews", item: `${SITE_URL}${PATH}` },
        ],
      }} />

      <section className={s.lead}>
        <h1>Make it easy to leave a Google review</h1>
        <p className={s.sub}>Your customer scans a QR at the counter, taps a star and gets a short review to edit. They post it from their own Google account.</p>
        <div className={s.leadBtns}>{start}<a className={`${s.btn} ${s.soft}`} href="#try">Try it as a customer</a></div>
      </section>

      <section className={s.rvTry} id="try">
        <div className={s.rvHead}><h2 className={s.h2s}>Try it as your customer</h2><p>Tap a star on the phone. Try a low one too.</p></div>
        <SampleReview />
      </section>

      <section className={s.rvTell}>
        <div>
          <h2 className={s.h2s}>An unhappy customer can tell you first</h2>
          <p>One, two or three stars opens a private message to you, with a WhatsApp button. You can put it right while they are still in the shop.</p>
          <p>The Google link stays on that screen too. Every customer gets it, at any star.</p>
        </div>
        <div className={s.rvChat}>
          <p className={s.rvCap}>Example messages</p>
          <p className={s.rvIn}><b>From a customer, 2 stars</b>The cold coffee took 25 minutes on Saturday evening. Nobody told us there would be a wait.</p>
          <p className={s.rvOut}><b>Your reply</b>Thank you for telling us. We were short of staff on Saturday. We have added one more person for the evening.</p>
        </div>
      </section>

      <section className={s.rvGet}>
        <div><h2 className={s.h2}>What you get</h2><ul>{GET.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ul></div>
        <div className={s.rvNums}>
          <p>Your page counts for you</p>
          <dl>{[["people scanned", 41], ["went on to Google", 23], ["sent you a message", 1]].map(([t, n]) => <div key={t}><dt>{t}</dt><dd>{n}</dd></div>)}</dl>
          <p>Example numbers for 7 days. Google does not tell us who posted, so we count the taps.</p>
        </div>
      </section>

      <section className={s.rvPrice} id="price">
        <h2 className={s.h2}>One price for each outlet</h2>
        <div>
          <ul className={s.rvPlans}>
            {plans.map(([m, n]) => (
              <li key={m}>
                <h3>{name(m)}</h3><b>{inr(n)}</b><span>{inr(Math.round(n / m))} a month</span>
                {p.m1 * m > n && <span className={s.rvSave}>Save {inr(p.m1 * m - n)}</span>}
              </li>
            ))}
          </ul>
          <p className={s.rvFine}>You pay once by UPI for the months you pick. No GST is added and nothing is charged by itself. A plan is not refunded once paid. More than one outlet? Ask us for a quote.</p>
        </div>
        <div className={s.rvStart}>
          <h3>How to start</h3>
          <ol><li>Send us your Google Maps link.</li><li>Pick a plan and pay by UPI.</li><li>Print the QR and put it on your counter.</li></ol>
          {start}
        </div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />

      <section className={`${s.ssEnd} ${s.yellow}`}>
        <div><h2 className={s.h2s}>Not sure you need it?</h2><p>Check your listing first. The free report puts your reviews next to the top three near you.</p></div>
        <a className={s.btn} href={reportLink(ssLive)}>Get my free report</a>
      </section>
    </main>
  );
}

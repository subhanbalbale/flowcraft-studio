import Ask from "@/components/studio/Ask";
import Faq from "@/components/studio/Faq";
import { A, JsonLd } from "@/components/studio/parts";
import { LeadsFlowRow, MySiteMakerCard, StarScannerCard, SuperSpaCard } from "@/components/studio/Products";
import SampleTill from "@/components/studio/SampleTill";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, SITE_URL } from "@/lib/site";

const PATH = "/custom-software";

export const generateMetadata = () => pageMetadata("software");

const SWAP = [
  ["Bills written by hand, then added up at night", "A billing screen that adds up the day for you"],
  ["Bookings spread over a notebook and WhatsApp chats", "One calendar your whole team can open on a phone"],
  ["Calling the shop to ask how the day went", "One page with today's sales, wherever you are"],
  ["Typing the same WhatsApp message again and again", "Booking and bill messages that are ready to send"],
];

/// Other people's software. Mark one `ready` only after we have run and checked it.
const SYSTEMS = [
  { name: "Free GST Billing Software", what: "GST bills for shops", maker: "DiceCodes", licence: "MIT", url: "https://github.com/IamRamgarhia/Free-GST-Billing-Software", ready: true },
  { name: "OrderRestro", what: "Restaurant billing and kitchen screen", maker: "Nodedr", licence: "AGPL-3.0", url: "https://github.com/Raktim94/orderrestro", ready: false },
  { name: "DRXStore", what: "Medical shop billing with expiry dates", maker: "psvim", licence: "GPL-3.0", url: "https://github.com/psvim/drxstore", ready: false },
  { name: "Fleetbase", what: "Delivery and rider tracking", maker: "Fleetbase", licence: "AGPL-3.0", url: "https://github.com/fleetbase/fleetbase", ready: false },
];

const STEPS = [
  ["1. Show us how you work", "Send a photo of your bill book, register or sheet on WhatsApp.", "You pay: nothing"],
  ["2. Get a written quote", "It lists the screens, the price and the date.", "You pay: nothing yet"],
  ["3. We build, you test", "You try it with your own work and tell us what to change.", "You pay: half to start"],
  ["4. Go live", "We train your team and hand over the code.", "You pay: the other half"],
];

export default async function Software() {
  const { site: { ssLive, lfpLive }, faqTitle, faqs } = await pageCopy("software");
  return (
    <main className={s.wrap}>
      <JsonLd data={{
        "@type": "Service",
        "@id": `${SITE_URL}/#software`,
        name: "Custom business software, and POS and billing setup",
        serviceType: "Custom software development, and installation, configuration and support of open-source business software",
        provider: { "@id": FOUNDER_ID },
        brand: { "@id": `${SITE_URL}/#organization` },
        areaServed: [{ "@type": "City", name: "Navi Mumbai" }, { "@type": "Country", name: "India" }],
        offers: { "@type": "Offer", description: "Written quote", priceCurrency: "INR" },
      }} />
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Software", item: `${SITE_URL}${PATH}` },
        ],
      }} />

      <section className={s.lead}>
        <h1>Custom software for the way you work</h1>
        <p className={s.sub}>Billing, bookings, reports and WhatsApp tools for shops, restaurants, salons and clinics. Built by Subhan Balbale in Navi Mumbai.</p>
        <div className={s.leadBtns}><A className={s.btn} href="/#start">Get a written quote</A><a className={`${s.btn} ${s.soft}`} href="#try">Try a sample screen</a></div>
      </section>

      <section className={s.trySoft} id="try">
        <div>
          <h2 className={s.h2s}>Try a sample screen</h2>
          <p>Add a few items and take the payment. The owner&apos;s phone updates by itself.</p>
        </div>
        <SampleTill />
        <p className={s.tryNote}>Example cafe with sample numbers. We made this small screen for you to try here. Yours would have your own items, prices and steps.</p>
      </section>

      <section>
        <h2 className={s.h2}>What slows your day down?</h2>
        <div className={s.swap}>
          <div className={`${s.row} ${s.hd}`} aria-hidden="true"><p>If this is your day</p><p>We can build this</p></div>
          {SWAP.map(([now, then]) => <div key={now} className={s.row}><p>{now}</p><p>{then}</p></div>)}
        </div>
      </section>

      <section>
        <h2 className={`${s.h2} ${s.mid}`}>Software we built</h2>
        <div className={s.products}>
          <MySiteMakerCard />
          <StarScannerCard live={ssLive} />
          <SuperSpaCard />
        </div>
        <LeadsFlowRow live={lfpLive} />
      </section>

      <section className={s.oss}>
        <div>
          <h2 className={s.h2s}>Open-source systems we can set up for you</h2>
          <p>Sometimes a good system already exists. Other people made these four and share them free. We did not write them.</p>
          <p>You pay us only to set one up, train your team and help afterwards.</p>
        </div>
        <ul className={s.sys}>
          {SYSTEMS.map(({ name, what, maker, licence, url, ready }) => (
            <li key={name}>
              <div>
                <h3>{name}</h3>
                <p className={s.by}>{what}. Made by {maker}, <span className={s.nowrap}>{licence} licence</span>.</p>
                <a href={url} aria-label={`See the maker's page for ${name}`}>See the maker&apos;s page</a>
              </div>
              <p className={`${s.st} ${ready ? s.ready : ""}`}>{ready ? "Ready to set up" : "On request. We test it before we quote"}</p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={s.h2}>How a project goes</h2>
        <ol className={s.go4}>{STEPS.map(([h, p, pay]) => <li key={h}><h3>{h}</h3><p>{p}</p><p className={s.pay}>{pay}</p></li>)}</ol>
      </section>

      <Faq title={faqTitle} faqs={faqs} />

      <Ask h="Tell us what slows you down" p="A photo of your bill book or sheet is enough to start." />
    </main>
  );
}

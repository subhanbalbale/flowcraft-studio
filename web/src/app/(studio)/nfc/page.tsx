import Image from "next/image";
import Faq from "@/components/studio/Faq";
import { Crumbs, JsonLd, More, WaIcon } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { SITE_URL, whatsapp } from "@/lib/site";

const PATH = "/nfc";
const WA = whatsapp("Hi Subhan, I want a quote for stands or cards. What, how many and my link: ");

export const generateMetadata = () => pageMetadata("nfc");

const OPENS = ["Reviews", "Menu", "WhatsApp"];
const PICK = [s.sdP1, s.sdP2, s.sdP3];
const MENU = [["Masala chai", 20], ["Cold coffee", 80], ["Vada pav", 25], ["Sandwich", 70], ["Cake slice", 90]];
const RANGE = [
  { t: "Counter stand", d: "Sits by the bill. Customers tap it or scan the QR.", src: "/art/qr-stand.svg", w: 336, h: 440, alt: "Drawing of a counter stand with a QR code", tone: s.green },
  { t: "Business card", d: "Tap it to share your number, website or catalogue.", src: "/art/card.svg", w: 300, h: 220, alt: "Drawing of two business cards with a tap sign", tone: s.lilac },
  { t: "Keychain", d: "For delivery staff, field sales or events.", src: "/art/keychain.svg", w: 220, h: 240, alt: "Drawing of a keychain with a tap sign", tone: s.pink },
  { t: "Key fob", d: "A small tag for hotel keys, staff badges or tables.", src: "/art/key-fob.svg", w: 220, h: 240, alt: "Drawing of a drop-shaped key fob with a smile", tone: s.yellow },
];

export default async function Stands() {
  const { faqTitle, faqs } = await pageCopy("nfc");
  return (
    <main className={s.wrap}>
      <JsonLd data={{
        "@type": "OfferCatalog",
        "@id": `${SITE_URL}/#nfc`,
        name: "FlowCraft Studio QR and NFC stands and cards",
        provider: { "@id": `${SITE_URL}/#organization` },
        itemListElement: RANGE.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: `NFC ${i.t.toLowerCase()}` }, description: "Written quote" })),
      }} />
      <Crumbs name="QR and NFC stands" path={PATH} />

      <section className={s.lead}>
        <h1>One tap opens your page</h1>
        <p className={s.sub}>A stand or card with a small NFC chip inside. A customer holds their phone to it, and your review page, menu or WhatsApp opens. There is no app to install.</p>
        <div className={s.leadBtns}><a className={s.btn} href={WA}><WaIcon />Get a written quote</a><a className={`${s.btn} ${s.soft}`} href="#range">See all four</a></div>
      </section>

      <section className={s.sdTry} id="try">
        <div><h2 className={s.h2s}>What should yours open?</h2><p>Pick one and look at the phone.</p></div>
        <fieldset className={s.pick}>
          <legend className={s.sr}>What the tap opens</legend>
          {OPENS.map((t, i) => <label key={t}><input type="radio" name="tap" className={PICK[i]} defaultChecked={!i} />{t}</label>)}
        </fieldset>
        <p className={s.sdEx}>Example cafe.</p>
        <div className={s.sdStage}>
          <Image src="/art/qr-stand.svg" alt="" width={336} height={440} />
          <svg className={s.sdWave} viewBox="0 0 50 80" fill="none" stroke="#1F1A2E" strokeWidth="7" strokeLinecap="round" aria-hidden="true"><path d="M8 26a22 22 0 0 1 0 28M22 14a42 42 0 0 1 0 52M36 2a62 62 0 0 1 0 76" /></svg>
          <div className={s.sdPhone}>
            <div className={s.sdO1}>
              <h3>Sunrise Cafe</h3>
              <p>How was your visit?</p>
              <svg viewBox="0 0 540 96" fill="#FFBF35" aria-hidden="true">{[0, 1, 2, 3, 4].map((i) => <path key={i} transform={`translate(${4 + i * 108} 2)`} d="M50 0L64 31L98 34L73 57L79 90L50 74L21 90L27 57L2 34L36 31z" />)}</svg>
              <small>Tap a star</small>
            </div>
            <div className={s.sdO2}><h3>Sunrise Cafe</h3><ul>{MENU.map(([t, n]) => <li key={t}>{t}<span>₹{n}</span></li>)}</ul></div>
            <div className={s.sdO3}><h3>Sunrise Cafe</h3><p>Hi, is there a table for four at 7?</p></div>
          </div>
        </div>
      </section>

      <section id="range">
        <h2 className={s.h2}>Four things you can order</h2>
        <div className={s.sdSet}>
          {RANGE.map((i) => <article key={i.t}><figure className={i.tone}><Image src={i.src} alt={i.alt} width={i.w} height={i.h} /></figure><h3>{i.t}</h3><p>{i.d}</p></article>)}
        </div>
        <p className={s.sdFine}>These are drawings. Yours is printed with your own logo and colours.</p>
      </section>

      <section className={s.sdOrder}>
        <div>
          <h2 className={s.h2}>How to order</h2>
          <ol><li>Send your logo, the link it should open and how many you need.</li><li>We send a written price with delivery included.</li><li>We print it, set the link, test it and send it to you.</li></ol>
        </div>
        <div className={s.sdPrint}>
          <h3>Only need a QR on paper?</h3>
          <p>Our Google reviews plan includes a stand and a poster you can print at a shop near you. One print costs about ₹40.</p>
          <More href="/reviews">See Google reviews</More>
        </div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />
    </main>
  );
}

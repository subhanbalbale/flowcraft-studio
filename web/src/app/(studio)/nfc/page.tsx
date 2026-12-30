import Image from "next/image";
import { Tabs } from "@/components/studio/live";
import { A, Crumbs, Facts, Faq, JsonLd, Rise, Start, Tile, Top, Want } from "@/components/studio/parts";
import { STANDS } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { SITE_URL } from "@/lib/site";

const PATH = "/nfc";
export const generateMetadata = () => pageMetadata("nfc");

const RANGE = [
  { t: "Counter stand", d: "Sits by the bill. Customers tap it or scan the QR.", src: "/art/qr-stand.svg", w: 336, h: 440, alt: "Drawing of a counter stand with a QR code", tone: "lime" },
  { t: "Business card", d: "Tap it to share your number, website or catalogue.", src: "/art/card.svg", w: 300, h: 220, alt: "Drawing of two business cards with a tap sign", tone: "lilac" },
  { t: "Keychain", d: "For delivery staff, field sales or events.", src: "/art/keychain.svg", w: 220, h: 240, alt: "Drawing of a keychain with a tap sign", tone: "rose" },
  { t: "Key fob", d: "A small tag for hotel keys, staff badges or tables.", src: "/art/key-fob.svg", w: 220, h: 240, alt: "Drawing of a drop-shaped key fob", tone: "sky" },
];

export default async function Stands() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("nfc");
  return (
    <>
      <JsonLd data={{ "@type": "ItemList", "@id": `${SITE_URL}/#nfc`, name: "FlowCraft Studio QR and NFC stands and cards", itemListElement: RANGE.map((i, k) => ({ "@type": "ListItem", position: k + 1, name: `NFC ${i.t.toLowerCase()}` })) }} />
      <Crumbs name="QR and NFC stands" path={PATH} />
      <Top h="One tap opens your page" p="A stand or card with a small NFC chip inside. A customer holds their phone to it, and your review page, menu or WhatsApp opens. There is no app to install."><Want need={STANDS}>I want stands</Want></Top>
      <section className="tiles two">
        {RANGE.map((i) => <Tile top key={i.t} size="ha" tone={i.tone} pic={<Image className="fit art" src={i.src} alt={i.alt} width={i.w} height={i.h} />} h={i.t} p={i.d} />)}
      </section>
      <section className="g4">
        <div className="half"><h2 className="t2">What should yours open?</h2><p className="after">These are drawings and an example cafe. Yours is printed with your own logo and colours.</p></div>
        <div className="half rep sky"><div className="card"><Tabs label="What the tap opens" tabs={[
          ["Reviews", <p key="r" className="t3">How was your visit to Sunrise Cafe? Tap a star.</p>],
          ["Menu", <p key="m" className="t3">Masala chai, cold coffee, vada pav and today&apos;s cake.</p>],
          ["WhatsApp", <p key="w" className="t3">Hi, is there a table for four at 7?</p>],
        ]} /></div></div>
      </section>
      <section>
        <div className="g4 head"><Rise>How to order</Rise></div>
        <Facts n items={[
          ["Send us", "Your logo, the link it should open and how many you need."],
          ["See the design", "We send you the design on WhatsApp and tell you when it can arrive."],
          ["Receive", "We print it, set the link, test it and send it to you."],
        ]} />
        <p className="after">Only need a QR on paper? SSRS includes a stand and a poster you can print near you. <A href="/reviews">See Google reviews</A></p>
      </section>
      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} need={STANDS} />
    </>
  );
}

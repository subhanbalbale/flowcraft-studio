import Image from "next/image";
import { Faq, JsonLd, PageHero, Sec } from "@/components/Blocks";
import { SITE_URL, whatsapp } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";

const PATH = "/nfc";
const WA = whatsapp("Hi Subhan, I want a quote for NFC stands or cards. Product, quantity and my link: ");

export const generateMetadata = () => pageMetadata("nfc");

const ITEMS = [
  { t: "Google review counter stand", d: "Sits by the billing counter. Tap or scan to open your review page. Pairs with the Smart Review System.", img: "/nfc/nfc-google-standee.png", w: 500, h: 368 },
  { t: "NFC business card", d: "Tap to share your contact, WhatsApp, website or catalogue. Change the link without printing new cards.", img: "/nfc/nfc-business-card.jpg", w: 500, h: 500 },
  { t: "NFC keychain", d: "Your link on your keys, for delivery staff, field sales or events.", img: "/nfc/nfc-keychain.jpg", w: 500, h: 500 },
  { t: "NFC key fob", d: "A compact tag for hotel keys, staff badges or counter displays.", img: "/nfc/nfc-keyfob.webp", w: 600, h: 600 },
];

export default async function Page() {
  const copy = await pageCopy("nfc");
  return (
    <main>
      <JsonLd data={{
        "@type": "OfferCatalog",
        "@id": `${SITE_URL}/#nfc`,
        name: "FlowCraft Studio NFC stands and cards",
        provider: { "@id": `${SITE_URL}/#organization` },
        itemListElement: ITEMS.map((i) => ({ "@type": "Offer", itemOffered: { "@type": "Product", name: i.t, image: `${SITE_URL}${i.img}` }, description: "Custom quote" })),
      }} />

      <PageHero
        crumb="NFC stands and cards"
        path={PATH}
        tag="Made to order · shipped across India"
        h={["Review stands and cards", "that open with one tap."]}
        lead="A customer taps their phone on the stand and your Google review page, menu or WhatsApp opens. No app, no camera. Review stands carry a QR code too, for phones without NFC."
        ctas={[{ label: "Get a custom quote →", href: WA }, { label: "See the range", href: "#range", ghost: true }]}
      />

      <Sec id="range" eyebrow="The range" h={["Four things", "you can order."]}
        lead="Each one is printed with your brand, programmed with your link and tested before it ships.">
        <div className="prods">
          {ITEMS.map((i) => (
            <article className="prod reveal" key={i.t}>
              <div className="nfcimg"><Image src={i.img} alt={i.t} width={i.w} height={i.h} sizes="(max-width:640px) 90vw, 40vw" /></div>
              <h3>{i.t}</h3>
              <p>{i.d}</p>
            </article>
          ))}
        </div>
      </Sec>

      <Sec ground eyebrow="How it works" h={["A small chip", "you can rewrite."]}
        lead="Each piece holds a rewritable NFC chip. A phone touching it opens the link stored on the chip. Because the chip can be rewritten, you can point it somewhere new later without reprinting anything.">
        <div className="band reveal" style={{ marginTop: 0 }}>
          <p>Priced on a custom quote: it depends on the product, the print, the quantity and where it ships. Send your logo, your link and how many you need.</p>
          <a className="pill acc" href={WA}>Ask for an NFC quote →</a>
        </div>
      </Sec>

      <Faq title={copy.faqTitle} items={copy.faqs} />
    </main>
  );
}

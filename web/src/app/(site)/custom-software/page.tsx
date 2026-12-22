import Image from "next/image";
import { Cards, Faq, JsonLd, PageHero, Sec, Start, Steps } from "@/components/Blocks";
import { FOUNDER_ID, SITE_URL } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";

const PATH = "/custom-software";

export const generateMetadata = () => pageMetadata("software");

const SYSTEMS = [
  {
    tag: "Restaurants, cafes, cloud kitchens", t: "Restaurant POS: OrderRestro",
    pts: ["Counter and dine-in billing with thermal receipts", "UPI QR payments", "Table plan, QR table ordering", "Kitchen display with live ticket timers", "Stock, recipe costing and suppliers", "Staff roles and several branches"],
    img: { src: "/software/orderrestro-pos.webp", w: 1200, h: 750, cap: "OrderRestro by Nodedr Infotech, open source under AGPL-3.0." },
  },
  {
    tag: "Retail, FMCG, clothing, services", t: "GST billing: Free GST Billing Software",
    pts: ["CGST and SGST, or IGST, by the customer's state", "HSN summaries from your invoices", "GSTR-1 and GSTR-3B files for the GST portal's offline tool", "80 mm receipts and A4 PDF invoices", "Runs fully offline on the shop computer"],
    img: { src: "/software/gst-billing-dashboard.webp", w: 640, h: 640, cap: "Free GST Billing Software by DiceCodes, open source under MIT." },
  },
  {
    tag: "Pharmacies, medical stores, grocery", t: "Pharmacy POS: DRXStore",
    pts: ["Batch and expiry tracking, so expired stock is not sold", "Low-stock alerts and an expiry report", "UPI, card, cheque and credit payments", "Customer credit ledger for udhar khata"],
    img: null, note: "DRXStore is open source under GPL-3.0.",
  },
  {
    tag: "Brands with their own riders", t: "Delivery dispatch: Fleetbase",
    pts: ["Live map of drivers and vehicles", "Orders allocated from one workbench", "Route planning for the day's runs", "A rider app for deliveries"],
    img: { src: "/software/fleetbase-navigator.webp", w: 520, h: 1131, cap: "Fleetbase, open source under AGPL-3.0." },
  },
];

export default async function Page() {
  const copy = await pageCopy("software");
  return (
    <main>
      <JsonLd data={{
        "@type": "Service",
        "@id": `${SITE_URL}/#software`,
        name: "Custom business software, and POS and billing setup",
        serviceType: "Custom software development, and installation, configuration and support of open-source business software",
        provider: { "@id": FOUNDER_ID },
        brand: { "@id": `${SITE_URL}/#organization` },
        areaServed: [{ "@type": "City", name: "Navi Mumbai" }, { "@type": "Country", name: "India" }],
        offers: { "@type": "Offer", description: "Custom quote", priceCurrency: "INR" },
      }} />

      <PageHero
        crumb="Custom software"
        path={PATH}
        tag="Dashboards · billing · POS · automation"
        h={["Software that fits", "how your business runs."]}
        lead="Subhan Balbale writes custom software when nothing off the shelf fits, and sets up proven open-source billing and POS when something does. Either way you get one person who builds it, trains your team and answers on WhatsApp."
        ctas={[{ label: "Ask for a software quote →", href: "#start" }, { label: "See the billing systems", href: "#systems", ghost: true }]}
      />

      <Sec eyebrow="Two ways to get it" h={["Built from scratch,", "or set up for you."]}>
        <Cards items={[
          { tag: "Written by Subhan", t: "Custom software", d: "Dashboards, client portals, booking and order systems, WhatsApp automation. Delight Hub, built for Delight Services, runs a WhatsApp inbox with auto-reply rules and ticket assignment. You own the code." },
          { tag: "Open source, set up by Subhan", t: "POS and billing", d: "Four established open-source systems, written by their own developers and credited below. Subhan configures them for your menu, tax rates, outlets and printers. No commission on any bill." },
        ]} />
      </Sec>

      <Sec id="systems" ground eyebrow="Open-source systems" h={["Four systems", "Subhan can set up."]}
        lead="Open source means the code is public. You are never locked in to one vendor, nobody takes a cut of each bill, and it can run on your own computer.">
        <div style={{ display: "grid", gap: 26 }}>
          {SYSTEMS.map((s) => (
            <article className="prod reveal split" key={s.t} style={{ alignItems: "start" }}>
              <div>
                <span className="ctag">{s.tag}</span>
                <h3 style={{ marginTop: 14 }}>{s.t}</h3>
                <ul className="list" style={{ marginTop: 14 }}>{s.pts.map((p) => <li key={p}>{p}</li>)}</ul>
                {s.note && <p className="tnote">{s.note}</p>}
              </div>
              {s.img && (
                <figure className="shot" style={s.img.h >= s.img.w ? { maxWidth: s.img.h > s.img.w ? 200 : 340, justifySelf: "center" } : undefined}>
                  <Image src={s.img.src} alt={`Screenshot of ${s.t.split(": ")[1]}`} width={s.img.w} height={s.img.h} sizes="(max-width:900px) 90vw, 40vw" />
                  <figcaption>{s.img.cap}</figcaption>
                </figure>
              )}
            </article>
          ))}
        </div>
      </Sec>

      <Sec eyebrow="How it goes" h={["What Subhan does", "in a setup."]}>
        <Steps items={[
          ["Pick the right system", "A short call about how you bill today and what slows the counter down."],
          ["Install and configure", "Menu or stock, GST rates, printers, scanners, outlets and staff roles."],
          ["Train the team", "Your cashiers and managers learn it on your own counter."],
          ["Support on WhatsApp", "Questions and fixes go to Subhan directly."],
        ]} />
      </Sec>

      <Faq title={copy.faqTitle} items={copy.faqs} />

      <Start title={["Tell Subhan", "what slows you down."]} />
    </main>
  );
}

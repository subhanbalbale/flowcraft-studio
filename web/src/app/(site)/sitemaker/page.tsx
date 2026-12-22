import Image from "next/image";
import Link from "next/link";
import { Chips, Faq, JsonLd, PageHero, Sec, Steps, Table, Ticks } from "@/components/Blocks";
import { LINKS, SITE_URL } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { getSite } from "@/lib/settings";

const PATH = "/sitemaker";

export const generateMetadata = () => pageMetadata("sitemaker");

const TRADES = [
  "Restaurant and cafe", "Catering", "Salon and spa", "Tutor and coaching", "Gym and fitness", "Clinic and doctor",
  "Bakery and cake shop", "Contractor and repairs", "Boutique and clothing", "Event planner", "Photographer",
  "Real estate", "Travel agency", "Pet care and vet", "Garage and car service", "Beauty products", "Dental",
  "Interior designer", "Jewellery", "Preschool",
];

export default async function Page() {
  const copy = await pageCopy("sitemaker");
  const { price: PRICE, offer } = await getSite();
  return (
    <main>
      <JsonLd data={{
        "@type": "Product",
        "@id": `${SITE_URL}/#mysitemaker`,
        name: "MySiteMaker",
        description: "Ready business websites for 20 Indian trades, filled in from a Google Maps listing or rough notes, with a live preview before payment and hosting included.",
        url: `${LINKS.mysitemaker}/`,
        image: `${SITE_URL}/showcase/mysitemaker-home.webp`,
        brand: { "@type": "Brand", name: "MySiteMaker" },
        manufacturer: { "@id": `${SITE_URL}/#organization` },
        offers: { "@type": "Offer", price: String(PRICE.mysitemakerNum), priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${LINKS.mysitemaker}/pricing` },
      }} />

      <PageHero
        crumb="MySiteMaker"
        path={PATH}
        tag={`Live · ${PRICE.mysitemaker} once · no monthly fee`}
        h={["Your business website,", "seen before you pay."]}
        lead="MySiteMaker, built by Subhan Balbale, makes a website for your trade from your Google Maps listing or a few rough notes. You see the finished site first, pay once by UPI only if you like it, and it goes live within 24 hours."
        ctas={[{ label: "Build my site on mysitemaker.in →", href: LINKS.mysitemaker }, { label: "How it works", href: "#how", ghost: true }]}
      />

      <Sec id="how" eyebrow="How it works" h={["Three steps,", "about ten minutes."]}>
        <div className="split">
          <Steps items={[
            ["Pick your trade and layout", "Twenty Indian trades, ten layouts and five colour themes. Switch layouts any time without retyping a word."],
            ["Fill it from Maps or notes", "Paste your Google Maps link, or type rough notes, even in Hinglish, and MySiteMaker writes the first draft."],
            ["Preview on your phone", "See the real site before you spend anything. Tap any photo to swap in your own."],
            ["Pay once, go live", "Pay by UPI when it looks right. It goes live within 24 hours."],
          ]} />
          <div className="phone reveal">
            <Image src="/showcase/mysitemaker-home.webp" alt="The MySiteMaker home page on a phone" width={780} height={1688} sizes="300px" />
          </div>
        </div>
      </Sec>

      <Sec ground eyebrow={`What ${PRICE.mysitemaker} gets you`} h={["Everything a local shop", "needs online."]}
        lead={`${offer ? `Offer price, regular ${PRICE.mysitemakerRegular}. ` : ""}Hosting is included and renewal is ₹0.`}>
        <Ticks items={[
          "Hosting included, renewal ₹0",
          "Free yourname.mysitemaker.in address",
          "Free setup on your own domain",
          "WhatsApp enquiry button",
          "Call, directions and Google Maps buttons",
          "Business details for Google on every site",
          "Search title and description written for you",
          "3 free layout redesigns",
        ]} />
        <p className="tnote" style={{ marginTop: 24 }}>You buy your own domain name if you want one, usually ₹800 to ₹1,500 a year, and MySiteMaker connects it free. Extra assisted redesigns after the first three cost ₹1,000 each. Full refund at any point before your website is built.</p>
      </Sec>

      <Sec eyebrow="Made for" h={["Twenty trades,", "each with its own sections."]}
        lead={<>A clinic shows timings and doctors, a restaurant shows its menu. If your trade is missing, or you need an online store or bookings, Subhan <Link href="/website-developer-navi-mumbai" style={{ color: "var(--acc)", fontWeight: 700 }}>builds it as a custom project</Link>.</>}>
        <Chips items={TRADES} />
      </Sec>

      <Sec ground eyebrow="Compare" h={["Pay once,", "not every month."]}
        lead="A small shop's website should not become another monthly bill.">
        <Table
          head={["", "What you pay"]}
          rows={[
            ["MySiteMaker", `${PRICE.mysitemaker} once, ₹0 renewal`],
            ["Typical agency build", "₹25,000 to ₹60,000"],
            ["Typical monthly builder", "₹1,200 to ₹2,000 a month"],
          ]}
          note="Agency and builder figures are typical ranges and vary by provider."
        />
      </Sec>

      <Faq title={copy.faqTitle} items={copy.faqs} />

      <section className="sec"><div className="wrap">
        <div className="band reveal">
          <p>Ready to see your site? It takes about ten minutes and costs nothing until you like it.</p>
          <a className="pill acc" href={LINKS.mysitemaker}>Open mysitemaker.in →</a>
        </div>
      </div></section>
    </main>
  );
}

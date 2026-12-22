import Link from "next/link";
import { Cards, Chips, Faq, JsonLd, PageHero, Sec, Start, Steps, Table, Work } from "@/components/Blocks";
import { FOUNDER_ID, SITE_URL } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { getSite } from "@/lib/settings";

const PATH = "/website-developer-navi-mumbai";

export const generateMetadata = () => pageMetadata("websites");

const AREAS = ["Ulwe", "Vashi", "Nerul", "Seawoods", "Kharghar", "CBD Belapur", "Panvel", "Airoli"];

export default async function Page() {
  const copy = await pageCopy("websites");
  const { price: PRICE } = await getSite();
  return (
    <main>
      <JsonLd data={{
        "@type": "Service",
        "@id": `${SITE_URL}${PATH}#service`,
        name: "Website and online store development in Navi Mumbai",
        serviceType: "Website, online store and web application development",
        provider: { "@id": FOUNDER_ID },
        brand: { "@id": `${SITE_URL}/#organization` },
        areaServed: [{ "@type": "City", name: "Navi Mumbai" }, ...AREAS.map((name) => ({ "@type": "Place", name }))],
        offers: [
          { "@type": "Offer", name: "MySiteMaker ready website", price: String(PRICE.mysitemakerNum), priceCurrency: "INR", url: "https://mysitemaker.in" },
          { "@type": "Offer", name: "Custom website, online store or web app", description: "Written quote after a short call" },
        ],
      }} />

      <PageHero
        crumb="Website developer in Navi Mumbai"
        path={PATH}
        tag="Ulwe · Navi Mumbai · all of India online"
        h={["Websites and online stores", "from a developer you can reach directly."]}
        lead="Subhan Balbale designs and codes business websites, online stores and web apps in Next.js, sets them up to show on Google, and stays your one point of contact from the first message to the last fix."
        ctas={[{ label: "Start a project →", href: "#start" }, { label: "Freelancer or agency?", href: "#compare", ghost: true }]}
      />

      <Sec eyebrow="What you can hire him for" h={["What can Subhan", "build for you?"]}
        lead={<>Any kind of website your business needs, written by hand for it. If a standard site for a shop or clinic is enough, <Link href="/sitemaker">MySiteMaker</Link> does it for {PRICE.mysitemaker} once and saves you the custom build.</>}>
        <Cards items={[
          { tag: "Sell online", t: "Online stores", d: "Product pages, cart and online payments, order tracking and stock you manage yourself. Built for how Indian customers buy on a phone." },
          { tag: "Get enquiries", t: "Business websites", d: "Your own design, menus or service lists you edit without a developer, WhatsApp and call buttons, and local business details for Google from day one. The Shahi Durbar site is one." },
          { tag: "Run the business", t: "Web apps and dashboards", d: "Logins, booking systems, admin panels, order and lead tracking, exports to Google Sheets. MySiteMaker and Star Scanner are built with exactly these parts." },
          { tag: "Save time", t: "AI and WhatsApp automation", d: "AI features grounded in your own data, auto-replies and follow-ups. Delight Hub, built for Delight Services, runs a WhatsApp inbox with auto-reply rules." },
        ]} />
      </Sec>

      <Work />

      <Sec id="compare" ground eyebrow="Compare" h={["Freelancer, agency", "or template seller?"]}
        lead="Hire Subhan when you want to talk to the person writing the code and own everything at the end. An agency suits a project that needs a big team. A template seller is cheapest, but rarely covers search setup or changes after launch.">
        <Table
          head={["", "Subhan, directly", "Typical agency", "Typical template seller"]}
          rows={[
            ["Who writes the code", "Subhan, the person you briefed", "A developer you may never speak to", "Nobody, a theme is filled in"],
            ["Who you talk to", "Subhan on WhatsApp and calls", "An account manager", "Often a support ticket"],
            ["Who owns code and domain", "You, handed over at launch", "Depends on the contract", "Often locked to their platform"],
            ["Google and AI search setup", "Part of every build", "Usually a separate package", "Rarely included"],
            ["Price", `${PRICE.mysitemaker} ready site, or a written quote`, "Often ₹25,000 to ₹60,000", "Often ₹1,200 to ₹2,000 a month"],
          ]}
          note="Agency and template prices are typical ranges in India and vary by provider. They are not quotes from any named company."
        />
      </Sec>

      <Sec eyebrow="How it works" h={["What happens after", "you message Subhan?"]}
        lead="He asks a few questions about your business, sends a written quote, builds on a private preview link you open on your phone, and launches only when you approve.">
        <Steps items={[
          ["Brief on WhatsApp", "What you sell, who buys it, and what the site must do."],
          ["Written quote", "Pages, features, price and what support costs later."],
          ["Preview link", "Check every page on your own phone and ask for changes."],
          ["Launch and search setup", "Domain, Google details, Search Console and your Google profile linked."],
        ]} />
      </Sec>

      <Sec ground eyebrow="Where" h={["Which areas does", "Subhan work with?"]}
        lead="Subhan is based in Ulwe and works with businesses across Navi Mumbai, and with clients anywhere in India online. Briefs, previews and approvals happen over WhatsApp, calls and shared links.">
        <Chips items={AREAS} />
      </Sec>

      <Faq title={copy.faqTitle} items={copy.faqs} />

      <Start title={["Tell Subhan", "about your website."]} />
    </main>
  );
}

import Link from "next/link";
import { AuditCta, Faq, JsonLd, PageHero, Sec, Table, Ticks } from "@/components/Blocks";
import { FOUNDER_ID, SITE_URL, STARSCANNER_URL } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { getSite } from "@/lib/settings";

const PATH = "/starscanner";

export const generateMetadata = () => pageMetadata("starscanner");

export default async function Page() {
  const copy = await pageCopy("starscanner");
  const { ssLive } = await getSite();
  return (
    <main>
      <JsonLd data={{
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#starscanner`,
        name: "Star Scanner",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${STARSCANNER_URL}/`,
        description: "Free Google Business Profile and website audit. One score out of 100 covering reviews and search positions against nearby competitors, rating, profile completeness and a 12-check website scan. Home of Subhan's Smart Review System.",
        creator: { "@id": FOUNDER_ID },
        publisher: { "@id": `${SITE_URL}/#organization` },
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR", description: "Free audit, 5 per visitor per day" },
      }} />

      <PageHero
        crumb="Star Scanner"
        path={PATH}
        tag={ssLive ? "Live · free" : "Launching soon · free"}
        h={["A free score", "for your Google listing."]}
        lead="Paste your Google Maps link and Star Scanner gives your business one score out of 100. It compares your reviews and search positions with the shops near you, checks your rating and profile, and runs 12 checks on your website."
      >
        <div style={{ maxWidth: 640, margin: "34px auto 0", textAlign: "left" }} id="notify">
          <AuditCta live={ssLive} />
        </div>
      </PageHero>

      <Sec id="score" eyebrow="The score" h={["How is the score", "worked out?"]}
        lead="Five parts add up to 100. The weights are public, and no total is shown unless at least half of the points could be measured.">
        <Table
          head={["Part", "Points", "What is measured"]}
          rows={[
            ["Reviews", "25", "Your review count against the average of the top 3 competitors near you"],
            ["Search positions", "25", "Where you appear on up to 4 local searches. Top 3 earns full marks, 4 to 10 half, 11 to 20 a quarter"],
            ["Website", "20", "12 checks on your site plus Google's phone speed test"],
            ["Rating", "15", "Zero at 3.5 stars or below, full marks at 4.8 stars or above"],
            ["Profile", "15", "Website link, phone, hours, open status and photos, 3 points each"],
          ]}
        />
        <div className="plans reveal" style={{ marginTop: 26 }}>
          {[["80+", "Strong listing"], ["60 to 79", "Room to grow"], ["40 to 59", "Falling behind"], ["Below 40", "Hard to find"]].map(([n, t]) => (
            <div className="plan" key={n}><span className="pp">{n}</span><span className="pn">{t}</span></div>
          ))}
        </div>
      </Sec>

      <Sec ground eyebrow="Website check" h={["Twelve checks", "on your website."]}
        lead="Each one decides whether Google and your customers can use the site. Google's phone speed test runs on top.">
        <Ticks items={[
          "Secure connection (https)", "Page title, the blue link in Google", "Search description", "Works on a phone",
          "Main heading", "Business details for Google", "Tap to call", "One address per page",
          "Looks right when shared on WhatsApp", "Image descriptions", "Server response time", "Page size",
        ]} />
      </Sec>

      <Sec eyebrow="Why trust it" h={["It would rather refuse", "than guess."]}
        lead="A typed name must match the business Google returns, a website address is never searched as a shop name, and a score only appears when enough of it was measured. Every weight is published, so you can check the maths yourself." />

      <Sec ground eyebrow="After the score" h={["What should you do", "with a low score?"]}
        lead="Fix the cheapest gaps first. Missing hours, phone or photos take minutes. A review gap is closed by asking every customer at the right moment. Website and ranking gaps are what Subhan's local SEO work covers.">
        <div className="ctas reveal" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          <Link className="pill acc" href="/reviews">The Smart Review System →</Link>
          <Link className="pill white" href="/seo-retainers">Local SEO with Super-SPA</Link>
        </div>
      </Sec>

      <Faq title={copy.faqTitle} items={copy.faqs} />
    </main>
  );
}

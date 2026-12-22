import Link from "next/link";
import { Cards, Faq, JsonLd, PageHero, Sec, Start, Steps, Table } from "@/components/Blocks";
import { FOUNDER_ID, SITE_URL } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";

const PATH = "/seo-retainers";

export const generateMetadata = () => pageMetadata("seo");

export default async function Page() {
  const copy = await pageCopy("seo");
  return (
    <main>
      <JsonLd data={{
        "@graph": [
          {
            "@type": "Service",
            "@id": `${SITE_URL}${PATH}#service`,
            name: "Monthly local SEO, AEO and GEO",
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
            description: "Subhan Balbale's SEO engine. Scores a website on technical health, content depth against live competitors, local and Google Business Profile signals, AI search citability and conversion tracking.",
            creator: { "@id": FOUNDER_ID },
          },
        ],
      }} />

      <PageHero
        crumb="Local SEO in Navi Mumbai"
        path={PATH}
        tag="Google · Google Maps · AI answers · no paid ads"
        h={["Get found on Google,", "measured every month."]}
        lead="Subhan Balbale works on your Google Business Profile, your website and the way AI assistants describe you. He measures it with Super-SPA, the SEO engine he built, and shows you the before and after every 30 days."
        ctas={[{ label: "Ask for an SEO quote →", href: "#start" }, { label: "What is Super-SPA?", href: "#super-spa", ghost: true }]}
      />

      <Sec eyebrow="What you get" h={["What does a monthly", "SEO plan include?"]}
        lead="A measured starting point on day one, the fixes done, and a report every month that shows what changed.">
        <Cards three items={[
          { t: "Google Business Profile", d: "Categories and services matched to your website, photos, posts, hours and a plan for reviews from real customers." },
          { t: "Website fixes", d: "Titles, headings, speed, schema markup and pages for the services you actually sell." },
          { t: "AI search", d: "Clear facts and short direct answers, so ChatGPT, Gemini and Perplexity describe your business correctly." },
          { t: "Competitor gaps", d: "What the businesses ranking above you cover that you do not, read from their live pages." },
          { t: "Citations and links", d: "The same name, phone and area across directories, and links earned by outreach. Never bought." },
          { t: "Honest tracking", d: "Search Console, Analytics, and call and WhatsApp click tracking, so results are measured." },
        ]} />
      </Sec>

      <Sec id="super-spa" ground eyebrow="Built by Subhan" h={["What is", "Super-SPA?"]}
        lead="Super-SPA, short for Subhan's Performance Analysis, is the SEO engine Subhan built for this work. It scores your site on five pillars against the competitors ranking for your search, and the weights change by business type.">
        <Cards three items={[
          { t: "Technical", d: "Indexing, titles, canonical tags, AI crawler access and Google's own speed test." },
          { t: "Content depth", d: "How much your pages cover against the live competitors for your exact search." },
          { t: "Local", d: "Business details for Google, area served, hours, and the same name, address and phone everywhere." },
          { t: "AI citability", d: "Question headings, short answers and clearly named facts that AI assistants can quote." },
          { t: "Conversion", d: "Tracking, how fast a visitor reaches a call or WhatsApp button, and trust signals." },
        ]} />
        <div style={{ marginTop: 40 }}>
          <Table
            head={["", "Super-SPA with Subhan", "Large paid SEO suites"]}
            rows={[
              ["Tool cost inside your fee", "None, built in-house", "Often ₹12,000 to ₹40,000 a month per agency"],
              ["Your real Google data", "Search Console and Analytics, read directly", "Estimates from their own crawlers"],
              ["Local and Google profile checks", "Built in, tuned for Indian local businesses", "Often a separate product"],
              ["Backlink database", "Not included; uses Search Console's links report", "Large private link index"],
            ]}
            note="Tool prices are typical ranges and vary by vendor. Super-SPA does not replace a full backlink index; when a project needs one, Subhan says so."
          />
        </div>
      </Sec>

      <Sec eyebrow="Every month" h={["What happens in", "each month?"]}
        lead="The same rhythm every month, ending in two short lists: what Subhan does next and what you do next.">
        <Steps items={[
          ["Day 0: baseline", "A full Super-SPA audit against your competitors, saved as the month's starting point."],
          ["Day 14: check", "Fixes confirmed live, and the profile and site checked for anything that slipped."],
          ["Day 30: before and after", "A report and PDF with what changed, what moved and next month's plan."],
          ["Where you stand today", "Run the free Star Scanner audit once it launches to see your listing's score."],
        ]} />
        <p className="tnote" style={{ marginTop: 20 }}>See <Link href="/starscanner" style={{ color: "var(--acc)", fontWeight: 700 }}>how Star Scanner scores a listing</Link>.</p>
      </Sec>

      <Faq title={copy.faqTitle} items={copy.faqs} />

      <Start title={["Tell Subhan", "the searches you want."]} />
    </main>
  );
}

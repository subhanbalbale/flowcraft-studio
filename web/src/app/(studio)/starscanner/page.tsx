import Image from "next/image";
import { CREDIT, Crumbs, Facts, Faq, Go, JsonLd, Rise, Start, Tile, Top } from "@/components/studio/parts";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, reportLink, SITE_URL, STARSCANNER_URL } from "@/lib/site";

const PATH = "/starscanner";
export const generateMetadata = () => pageMetadata("starscanner");

/// The weights Star Scanner publishes at /grader/how-we-score.
const POINTS: [string, number, string][] = [
  ["Your reviews", 25, "Your count next to the top three near you."],
  ["Where you show", 25, "Four searches your customers would type."],
  ["Your website", 20, "Does it open well on a phone?"],
  ["Your rating", 15, "Full points at 4.8 stars."],
  ["Your profile", 15, "Phone, hours, photos and website link."],
];

export default async function StarScanner() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("starscanner");
  const report = <Go href={reportLink(ssLive)}>Get my free report</Go>;
  return (
    <>
      <JsonLd data={{
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#starscanner`,
        name: "Star Scanner",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        url: `${STARSCANNER_URL}/`,
        description: "A free report on a Google Business Profile and website. One score out of 100 for reviews and search positions against nearby competitors, rating, profile and website. Home of Subhan's Smart Review System.",
        creator: { "@id": FOUNDER_ID },
        publisher: { "@id": `${SITE_URL}/#organization` },
      }} />
      <Crumbs name="Star Scanner" path={PATH} />
      <Top h="Star Scanner checks your Google listing" p="Type your business name. You get a free score out of 100, and what to fix first.">{report}</Top>
      <section className="tiles">
        <Tile top size="na" kind="shop" tone="deep" pic={<Phone62 />} h="One score" p="It does not guess. If less than half of the points can be measured, the report shows no score." />
        <Tile top size="wd" kind="shop" tone="lime" pic={<Image className="fit" src="/home/example-google-report.webp" alt="Example report with sample numbers: 186 reviews next to a top three average of 540" width={560} height={915} sizes="(max-width:820px) 80vw, 30vw" />} h="Who is ahead of you" p="The report names the top three near you, with their reviews and rating. The worst problem is at the top." />
      </section>

      <section className="g4">
        <h2 className="t2 half">Where the 100 points come from</h2>
        <ul className="rows half">{POINTS.map(([n, p, t]) => <li key={n}><h3 className="t4">{n}, {p} points</h3><p>{t}</p></li>)}</ul>
      </section>

      <section>
        <div className="g4 head"><Rise>And then, better reviews</Rise></div>
        <Facts items={[
          ["Scan", "The customer scans the QR on your counter."],
          ["Tap", "They tap a star and pick what they had."],
          ["Edit", "A short review is ready. They can change every word."],
          ["Post", "They post it from their own Google account."],
        ]} />
        <div className="ft2"><p>{CREDIT}</p><Go href="/reviews">See SSRS</Go></div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

const Phone62 = () => <Image className="fit" src="/home/star-scanner-example-scan.webp" alt="Example Star Scanner report with a score of 62 out of 100" width={460} height={741} sizes="(max-width:820px) 80vw, 26vw" loading="eager" />;

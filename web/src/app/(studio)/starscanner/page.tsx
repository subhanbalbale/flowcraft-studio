import Image from "next/image";
import Faq from "@/components/studio/Faq";
import { JsonLd, More } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, reportLink, SITE_URL, STARSCANNER_URL } from "@/lib/site";

const PATH = "/starscanner";

export const generateMetadata = () => pageMetadata("starscanner");

/// The weights Star Scanner publishes at /grader/how-we-score.
const POINTS: [string, number, string, string][] = [
  ["Your reviews", 25, "#FFBF35", "Your count next to the top three near you."],
  ["Where you show", 25, "#FF8A6B", "Four searches your customers would type."],
  ["Your website", 20, "#6BBDFF", "Does it open well on a phone?"],
  ["Your rating", 15, "#3CC587", "Full points at 4.8 stars."],
  ["Your profile", 15, "#B3A3FF", "Phone, hours, photos and website link."],
];

/// A short handover: what it is, a real screen, how the score works, one button.
export default async function StarScanner() {
  const { site: { price, ssLive }, faqTitle, faqs } = await pageCopy("starscanner");
  const report = <a className={s.btn} href={reportLink(ssLive)}>Get my free report</a>;
  return (
    <main className={s.wrap}>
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
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR", description: "Free report, 5 per visitor per day" },
      }} />
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Star Scanner", item: `${SITE_URL}${PATH}` },
        ],
      }} />

      <section className={`${s.lead} ${s.ssLead}`}>
        <div>
          <h1>Star Scanner: a free report on your Google listing</h1>
          <p className={s.sub}>Type your business name. You get a score out of 100, and what to fix first.</p>
          <div className={s.leadBtns}>{report}</div>
        </div>
        <div className={s.ssPic}>
          <Image className={s.ssStar} src="/art/menu-reviews.svg" alt="" width={132} height={132} loading="eager" />
          <Image className={s.ssScan} src="/home/star-scanner-example-scan.webp" alt="An example Star Scanner report with a score of 62 out of 100" width={460} height={741} sizes="(min-width: 1024px) 340px, 246px" loading="eager" />
        </div>
      </section>

      <section>
        <h2 className={s.h2}>Where the 100 points come from</h2>
        <div className={s.ssBar} aria-hidden="true">{POINTS.map(([n, p, c]) => <i key={n} style={{ flex: p, background: c }}>{p}</i>)}</div>
        <ul className={s.ssPts}>{POINTS.map(([n, p, c, t]) => <li key={n}><i style={{ background: c }} /><h3>{n}, {p} points</h3><p>{t}</p></li>)}</ul>
        <p className={s.ssNo}><b>It does not guess.</b> If less than half of the points can be measured, the report shows no score.</p>
      </section>

      <section className={s.ssSee}>
        <div><h2 className={s.h2s}>See who is ahead of you</h2><p>The report names the top three near you, with their reviews and rating. Then it lists what to fix on your listing and website, with the worst problem at the top.</p></div>
        <div className={s.ssWin}><Image src="/home/example-google-report.webp" alt="Example Star Scanner report with sample numbers: 186 reviews next to a top three average of 540" width={560} height={915} sizes="(min-width: 1024px) 560px, 100vw" /></div>
      </section>

      <section className={s.ssPaid}>
        <div><h2 className={s.h2s}>Want more customers to leave a review?</h2><p>That is the paid part of Star Scanner: a review page for your counter, at {price.reviewsMonthly} a month for each outlet.</p></div>
        <More href="/reviews">See how it works</More>
      </section>

      <Faq title={faqTitle} faqs={faqs} />

      <section>
        <div className={`${s.ssEnd} ${s.pink}`}><div><h2 className={s.h2s}>Check your listing now</h2><p>It takes under a minute.</p></div>{report}</div>
        <p className={s.credit}>Star Scanner · Subhan&apos;s Smart Review System (SSRS) · Engineered by Subhan Balbale · FlowCraft Studio</p>
      </section>
    </main>
  );
}

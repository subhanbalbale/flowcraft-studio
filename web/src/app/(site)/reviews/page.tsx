import Image from "next/image";
import Link from "next/link";
import { Cards, Faq, JsonLd, PageHero, Sec, Steps } from "@/components/Blocks";
import { SITE_URL, whatsapp } from "@/lib/site";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { getSite } from "@/lib/settings";

const PATH = "/reviews";
const WA = whatsapp("Hi Subhan, I want more Google reviews with the Smart Review System. My Google Maps link: ");

export const generateMetadata = () => pageMetadata("reviews");


export default async function Page() {
  const copy = await pageCopy("reviews");
  const { price: PRICE, ssLive } = await getSite();
  const PLANS: [string, string, number, string?][] = [
    ["1 month", PRICE.reviewsMonthly, PRICE.reviewsNums.m1],
    ["3 months", PRICE.reviews3, PRICE.reviewsNums.m3],
    ["6 months", PRICE.reviews6, PRICE.reviewsNums.m6, "Most popular"],
    ["12 months", PRICE.reviewsYear, PRICE.reviewsNums.m12, "Biggest saving"],
  ];
  return (
    <main>
      <JsonLd data={{
        "@type": "Service",
        "@id": `${SITE_URL}/#ssrs`,
        name: "Subhan's Smart Review System (SSRS)",
        serviceType: "Google review collection for local businesses",
        description: "A QR review page for each outlet. Customers tap a star and get a ready review written for that business, which they edit and post from their own Google account. By default every customer, at every rating, gets the same public Google review link.",
        provider: { "@id": `${SITE_URL}/#organization` },
        isRelatedTo: { "@id": `${SITE_URL}/#starscanner` },
        areaServed: { "@type": "Country", name: "India" },
        offers: PLANS.map(([name, , n]) => ({ "@type": "Offer", name, price: String(n), priceCurrency: "INR" })),
      }} />

      <PageHero
        crumb="Smart Review System"
        path={PATH}
        tag={`Part of Star Scanner · ${ssLive ? "live" : "launching soon"}`}
        h={["More Google reviews", "from the customers you already have."]}
        lead="Subhan's Smart Review System puts a QR stand on your counter. A customer taps a star and a ready review about your shop is waiting, written from your own menu or services. They edit it and post it from their own Google account."
        ctas={[{ label: "WhatsApp Subhan to start →", href: WA }, { label: "How it works", href: "#how", ghost: true }]}
      />

      <Sec id="how" eyebrow="How it works" h={["Four taps", "at the counter."]}
        lead="Most happy customers mean to leave a review and stop at the empty text box. This asks at the right moment and gives them words about your actual business to start from.">
        <div className="split">
          <Steps items={[
            ["Scan at the counter", "A QR plaque by the billing counter opens your own review page."],
            ["Tap a star", "Quick mode in one tap, or Personalised mode to name up to 3 dishes or services and the occasion."],
            ["Edit the draft", "A finished review about your business appears. \"New wording\" gives a different one."],
            ["Post on Google", "They copy it and post from their own Google account. Nothing is posted for them."],
          ]} />
          <figure className="phone reveal" style={{ maxWidth: 280 }}>
            <Image src="/showcase/derby-review.webp" alt="The guest review page built for B&B Hotel Derby" width={390} height={844} sizes="280px" />
          </figure>
        </div>
      </Sec>

      <Sec ground eyebrow="What makes it work" h={["Built for your shop,", "not copied from a template."]}>
        <Cards items={[
          { t: "Drafts written for you", d: "The pool is written once from your menu, services and the occasions people visit for, then combined into more than 1,000 sentence patterns, so drafts vary from one customer to the next." },
          { t: "Works inside Instagram", d: "In-app browsers on Android are often not signed in to Google. The page hands the customer over to Chrome, where they already are, so posting takes fewer steps." },
          { t: "Unhappy customers reach you", d: "One to three stars gets no ready review. It gets a private feedback form and a direct WhatsApp line to the owner, so the problem can be fixed while they are still there." },
          { t: "The Google link stays on", d: "By default every customer at every rating gets the same public Google review link. Hiding it from unhappy customers is review gating, which Google's policy forbids, and Subhan advises never doing it." },
        ]} />
      </Sec>

      <Sec id="price" eyebrow="Price" h={[`${PRICE.reviewsMonthly} a month`, "per outlet."]}
        lead="Paid in advance by UPI to Subhan directly. Longer plans cost less. No card on file and no auto-charge.">
        <div className="plans reveal">
          {PLANS.map(([t, p, , best]) => (
            <div className={`plan${best === "Most popular" ? " best" : ""}`} key={t}>
              <span className="pt">{t}</span><span className="pp">{p}</span>{best && <span className="pn">{best}</span>}
            </div>
          ))}
        </div>
        <ul className="notes reveal">
          <li>Prices are per outlet. Two or more outlets get a quote on WhatsApp.</li>
          <li>No GST is added (not GST registered). No refunds once a plan is paid.</li>
          <li>The QR plaque prints at any local press for about ₹40. <Link href="/nfc" style={{ color: "var(--acc)", fontWeight: 700 }}>NFC stands</Link> are on a custom quote.</li>
          <li>3, 6 and 12-month plans can ask for a fresh pool of review drafts.</li>
        </ul>
      </Sec>

      <Sec ground eyebrow="For the owner" h={["What does", "the owner see?"]}
        lead="A dashboard with your review page link, a printable QR poster, your pool of drafts, a private inbox of feedback from unhappy customers, your plan status and, once connected, Google profile numbers such as views, calls and direction requests." />

      <Faq title={copy.faqTitle} items={copy.faqs} />

      <section className="sec"><div className="wrap">
        <div className="band reveal">
          <p>Send your Google Maps link and Subhan sets up your review page.</p>
          <a className="pill acc" href={WA}>WhatsApp Subhan →</a>
        </div>
      </div></section>
    </main>
  );
}

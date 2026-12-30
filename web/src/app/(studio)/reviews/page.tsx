import { Tabs, TryReview } from "@/components/studio/live";
import { CREDIT, Crumbs, Facts, Faq, Go, JsonLd, Rise, Start, Top, Want } from "@/components/studio/parts";
import { REVIEWS } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, reportLink, SITE_URL } from "@/lib/site";
import { NEW_SETS, WHY_SSRS } from "@/lib/ssrs";

const PATH = "/reviews";
export const generateMetadata = () => pageMetadata("reviews");

export default async function Reviews() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("reviews");
  return (
    <>
      <JsonLd data={{
        "@type": "Service",
        "@id": `${SITE_URL}/#ssrs`,
        url: `${SITE_URL}${PATH}`,
        name: "Subhan's Smart Review System (SSRS)",
        alternateName: "SSRS",
        serviceType: "Google review collection for local businesses",
        description: "Created by Subhan Balbale. A QR review page for each outlet. Customers tap a star and get a short review to edit and post from their own Google account. By default every customer, at every rating, gets the same public Google review link.",
        creator: { "@id": FOUNDER_ID },
        provider: { "@id": `${SITE_URL}/#organization` },
        isRelatedTo: { "@id": `${SITE_URL}/#starscanner` },
        areaServed: { "@type": "Country", name: "India" },
      }} />
      <Crumbs name="Google reviews" path={PATH} />
      <Top h="Google reviews with real words in them" p="SSRS is Subhan's Smart Review System, created by Subhan Balbale. Your customer scans a QR, gets a short review about what they really had, changes any word and posts it."><Want need={REVIEWS}>I want this</Want></Top>

      <section className="ss">
        <div className="duo first">
          <TryReview />
          <div className="new rose" data-in><h2 className="t1">SEO reviews, new every 30 days</h2><div className="card"><Tabs auto label="See the reviews on" tabs={NEW_SETS} /><small>Example reviews for an example cafe.</small></div></div>
        </div>
        <Facts items={WHY_SSRS} />
      </section>

      <section className="g4 big2">
        <h2 className="t2 half">An unhappy customer can tell you first</h2>
        <div className="half"><p className="t4">One, two or three stars opens a private message to you. You can put it right while they are still in the shop.</p><p className="after">The Google link stays on that screen too. Every customer gets it, at any star.</p></div>
      </section>

      <section>
        <div className="g4 head"><Rise>What you get</Rise></div>
        <Facts items={[
          ["Your own review page", "With your business name, and a link you can also send on WhatsApp."],
          ["A QR to print", "A stand and an A4 poster, ready for a printer near you."],
          ["Your menu in the reviews", "They are written around your own dishes or services."],
          ["Private messages", "Sign in to read what customers told you, then reply on WhatsApp."],
        ]} />
      </section>

      <section>
        <div className="g4 head"><Rise>How to start</Rise></div>
        <Facts n items={[
          ["Send your link", "Your Google Maps link is enough to begin."],
          ["We set it up", "Your page is made with your name and your menu or services."],
          ["Put up the QR", "Print it, keep it on the counter, and ask every customer."],
        ]} />
        <div className="ft2"><p>{CREDIT}</p><Go href={reportLink(ssLive)}>Check your listing free</Go></div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} need={REVIEWS} />
    </>
  );
}

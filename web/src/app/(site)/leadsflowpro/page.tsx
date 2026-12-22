import { Cards, JsonLd, PageHero, Sec } from "@/components/Blocks";
import { FOUNDER_ID, SITE_URL, whatsapp } from "@/lib/site";
import { pageMetadata } from "@/lib/pages";
import { getSite } from "@/lib/settings";

const PATH = "/leadsflowpro";

export const generateMetadata = () => pageMetadata("leadsflowpro");

export default async function Page() {
  const { lfpLive } = await getSite();
  const WA = whatsapp(lfpLive ? "Hi Subhan, I want access to LeadsFlowPro. My team size and cities: " : "Hi Subhan, please tell me when LeadsFlowPro is back. My team size and cities: ");
  return (
    <main>
      <JsonLd data={{
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#leadsflowpro`,
        name: "LeadsFlowPro",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Google Maps lead finder and small CRM for Indian outbound sales teams. Flags businesses with no website of their own, gives rule-based reasons to call, WhatsApp pitch templates, follow-up dates and CSV or Google Sheets export.",
        creator: { "@id": FOUNDER_ID },
        publisher: { "@id": `${SITE_URL}/#organization` },
      }} />

      <PageHero
        crumb="LeadsFlowPro"
        path={PATH}
        tag={lfpLive ? "Invite only" : "Under maintenance"}
        h={["Find the businesses", "that still need a website."]}
        lead={`LeadsFlowPro, built by Subhan Balbale, searches Google Maps for a trade in any Indian area and flags the businesses with no website of their own, each with a plain reason to call. ${lfpLive ? "Accounts are by invitation; ask for one with your team size." : "It is under maintenance right now."}`}
        ctas={[{ label: lfpLive ? "Ask for access →" : "Tell me when it is back →", href: WA }]}
      />

      <Sec eyebrow="What it does" h={["Made for sales teams", "that sell to local shops."]}
        lead="It searches about 280 business types by area, city, state or all of India, and keeps calls, statuses and follow-up dates in one list.">
        <Cards three items={[
          { t: "Spots who has no real website", d: "Every result is sorted into own site, builder site, platform, social page or none. A Zomato, Swiggy or Instagram link counts as no site of their own." },
          { t: "A reason to call, never invented", d: "Reasons come from fixed rules on rating, reviews and website, so it cannot make up a fact about a business." },
          { t: "WhatsApp pitch templates", d: "Ready messages filled in with each lead's own name and details." },
          { t: "Follow-ups that do not slip", d: "Call-back dates, a \"call today\" count, and bulk moves to tomorrow, 3 days or a week." },
          { t: "Filters with counts", d: "Filter by trade, website, rating, reviews, status and area, with a count on every option." },
          { t: "Export any time", d: "Download CSV or copy rows into Google Sheets. Exports never count against your daily allowance." },
        ]} />
      </Sec>
    </main>
  );
}

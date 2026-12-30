import { Tabs } from "@/components/studio/live";
import { Crumbs, Facts, JsonLd, Rise, Start, Top, Want } from "@/components/studio/parts";
import { LEADSFLOW } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, SITE_URL } from "@/lib/site";

const PATH = "/leadsflowpro";
export const generateMetadata = () => pageMetadata("leadsflowpro");

/// Made-up shops, labelled as an example. The last value says if the shop still needs a website.
const SHOPS: [string, string, string, boolean][] = [
  ["Golden Crust Bakery", "4.6 stars, 212 reviews", "No website", true],
  ["Mirror Salon", "4.4 stars, 88 reviews", "Only Instagram", true],
  ["Asha Dental Clinic", "4.8 stars, 340 reviews", "Has a website", false],
  ["Spice Route Kitchen", "4.2 stars, 156 reviews", "Only Zomato", true],
  ["Fit Yard Gym", "4.5 stars, 97 reviews", "Has a website", false],
  ["Neat Stitch Tailors", "4.7 stars, 61 reviews", "No website", true],
];
const List = ({ of }: { of: typeof SHOPS }) => <ul className="rows">{of.map(([n, r, t]) => <li key={n}><h2 className="t4">{n}</h2><p>{t}. {r}</p></li>)}</ul>;

export default async function LeadsFlowPro() {
  const { site: { lfpLive, ssLive } } = await pageCopy("leadsflowpro");
  const need = SHOPS.filter((x) => x[3]);
  return (
    <>
      <JsonLd data={{
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/#leadsflowpro`,
        name: "LeadsFlowPro",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Google Maps lead finder for Indian sales teams. It shows businesses with no website of their own, gives rule-based reasons to call, and keeps follow-up dates in one list.",
        creator: { "@id": FOUNDER_ID },
        publisher: { "@id": `${SITE_URL}/#organization` },
      }} />
      <Crumbs name="LeadsFlowPro" path={PATH} />
      <Top h="Find businesses that have no website yet" p={`LeadsFlowPro is our tool for sales teams. It searches Google Maps and shows which businesses still need a website. ${lfpLive ? "Accounts are by invitation." : "It is under maintenance, so it is not open right now."}`}><Want need={LEADSFLOW}>{lfpLive ? "Ask for access" : "Tell me when it is back"}</Want></Top>
      <section className="rep lilac"><div className="card"><Tabs label="Which businesses to show" tabs={[[`All ${SHOPS.length}`, <List key="a" of={SHOPS} />], [`${need.length} with no website`, <List key="n" of={need} />]]} /><small>Example list with made-up businesses.</small></div></section>
      <section>
        <div className="g4 head"><Rise>What it does</Rise></div>
        <Facts items={[
          ["Search by trade and place", "About 280 kinds of business, by area, city, state or all of India."],
          ["A reason to call", "It comes from the rating, the reviews and the missing website. It never makes up a fact."],
          ["Follow-ups in one list", "Set a day to call back, see who is due today, and save the list to a spreadsheet."],
        ]} />
      </section>
      <Start ssLive={ssLive} need={LEADSFLOW} />
    </>
  );
}

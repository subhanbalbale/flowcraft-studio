import { Crumbs, JsonLd, More, WaIcon } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, SITE_URL, whatsapp } from "@/lib/site";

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
const DOES = [
  ["Search by trade and place", "About 280 kinds of business, by area, city, state or all of India."],
  ["A reason to call each one", "It comes from the rating, the reviews and the missing website. It never makes up a fact."],
  ["Follow-ups in one list", "Set a day to call back, see who is due today, and save the list to a spreadsheet."],
];

export default async function LeadsFlowPro() {
  const { site: { lfpLive } } = await pageCopy("leadsflowpro");
  const wa = whatsapp(lfpLive ? "Hi Subhan, I want access to LeadsFlowPro. My team size and cities: " : "Hi Subhan, please tell me when LeadsFlowPro is back. My team size and cities: ");
  return (
    <main className={s.wrap}>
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

      <section className={`${s.lead} ${s.lfTop}`}>
        <span className={s.status}>{lfpLive ? "Invite only" : "Under maintenance"}</span>
        <h1>Find shops that have no website yet</h1>
        <p className={s.sub}>LeadsFlowPro is our tool for sales teams. It searches Google Maps and shows which businesses still need a website. {lfpLive ? "Accounts are by invitation." : "It is not open right now."}</p>
        <div className={s.leadBtns}><a className={s.btn} href={wa}><WaIcon />{lfpLive ? "Ask for access" : "Tell me when it is back"}</a></div>
      </section>

      <section className={s.lfTry}>
        <div><h2 className={s.h2s}>What it finds</h2><p>A page on Instagram or Zomato does not count as a website.</p></div>
        <fieldset className={s.pick}>
          <legend className={s.sr}>Which shops to show</legend>
          <label><input type="radio" name="shops" defaultChecked />All {SHOPS.length} shops</label>
          <label><input type="radio" name="shops" className={s.lfP2} />{SHOPS.filter((x) => x[3]).length} with no website</label>
        </fieldset>
        <ul className={s.lfList}>{SHOPS.map(([n, r, t, needs]) => <li key={n} className={needs ? undefined : s.lfHas}><h3>{n}</h3><p>{r}</p><span className={needs ? s.lfNo : s.lfYes}>{t}</span></li>)}</ul>
        <p className={s.lfTag}>Example list with made-up shops.</p>
      </section>

      <section className={s.lfDoes}>
        <h2 className={s.h2s}>What else it does</h2>
        <ul>{DOES.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ul>
      </section>

      <p className={s.lfMore}>Need software now? <More href="/custom-software">See the software we make</More></p>
    </main>
  );
}

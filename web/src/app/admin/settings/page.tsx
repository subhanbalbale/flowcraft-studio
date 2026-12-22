import { requireAdmin } from "@/lib/adminSession";
import { getSettings, inr, todayIST } from "@/lib/settings";
import { STORE_READY } from "@/lib/store";
import { saveSettings } from "../actions";

function Num({ name, label, value }: { name: string; label: string; value: number }) {
  return <label className="inp"><span>{label}</span><input name={name} type="number" min={1} step={1} defaultValue={value} required /></label>;
}

export default async function SettingsPage({ searchParams }: PageProps<"/admin/settings">) {
  await requireAdmin();
  if (!STORE_READY) return <p className="admnote">No database is connected yet, so the site shows the default prices.</p>;
  const s = await getSettings();
  const { saved } = await searchParams;
  const ended = s.offerEnds !== "" && todayIST() > s.offerEnds;

  return (
    <form action={saveSettings}>
      <div className="admhead">
        <h1>Prices and status</h1>
        {saved && <p className="admok" role="status">Saved. Every page shows the new values now.</p>}
      </div>

      <section className="admcard">
        <h2>MySiteMaker</h2>
        <div className="admgrid">
          <Num name="msmOffer" label="Offer price (₹)" value={s.msmOffer} />
          <Num name="msmRegular" label="Regular price (₹)" value={s.msmRegular} />
          <label className="inp"><span>Offer ends after (leave empty for no end)</span><input name="offerEnds" type="date" defaultValue={s.offerEnds} /></label>
        </div>
        <p className="admnote">
          The site shows {ended ? <>the regular price, {inr(s.msmRegular)}, because the offer ended on {s.offerEnds}.</> : <>the offer price, {inr(s.msmOffer)}{s.offerEnds && <>, until the end of {s.offerEnds}</>}.</>}
        </p>
      </section>

      <section className="admcard">
        <h2>Smart Review System, per outlet</h2>
        <div className="admgrid four">
          <Num name="m1" label="1 month (₹)" value={s.reviews.m1} />
          <Num name="m3" label="3 months (₹)" value={s.reviews.m3} />
          <Num name="m6" label="6 months (₹)" value={s.reviews.m6} />
          <Num name="m12" label="12 months (₹)" value={s.reviews.m12} />
        </div>
      </section>

      <section className="admcard">
        <h2>Product status</h2>
        <div className="admgrid">
          <label className="inp"><span>Star Scanner</span>
            <select name="starscanner" defaultValue={s.starscanner}><option value="soon">Launching soon</option><option value="live">Live</option></select>
          </label>
          <label className="inp"><span>LeadsFlowPro</span>
            <select name="leadsflowpro" defaultValue={s.leadsflowpro}><option value="fix">Under maintenance</option><option value="live">Invite only</option></select>
          </label>
        </div>
        <p className="admnote">Star Scanner set to Live swaps every &quot;Notify me&quot; form for a link to the free audit.</p>
      </section>

      <button className="pill acc" type="submit">Save and update the site</button>
    </form>
  );
}

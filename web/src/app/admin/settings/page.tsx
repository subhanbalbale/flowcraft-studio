import { requireAdmin } from "@/lib/adminSession";
import { getSettings } from "@/lib/settings";
import { STORE_READY } from "@/lib/store";
import { saveSettings } from "../actions";

export default async function SettingsPage({ searchParams }: PageProps<"/admin/settings">) {
  await requireAdmin();
  if (!STORE_READY) return <p className="admnote">No database is connected yet, so the site shows the default status.</p>;
  const s = await getSettings();
  const { saved } = await searchParams;
  return (
    <form action={saveSettings}>
      <div className="admhead">
        <h1>Product status</h1>
        {saved && <p className="admok" role="status">Saved. Every page shows it now.</p>}
      </div>
      <section className="admcard">
        <div className="admgrid">
          <label className="inp"><span>Star Scanner</span>
            <select name="starscanner" defaultValue={s.starscanner}><option value="soon">Launching soon</option><option value="live">Live</option></select>
          </label>
          <label className="inp"><span>LeadsFlowPro</span>
            <select name="leadsflowpro" defaultValue={s.leadsflowpro}><option value="fix">Under maintenance</option><option value="live">Invite only</option></select>
          </label>
        </div>
        <p className="admnote">Live: the free Google report opens straight away. Launching soon: people ask for it on WhatsApp.</p>
        <p className="admnote">The website shows no prices, so there are none to change here.</p>
      </section>
      <button className="pill acc" type="submit">Save and update the site</button>
    </form>
  );
}

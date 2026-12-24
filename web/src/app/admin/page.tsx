import Link from "next/link";
import { requireAdmin } from "@/lib/adminSession";
import { LEAD_STATUSES, listLeads, STORE_READY, type Lead } from "@/lib/store";
import { removeLead, saveLeadEdit } from "./actions";

const LABEL: Record<Lead["status"], string> = { new: "New", contacted: "Contacted", won: "Won", lost: "Lost" };
const when = (t: number) => new Date(t).toLocaleString("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "short", hour: "numeric", minute: "2-digit" });

/// The privacy page promises to delete a person's details 12 months after we last spoke, unless they become a client.
// ponytail: counts from the day the lead came in, since the last chat is on WhatsApp and unknown here.
const YEAR = 365 * 86_400_000;
const isOld = (l: Lead) => l.status !== "won" && Date.now() - l.createdAt > YEAR;

export default async function Inbox({ searchParams }: PageProps<"/admin">) {
  await requireAdmin();
  if (!STORE_READY) return <p className="admnote">No database is connected yet. Leads still reach Telegram if it is set up.</p>;
  const { status } = await searchParams;
  const all = await listLeads();
  const show = LEAD_STATUSES.includes(status as Lead["status"]) ? all.filter((l) => l.status === status) : all;

  return (
    <>
      <div className="admhead">
        <h1>Leads</h1>
        <nav className="admtabs" aria-label="Filter by status">
          <Link href="/admin" aria-current={!status ? "page" : undefined}>All <b>{all.length}</b></Link>
          {LEAD_STATUSES.map((s) => (
            <Link key={s} href={`/admin?status=${s}`} aria-current={status === s ? "page" : undefined}>{LABEL[s]} <b>{all.filter((l) => l.status === s).length}</b></Link>
          ))}
        </nav>
      </div>
      {show.length === 0 && <p className="admnote">No leads here yet.</p>}
      <div className="admlist">
        {show.map((l) => (
          <form key={l.id} action={saveLeadEdit} className={`admcard lead st-${l.status}`}>
            <input type="hidden" name="id" value={l.id} />
            <div className="lhead">
              <div>
                <h2>{l.name}</h2>
                <p><a href={`https://wa.me/${l.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener">WhatsApp {l.phone}</a> · <a href={`tel:${l.phone}`}>Call</a></p>
              </div>
              <time>{when(l.createdAt)}</time>
            </div>
            <dl>
              <div><dt>Needs</dt><dd>{l.need}</dd></div>
              {l.detail && <div><dt>Details</dt><dd>{l.detail}</dd></div>}
              {l.when && <div><dt>Start</dt><dd>{l.when}</dd></div>}
              <div><dt>Page</dt><dd>{l.page}</dd></div>
            </dl>
            <div className="lfoot">
              {/* The key stops the dropdown jumping back to its old value after a save. */}
              <select key={l.status} name="status" defaultValue={l.status} aria-label="Status">
                {LEAD_STATUSES.map((s) => <option key={s} value={s}>{LABEL[s]}</option>)}
              </select>
              <textarea name="notes" defaultValue={l.notes} placeholder="Notes" rows={1} aria-label="Notes" />
              <button className="pill ink" type="submit">Save</button>
            </div>
            {isOld(l) && <p className="lold">This came in more than 12 months ago. Delete it, unless you have spoken since.</p>}
            <details className="ldel">
              <summary>Delete</summary>
              <p>This removes {l.name} from the inbox for good. The alert in your Telegram stays there, so delete that message too.</p>
              <button type="submit" formAction={removeLead}>Delete for good</button>
            </details>
          </form>
        ))}
      </div>
    </>
  );
}

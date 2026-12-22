import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/adminSession";
import { isPageKey, pageParts } from "@/lib/pages";
import { SITE_URL } from "@/lib/site";
import { STORE_READY } from "@/lib/store";
import { resetPage, savePage } from "../../actions";
import { SeoFields } from "./SeoFields";

export default async function EditPage({ params, searchParams }: PageProps<"/admin/pages/[key]">) {
  await requireAdmin();
  const { key } = await params;
  if (!isPageKey(key)) notFound();
  const { def, defaults, override } = await pageParts(key);
  const { saved } = await searchParams;
  const faqs = override.faqs ?? defaults.faqs;
  const rows = def.faqs ? [...faqs, { q: "", a: "" }, { q: "", a: "" }] : [];

  return (
    <>
      <form action={savePage}>
        <input type="hidden" name="key" value={key} />
        <input type="hidden" name="rows" value={rows.length} />
        <div className="admhead">
          <div><p className="admnote" style={{ margin: 0 }}><Link href="/admin/pages">← Pages</Link></p><h1>{def.label}</h1></div>
          {saved && <p className="admok" role="status">Saved. The page shows it now.</p>}
        </div>
        {!STORE_READY && <p className="ferr">No database is connected, so edits cannot be saved yet.</p>}

        <section className="admcard">
          <h2>Search and sharing</h2>
          <SeoFields title={override.title ?? defaults.title} description={override.description ?? defaults.description} url={`${SITE_URL}${def.path}`} image="/opengraph-image.png" />
        </section>

        {def.faqs && (
          <section className="admcard">
            <h2>Questions</h2>
            <p className="admnote" style={{ marginTop: 0, marginBottom: 16 }}>Shown on the page and sent to Google as FAQ data. Clear both boxes to remove one; fill the empty pair at the end to add one. Lead with a direct answer in the first sentence.</p>
            <div className="faqed">
              {rows.map((f, i) => (
                <div key={i} className="faqrow">
                  <label className="inp"><span>Question {i + 1}</span><input name={`q${i}`} defaultValue={f.q} maxLength={200} /></label>
                  <label className="inp"><span>Answer</span><textarea name={`a${i}`} defaultValue={f.a} maxLength={1500} rows={3} /></label>
                </div>
              ))}
            </div>
          </section>
        )}
        <button className="pill acc" type="submit">Save and update the page</button>
      </form>

      {(override.title || override.description || override.faqs) && (
        <form action={resetPage} className="admcard" style={{ marginTop: 24 }}>
          <input type="hidden" name="key" value={key} />
          <p className="admnote" style={{ marginTop: 0 }}>Go back to the built-in text for this page. Your edits here are removed.</p>
          <button className="pill white" type="submit" style={{ marginTop: 12 }}>Reset to built-in text</button>
        </form>
      )}
    </>
  );
}

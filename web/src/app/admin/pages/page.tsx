import Link from "next/link";
import { requireAdmin } from "@/lib/adminSession";
import { PAGES, pageParts, type PageKey } from "@/lib/pages";

export default async function PagesList() {
  await requireAdmin();
  const keys = Object.keys(PAGES) as PageKey[];
  const rows = await Promise.all(keys.map(async (k) => ({ k, ...(await pageParts(k)) })));
  return (
    <>
      <div className="admhead"><h1>Pages</h1></div>
      <p className="admnote" style={{ marginBottom: 18 }}>The title and description Google shows, and each page&apos;s questions. Pages you have not edited use the built-in text, which follows price changes.</p>
      <div className="admlist">
        {rows.map(({ k, def, defaults, override }) => {
          const edited = [override.title && "title", override.description && "description", override.faqs && "questions"].filter(Boolean);
          return (
            <Link key={k} href={`/admin/pages/${k}`} className="admcard prow">
              <div><b>{def.label}</b><small>{def.path}</small></div>
              <span className="pt">{override.title ?? defaults.title}</span>
              <span className={`badge${edited.length ? " on" : ""}`}>{edited.length ? `Edited: ${edited.join(", ")}` : "Built-in text"}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

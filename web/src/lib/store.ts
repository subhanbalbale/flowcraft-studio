import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { cert, getApps, initializeApp, type App } from "firebase-admin/app";
import { FieldValue, getFirestore } from "firebase-admin/firestore";

/// Everything the site keeps: leads and one settings document.
///
/// Firestore in production, read and written only from the server with the
/// Admin SDK (firestore.rules shuts every browser out). Local mode writes a
/// JSON file instead, so the forms and the admin can be tried with no
/// Firebase project. Like Star Scanner's local mode it needs DEV_LOCAL=1 AND
/// a non-production build, so a hosting setting alone can never switch it on.

export const LOCAL = process.env.DEV_LOCAL === "1" && process.env.NODE_ENV !== "production";

/// Without a project id Firestore cannot be reached. `next build` on a
/// machine with no Firebase settings lands here, and the pages fall back to
/// the defaults in settings.ts instead of failing the build.
export const STORE_READY =
  LOCAL || Boolean(process.env.FIREBASE_CONFIG || process.env.FIREBASE_PROJECT_ID || process.env.GOOGLE_CLOUD_PROJECT);

export const LEAD_STATUSES = ["new", "contacted", "won", "lost"] as const;
export type LeadStatus = (typeof LEAD_STATUSES)[number];

export type Lead = {
  id: string;
  need: string;
  detail?: string;
  /// Leads saved before the form asked each service its own question.
  when?: string;
  name: string;
  phone: string;
  page: string;
  status: LeadStatus;
  notes: string;
  createdAt: number;
};

export type NewLead = Pick<Lead, "need" | "detail" | "name" | "phone" | "page">;

// ---- Firestore ----

let app: App | undefined;

/// Three separate variables, as in Star Scanner, for running outside Google
/// Cloud. On App Hosting none are set and the default credentials are used.
function db() {
  const key = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");
  app ??= getApps()[0] ?? initializeApp(
    key ? { credential: cert({ projectId: process.env.FIREBASE_PROJECT_ID, clientEmail: process.env.FIREBASE_CLIENT_EMAIL, privateKey: key }) } : undefined,
  );
  return getFirestore(app);
}

// ---- Local file ----

type LocalData = { leads: Lead[]; settings: Record<string, unknown> | null; pages?: Record<string, Record<string, unknown>> };
const FILE = path.join(process.cwd(), ".local-data.json");

async function readLocal(): Promise<LocalData> {
  try { return JSON.parse(await fs.readFile(FILE, "utf8")); } catch { return { leads: [], settings: null }; }
}
// ponytail: read-modify-write with no lock; fine for one developer clicking around.
const writeLocal = (d: LocalData) => fs.writeFile(FILE, JSON.stringify(d, null, 2));

// ---- API ----

export async function addLead(lead: NewLead): Promise<string> {
  const row = { ...lead, status: "new" as const, notes: "", createdAt: Date.now() };
  if (LOCAL) {
    const d = await readLocal();
    const id = randomUUID();
    d.leads.unshift({ id, ...row });
    await writeLocal(d);
    return id;
  }
  const ref = await db().collection("leads").add({ ...row, serverTime: FieldValue.serverTimestamp() });
  return ref.id;
}

export async function listLeads(): Promise<Lead[]> {
  if (LOCAL) return (await readLocal()).leads;
  // ponytail: newest 500 only; add paging when the inbox outgrows that.
  const snap = await db().collection("leads").orderBy("createdAt", "desc").limit(500).get();
  return snap.docs.map((d) => {
    const v = d.data();
    return { id: d.id, need: v.need, detail: v.detail, when: v.when, name: v.name, phone: v.phone, page: v.page, status: v.status, notes: v.notes ?? "", createdAt: v.createdAt };
  });
}

export async function updateLead(id: string, patch: { status: LeadStatus; notes: string }) {
  if (LOCAL) {
    const d = await readLocal();
    const lead = d.leads.find((l) => l.id === id);
    if (lead) Object.assign(lead, patch);
    return writeLocal(d);
  }
  await db().collection("leads").doc(id).update(patch);
}

export async function deleteLead(id: string) {
  if (LOCAL) {
    const d = await readLocal();
    d.leads = d.leads.filter((l) => l.id !== id);
    return writeLocal(d);
  }
  await db().collection("leads").doc(id).delete();
}

export async function readSettings(): Promise<Record<string, unknown> | null> {
  if (LOCAL) return (await readLocal()).settings;
  const snap = await db().doc("site/settings").get();
  return snap.exists ? snap.data()! : null;
}

export async function writeSettings(s: Record<string, unknown>) {
  if (LOCAL) {
    const d = await readLocal();
    d.settings = s;
    return writeLocal(d);
  }
  await db().doc("site/settings").set(s);
}

/// Per-page SEO and FAQ edits, one map keyed by page, read in one go.
export async function readPages(): Promise<Record<string, Record<string, unknown>>> {
  if (LOCAL) return (await readLocal()).pages ?? {};
  const snap = await db().doc("site/pages").get();
  return snap.exists ? snap.data()! : {};
}

/// `null` removes the page's edits, so it goes back to its defaults.
export async function writePage(key: string, edit: Record<string, unknown> | null) {
  if (LOCAL) {
    const d = await readLocal();
    d.pages ??= {};
    if (edit) d.pages[key] = edit; else delete d.pages[key];
    return writeLocal(d);
  }
  await db().doc("site/pages").set({ [key]: edit ?? FieldValue.delete() }, { merge: true });
}

/// Page renders read through this: an unreachable or slow database gives
/// the fallback (the defaults in code) instead of a broken or hung page.
export async function safeRead<T>(read: () => Promise<T>, fallback: T): Promise<T> {
  if (!STORE_READY) return fallback;
  try {
    return await Promise.race([read(), new Promise<never>((_, no) => setTimeout(() => no(new Error("timeout")), 4000))]);
  } catch (err) {
    console.warn("Store read failed, using defaults:", err instanceof Error ? err.message : err);
    return fallback;
  }
}

import "server-only";
import { readSettings, safeRead } from "./store";

/// What Subhan changes from /admin without a redeploy: two product statuses.
/// The site shows no prices for now, so none are kept here.

export type Settings = { starscanner: "soon" | "live"; leadsflowpro: "fix" | "live" };

/// What the site shows before anything is saved, and whenever Firestore
/// cannot be read.
export const DEFAULTS: Settings = { starscanner: "live", leadsflowpro: "fix" };

/// Turns anything (a stored doc, a form) into valid settings, field by field.
export function clean(raw: Record<string, unknown> | null | undefined, base: Settings = DEFAULTS): Settings {
  const r = raw ?? {};
  return {
    starscanner: r.starscanner === "live" || r.starscanner === "soon" ? r.starscanner : base.starscanner,
    leadsflowpro: r.leadsflowpro === "live" || r.leadsflowpro === "fix" ? r.leadsflowpro : base.leadsflowpro,
  };
}

export async function getSettings(): Promise<Settings> {
  return clean(await safeRead(readSettings, null));
}

export async function getSite() {
  const s = await getSettings();
  return { ssLive: s.starscanner === "live", lfpLive: s.leadsflowpro === "live" };
}

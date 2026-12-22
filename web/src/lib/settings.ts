import "server-only";
import { PRODUCTS, type Status } from "./site";
import { readSettings, safeRead } from "./store";

/// The facts Subhan changes from /admin without a redeploy: prices, the
/// offer end date and two product statuses. Everything else stays in code.

export type Settings = {
  msmOffer: number;
  msmRegular: number;
  /// Last day of the MySiteMaker offer, YYYY-MM-DD, India time. Empty: no end date.
  offerEnds: string;
  reviews: { m1: number; m3: number; m6: number; m12: number };
  starscanner: "soon" | "live";
  leadsflowpro: "fix" | "live";
};

/// What the site shows before anything is saved, and whenever Firestore
/// cannot be read. These are the verified prices.
export const DEFAULTS: Settings = {
  msmOffer: 3999,
  msmRegular: 4999,
  offerEnds: "",
  reviews: { m1: 2000, m3: 5000, m6: 9000, m12: 16000 },
  starscanner: "soon",
  leadsflowpro: "fix",
};

/// Coerces anything (a stored doc, a form) into valid settings, field by
/// field, falling back to `base`. One bad field never blanks a price.
export function clean(raw: Record<string, unknown> | null | undefined, base: Settings = DEFAULTS): Settings {
  const r = raw ?? {};
  const num = (v: unknown, d: number) => { const n = Math.round(Number(v)); return Number.isFinite(n) && n > 0 && n < 10_000_000 ? n : d; };
  const rv = (r.reviews ?? {}) as Record<string, unknown>;
  const ends = typeof r.offerEnds === "string" && (r.offerEnds === "" || /^\d{4}-\d{2}-\d{2}$/.test(r.offerEnds)) ? r.offerEnds : base.offerEnds;
  return {
    msmOffer: num(r.msmOffer, base.msmOffer),
    msmRegular: num(r.msmRegular, base.msmRegular),
    offerEnds: ends,
    reviews: { m1: num(rv.m1, base.reviews.m1), m3: num(rv.m3, base.reviews.m3), m6: num(rv.m6, base.reviews.m6), m12: num(rv.m12, base.reviews.m12) },
    starscanner: r.starscanner === "live" || r.starscanner === "soon" ? r.starscanner : base.starscanner,
    leadsflowpro: r.leadsflowpro === "live" || r.leadsflowpro === "fix" ? r.leadsflowpro : base.leadsflowpro,
  };
}

export async function getSettings(): Promise<Settings> {
  return clean(await safeRead(readSettings, null));
}

export const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/// Today in India, as YYYY-MM-DD.
export const todayIST = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);

/// Settings turned into what pages print. The offer price shows until the
/// end of `offerEnds` (pages re-render at least hourly), then the regular one.
export async function getSite() {
  const s = await getSettings();
  const offer = !s.offerEnds || todayIST() <= s.offerEnds;
  const msm = offer ? s.msmOffer : s.msmRegular;
  const price = {
    mysitemaker: inr(msm),
    mysitemakerNum: msm,
    mysitemakerRegular: inr(s.msmRegular),
    reviewsMonthly: inr(s.reviews.m1),
    reviews3: inr(s.reviews.m3),
    reviews6: inr(s.reviews.m6),
    reviewsYear: inr(s.reviews.m12),
    reviewsNums: s.reviews,
  };
  const ssLive = s.starscanner === "live";
  const lfpLive = s.leadsflowpro === "live";
  const LABEL: Record<string, [Status, string]> = {
    "Star Scanner": ssLive ? ["live", "Live"] : ["soon", "Launching soon"],
    LeadsFlowPro: lfpLive ? ["live", "Invite only"] : ["fix", "Under maintenance"],
  };
  const products = PRODUCTS.map((p) => ({
    ...p,
    ...(LABEL[p.name] && { status: LABEL[p.name][0], statusLabel: LABEL[p.name][1] }),
    ...(p.name === "MySiteMaker" && { body: `${p.body} For ${price.mysitemaker} once.` }),
  }));
  return { settings: s, offer, price, ssLive, lfpLive, products };
}

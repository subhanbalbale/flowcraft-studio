import "server-only";

/// Fixed-window limiter, from Star Scanner. Counters live in one instance's
/// memory, so it stops one person or script hammering a form, not a botnet.
// ponytail: in-memory; move to Firestore behind this same signature if spam gets through.

const buckets = new Map<string, { count: number; resetAt: number }>();

export function rateLimit(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (buckets.size > 5000) for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  if (buckets.size > 10_000) buckets.clear();
  const b = buckets.get(key);
  if (!b || b.resetAt <= now) { buckets.set(key, { count: 1, resetAt: now + windowMs }); return true; }
  return ++b.count <= limit;
}

/// The caller's address. Headers are forgeable; good enough for a limiter.
export function clientIp(h: Headers): string {
  return h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
}

import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

/// Subhan's session for /admin, the scheme Star Scanner uses: the cookie
/// holds an expiry and an HMAC of it keyed on ADMIN_SECRET, so the secret
/// never leaves the server, a cookie is useless once expired, and changing
/// ADMIN_SECRET signs everyone out.

export const ADMIN_COOKIE = "fc_admin";
const MAX_AGE_MS = 12 * 60 * 60 * 1000;

/// A short secret is treated as no secret, so a weak value can never open the panel.
function secret(): string | null {
  const s = process.env.ADMIN_SECRET;
  return s && s.length >= 16 ? s : null;
}

const sign = (key: string, exp: number) => createHmac("sha256", key).update(String(exp)).digest("base64url");
const digest = (v: string) => createHash("sha256").update(v).digest();

export function passwordMatches(given: string): boolean {
  const s = secret();
  return Boolean(s) && timingSafeEqual(digest(given), digest(s!));
}

export function mintToken(now = Date.now()): string {
  const exp = now + MAX_AGE_MS;
  return `${exp}.${sign(secret()!, exp)}`;
}

export function verifyToken(token: string | undefined, now = Date.now()): boolean {
  const s = secret();
  if (!token || !s) return false;
  const i = token.lastIndexOf(".");
  const exp = Number(token.slice(0, i));
  if (i < 1 || !Number.isSafeInteger(exp) || exp <= now) return false;
  const a = Buffer.from(sign(s, exp)), b = Buffer.from(token.slice(i + 1));
  return a.length === b.length && timingSafeEqual(a, b);
}

/// httpOnly so no script reads it; sameSite strict so no other site can
/// make Subhan's browser send it with a form post.
export const cookieOptions = () => ({
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/admin",
  maxAge: MAX_AGE_MS / 1000,
});

export async function isAdmin(): Promise<boolean> {
  return verifyToken((await cookies()).get(ADMIN_COOKIE)?.value);
}

/// First line of every admin page and admin action.
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export const adminConfigured = () => secret() !== null;

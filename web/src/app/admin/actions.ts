"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { ADMIN_COOKIE, cookieOptions, mintToken, passwordMatches, requireAdmin } from "@/lib/adminSession";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { deleteLead, LEAD_STATUSES, updateLead, writePage, writeSettings, type LeadStatus } from "@/lib/store";
import { isPageKey, pageParts, PAGES, type FaqItem, type PageOverride } from "@/lib/pages";
import { clean, getSettings } from "@/lib/settings";

export async function login(form: FormData) {
  if (!rateLimit(`login:${clientIp(await headers())}`, 8, 15 * 60_000)) redirect("/admin/login?e=wait");
  if (!passwordMatches(String(form.get("password") ?? ""))) redirect("/admin/login?e=wrong");
  (await cookies()).set(ADMIN_COOKIE, mintToken(), cookieOptions());
  redirect("/admin");
}

export async function logout() {
  (await cookies()).delete({ name: ADMIN_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

export async function saveLeadEdit(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  const status = String(form.get("status")) as LeadStatus;
  if (!id || !LEAD_STATUSES.includes(status)) return;
  await updateLead(id, { status, notes: String(form.get("notes") ?? "").slice(0, 2000) });
  revalidatePath("/admin");
}

export async function removeLead(form: FormData) {
  await requireAdmin();
  const id = String(form.get("id") ?? "");
  if (!id) return;
  await deleteLead(id);
  revalidatePath("/admin");
}

export async function saveSettings(form: FormData) {
  await requireAdmin();
  const next = clean({ starscanner: form.get("starscanner"), leadsflowpro: form.get("leadsflowpro") }, await getSettings());
  await writeSettings(next);
  // A status can show on any public page, so all of them refresh.
  revalidatePath("/", "layout");
  revalidatePath("/llms.txt");
  revalidatePath("/llms-full.txt");
  redirect("/admin/settings?saved=1");
}

/// Stores only what differs from the built-in text.
export async function savePage(form: FormData) {
  await requireAdmin();
  const key = String(form.get("key") ?? "");
  if (!isPageKey(key)) return;
  const { defaults, def } = await pageParts(key);
  const str = (k: string, max: number) => String(form.get(k) ?? "").replace(/\s+/g, " ").trim().slice(0, max);

  const edit: PageOverride = {};
  const title = str("title", 120), description = str("description", 320);
  if (title && title !== defaults.title) edit.title = title;
  if (description && description !== defaults.description) edit.description = description;

  if (def.faqs) {
    const rows = Math.min(Number(form.get("rows")) || 0, 40);
    const faqs: FaqItem[] = [];
    for (let i = 0; i < rows; i++) {
      const q = str(`q${i}`, 200), a = str(`a${i}`, 1500);
      if (q && a) faqs.push({ q, a });
    }
    if (JSON.stringify(faqs) !== JSON.stringify(defaults.faqs)) edit.faqs = faqs.slice(0, 20);
  }

  await writePage(key, Object.keys(edit).length ? edit : null);
  revalidatePath(PAGES[key].path);
  redirect(`/admin/pages/${key}?saved=1`);
}

export async function resetPage(form: FormData) {
  await requireAdmin();
  const key = String(form.get("key") ?? "");
  if (!isPageKey(key)) return;
  await writePage(key, null);
  revalidatePath(PAGES[key].path);
  redirect(`/admin/pages/${key}?saved=1`);
}

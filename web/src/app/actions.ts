"use server";

import { after } from "next/server";
import { headers } from "next/headers";
import { NEEDS, WHENS } from "@/lib/leadOptions";
import { clientIp, rateLimit } from "@/lib/rateLimit";
import { addLead, STORE_READY } from "@/lib/store";
import { esc, sendTelegram } from "@/lib/telegram";
import { SITE_URL } from "@/lib/site";

export type LeadResult = { ok: true } | { ok: false; reason: "invalid" | "busy" | "failed" };

/// The three-question form. Saves the lead, then tells Subhan's phone.
/// If saving fails the alert is the record, and only if both fail does the
/// visitor see the WhatsApp fallback, so a lead is never silently lost.
export async function saveLead(input: { need: string; when: string; name: string; phone: string; page: string; website?: string }): Promise<LeadResult> {
  // Honeypot: people never see this field; form-filling bots do.
  if (input.website) return { ok: true };

  const need = NEEDS.find((n) => n.v === input.need)?.v;
  const when = WHENS.find((w) => w.v === input.when)?.v;
  const name = String(input.name ?? "").trim().slice(0, 80);
  const raw = String(input.phone ?? "").replace(/\D/g, "");
  const digits = raw.length === 11 && raw.startsWith("0") ? raw.slice(1) : raw;
  const page = String(input.page ?? "").startsWith("/") ? String(input.page).slice(0, 120) : "/";
  if (!need || !when || !name || digits.length < 10 || digits.length > 13) return { ok: false, reason: "invalid" };
  const phone = digits.length === 10 ? `+91${digits}` : `+${digits}`;

  if (!rateLimit(`lead:${clientIp(await headers())}`, 5, 10 * 60_000)) return { ok: false, reason: "busy" };

  const lead = { need, when, name, phone, page };
  const alert = [
    "<b>New lead on FlowCraft Studio</b>",
    `${esc(name)} · <a href="https://wa.me/${phone.slice(1)}">${esc(phone)}</a>`,
    `Needs: ${esc(need)}`,
    `Start: ${esc(when)}`,
    `Page: ${esc(page)}`,
    `<a href="${SITE_URL}/admin">Open the inbox</a>`,
  ].join("\n");

  let saved = false;
  if (STORE_READY) {
    try { await addLead(lead); saved = true; } catch (err) { console.error("Lead save failed:", err); }
  }
  if (saved) { after(() => sendTelegram(alert)); return { ok: true }; }
  return (await sendTelegram(alert + "\n\n<i>Not saved to the inbox. Reply from here.</i>")) ? { ok: true } : { ok: false, reason: "failed" };
}

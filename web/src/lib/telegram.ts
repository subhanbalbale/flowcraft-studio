import "server-only";

/// Alerts to Subhan's phone through a Telegram bot, as Star Scanner does.
/// Best effort: a Telegram outage never fails the visitor's form.

export const esc = (v: unknown) => String(v ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function sendTelegram(html: string): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return false;
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chat, text: html, parse_mode: "HTML", disable_web_page_preview: true }),
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) console.warn("Telegram alert rejected:", res.status);
    return res.ok;
  } catch (err) {
    console.warn("Telegram alert failed:", err);
    return false;
  }
}

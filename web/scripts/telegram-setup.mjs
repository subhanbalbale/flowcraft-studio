// Finds the chat the lead alerts should go to, saves it, and sends a test alert.
// Usage, from web/: npm run telegram:setup
// Needs TELEGRAM_BOT_TOKEN in .env.local and one message sent to the bot first.
import { appendFileSync, readFileSync } from "node:fs";

const ENV = ".env.local";
try { process.loadEnvFile(ENV); } catch { console.error(`No ${ENV} here. Run this from the web folder.`); process.exit(1); }

const token = process.env.TELEGRAM_BOT_TOKEN;
if (!token) { console.error(`Add TELEGRAM_BOT_TOKEN=... to ${ENV} first (BotFather gives it to you).`); process.exit(1); }

const api = (m, body) => fetch(`https://api.telegram.org/bot${token}/${m}`, {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body ?? {}),
}).then((r) => r.json());

const me = await api("getMe");
if (!me.ok) { console.error("Telegram rejected the token. Copy it again from BotFather."); process.exit(1); }
console.log(`Bot: @${me.result.username}`);

let chat = process.env.TELEGRAM_CHAT_ID;
if (!chat) {
  const up = await api("getUpdates");
  const chats = [...new Map((up.result ?? []).map((u) => u.message?.chat).filter((c) => c?.type === "private").map((c) => [c.id, c])).values()];
  if (chats.length === 0) { console.error(`Open Telegram, send "hi" to @${me.result.username}, then run this again.`); process.exit(1); }
  if (chats.length > 1) {
    console.error("More than one person has messaged the bot. Add the right one to .env.local as TELEGRAM_CHAT_ID:");
    chats.forEach((c) => console.error(`  ${c.id}  ${[c.first_name, c.last_name].filter(Boolean).join(" ")}`));
    process.exit(1);
  }
  chat = String(chats[0].id);
  const env = readFileSync(ENV, "utf8");
  appendFileSync(ENV, `${env.endsWith("\n") ? "" : "\n"}TELEGRAM_CHAT_ID=${chat}\n`);
  console.log(`Saved TELEGRAM_CHAT_ID for ${chats[0].first_name ?? "you"} to ${ENV}.`);
}

const sent = await api("sendMessage", { chat_id: chat, text: "Test alert from FlowCraft Studio. New leads will arrive here." });
console.log(sent.ok ? "Test alert sent. Check Telegram." : `Telegram refused the test message: ${sent.description}`);
process.exit(sent.ok ? 0 : 1);

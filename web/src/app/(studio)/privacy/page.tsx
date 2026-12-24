import type { ReactNode } from "react";
import { Crumbs } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageMetadata } from "@/lib/pages";
import { EMAIL, FOUNDER, LINKS, PHONE_DISPLAY, PHONE_E164, STARSCANNER_URL } from "@/lib/site";

const PATH = "/privacy";

export const generateMetadata = () => pageMetadata("privacy");

/// What this site really does with a visitor's details. When the form, the store
/// or the alerts change, change this page and its date in the same commit.
const PARTS: [string, ReactNode[]][] = [
  ["What you give us", ["The form asks what you need, your name and your WhatsApp number. We also save the page you were on and the time you sent it."]],
  ["What we do with it", ["We use it to reply to you and to do the work you ask for. We do not sell it or pass it to advertisers."]],
  ["Where it is kept", [`Your answers are saved in our private inbox on Google Firebase. ${FOUNDER} also gets an alert on his phone through Telegram.`, "If you message us on WhatsApp, that chat stays in WhatsApp."]],
  ["How long we keep it", ["We delete your details 12 months after we last spoke, unless you become a client."]],
  ["Cookies and tracking", ["We do not use advertising or visitor-tracking cookies on this website.", "To stop spam, the form checks how many times one internet connection has sent it in ten minutes. We do not save that. Google runs our hosting and keeps its own server records."]],
  ["See it, correct it or delete it", [<>Message <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a> on WhatsApp, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Tell us the number you used, and we will show you what we have, correct it or delete it.</>]],
  ["Our other websites", [<>MySiteMaker and Star Scanner collect different things, so each has its own page: <a href={`${LINKS.mysitemaker}/privacy`}>MySiteMaker privacy</a> and <a href={`${STARSCANNER_URL}/privacy`}>Star Scanner privacy</a>.</>]],
];

export default function Privacy() {
  return (
    <main className={s.wrap}>
      <Crumbs name="Privacy" path={PATH} />
      <section className={s.lead}><h1>Your details and what we do with them</h1><p className={s.sub}>This page is about flowcraftstudio.in. Last changed on 24 December 2026.</p></section>
      <section className={s.pvShort}><h2>In short</h2><p>We ask for your name and number.</p><p>We use them to reply to you.</p><p>You can ask us to delete them.</p></section>
      <section className={s.pvText}>{PARTS.map(([h, ps]) => <div key={h}><h2>{h}</h2><div>{ps.map((p, i) => <p key={i}>{p}</p>)}</div></div>)}</section>
    </main>
  );
}

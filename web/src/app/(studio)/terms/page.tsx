import type { ReactNode } from "react";
import { Crumbs, Top } from "@/components/studio/parts";
import { pageMetadata } from "@/lib/pages";
import { EMAIL, FOUNDER, LINKS, PHONE_DISPLAY, PHONE_E164, PLACE, STARSCANNER_URL, STUDIO } from "@/lib/site";

const PATH = "/terms";

export const generateMetadata = () => pageMetadata("terms");

/// How paid work with the studio goes. When the way we quote, charge or hand
/// over changes, change this page and its date in the same commit.
const PARTS: [string, ReactNode[]][] = [
  ["Who you deal with", [`${STUDIO} is run by ${FOUNDER} in ${PLACE}. You talk to him and he does the work.`]],
  ["The written quote", ["Before any paid work, you get a written quote. It says what we will make, what it costs, when each part is paid and when you can expect it.", "Work starts after you say yes to the quote in writing. A WhatsApp message is enough."]],
  ["Changes", ["If you want something that is not in the quote, we tell you the cost and the extra time first. We do it only after you agree."]],
  ["What we need from you", ["Your words, photos, prices and logins, on time. If they come late, the finish date moves by the same number of days.", "Please send only photos and words you are allowed to use."]],
  ["Who owns the work", ["When the quote is fully paid, the website or software we wrote for you is yours. Open-source parts, fonts and stock photos stay under their own licences.", "We may show the finished work on this website. Tell us if you do not want that."]],
  ["Other companies", ["Your domain, hosting, payment company and Google account are run by other companies, with their own prices and rules. We help you set them up, but we cannot control them.", "We cannot promise a place on Google. Nobody can."]],
  ["If something breaks", ["Tell us what you see. If it does not work the way the quote said, we fix it without charge.", "If we cause you a loss, the most we pay is what you paid us for that work."]],
  ["Stopping the work", [<>Either of us can stop in writing. You pay for what is finished, and we hand it over. Money back is explained on the <a href="/refunds">refunds page</a>.</>]],
  ["The law", ["Indian law applies, and courts in Navi Mumbai decide if we cannot settle it ourselves."]],
  ["Our own products", [<>MySiteMaker and Star Scanner are sold on their own websites, with their own rules: <a href={`${LINKS.mysitemaker}/terms`}>MySiteMaker terms</a> and <a href={`${STARSCANNER_URL}/terms`}>Star Scanner terms</a>.</>]],
  ["Questions", [<>Message <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a> on WhatsApp, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>]],
];

export default function Terms() {
  return (
    <>
      <Crumbs name="Terms" path={PATH} />
      <Top h="Working with us" p="The rules for websites, stores, software and Google work we do for you. Your written quote comes first if it says something different. Last changed on 1 January 2027." />
      <section><ul className="rows">{PARTS.map(([h, ps]) => <li key={h}><h2 className="t4">{h}</h2><div>{ps.map((p, i) => <p key={i}>{p}</p>)}</div></li>)}</ul></section>
    </>
  );
}

import type { ReactNode } from "react";
import { Crumbs, Top } from "@/components/studio/parts";
import { pageMetadata } from "@/lib/pages";
import { EMAIL, LINKS, PHONE_DISPLAY, PHONE_E164, STARSCANNER_URL } from "@/lib/site";

const PATH = "/refunds";

export const generateMetadata = () => pageMetadata("refunds");

const PARTS: [string, ReactNode[]][] = [
  ["Before we start", ["If you paid and we have not started, you get all of it back."]],
  ["After we start", ["You pay for the part that is done, and we return the rest. We show you what is done and hand it over."]],
  ["If we cannot finish", ["If we cannot make what the quote says, we return the money for the part you did not get."]],
  ["Monthly Google work", ["You can stop any month. The month that is already running is not returned, because the work for it is under way."]],
  ["Money paid to others", ["Domain names, hosting, payment company fees and paid apps go to other companies. We can return that money only if they return it."]],
  ["How to ask", [<>Message <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a> on WhatsApp, or email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. Tell us your name, what you paid for and why you want to stop.</>, "We answer within 2 working days. After we agree the amount, we send it within 7 working days, the same way you paid."]],
  ["Our own products", [<>MySiteMaker and Star Scanner have their own refund pages: <a href={`${LINKS.mysitemaker}/refunds`}>MySiteMaker refunds</a> and <a href={`${STARSCANNER_URL}/refunds`}>Star Scanner refunds</a>.</>]],
];

export default function Refunds() {
  return (
    <>
      <Crumbs name="Refunds" path={PATH} />
      <Top h="Getting your money back" p="What happens to your money if you stop, or if we cannot finish. This page is about work done by FlowCraft Studio, last changed on 1 January 2027." />
      <section><ul className="rows">{PARTS.map(([h, ps]) => <li key={h}><h2 className="t4">{h}</h2><div>{ps.map((p, i) => <p key={i}>{p}</p>)}</div></li>)}</ul></section>
    </>
  );
}

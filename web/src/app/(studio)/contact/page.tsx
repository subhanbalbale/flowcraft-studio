import Image from "next/image";
import LeadForm from "@/components/studio/LeadForm";
import { Crumbs, JsonLd, Next, WaIcon } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { EMAIL, HOURS, PHONE_DISPLAY, PHONE_E164, PLACE, SITE_URL, WA_HELLO, whatsapp } from "@/lib/site";

const PATH = "/contact";

export const generateMetadata = () => pageMetadata("contact");

/// Each opens WhatsApp with its first line already written.
const START = [
  ["I want a website", "Tell us what your shop sells.", "Hi Subhan, I want a website. My shop sells: "],
  ["I want to be found on Google", "Send your Google Maps link.", "Hi Subhan, I want to be found on Google. My Google Maps link: "],
  ["I want more Google reviews", "Tell us how many outlets you have.", "Hi Subhan, I want a review page. Number of outlets: "],
  ["I need software", "Tell us what you do by hand today.", "Hi Subhan, I need software. Today we do this by hand: "],
  ["I want stands or cards", "Tell us what you want and how many.", "Hi Subhan, I want a quote for stands or cards. What and how many: "],
];

export default async function Contact() {
  const { site: { price, ssLive } } = await pageCopy("contact");
  return (
    <main className={s.wrap}>
      <JsonLd data={{ "@type": "ContactPage", "@id": `${SITE_URL}${PATH}#page`, url: `${SITE_URL}${PATH}`, name: "Contact FlowCraft Studio", about: { "@id": `${SITE_URL}/#organization` } }} />
      <Crumbs name="Contact" path={PATH} />

      <section className={s.ctTop}>
        <div className={s.lead}>
          <h1>Talk to us</h1>
          <p className={s.sub}>WhatsApp is the quickest way to reach us.</p>
          <div className={s.ctWays}>
            <a className={s.btn} href={WA_HELLO}><WaIcon />Message on WhatsApp</a>
            <dl>
              <div><dt>Call</dt><dd><a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a></dd></div>
              <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
              <div><dt>Hours</dt><dd>{HOURS}</dd></div>
            </dl>
          </div>
        </div>
        <div className={s.ctForm}><h2 className={s.h2s}>Or answer three quick questions</h2><LeadForm price={price.mysitemakerShort} ssLive={ssLive} /></div>
      </section>

      <section className={s.ctSay}>
        <h2 className={s.h2s}>Not sure what to write?</h2>
        <p>Tap one. WhatsApp opens with the first line written for you.</p>
        <ul>{START.map(([t, p, text]) => <li key={t}><a href={whatsapp(text)}><b>{t}</b><span>{p}</span><Next /></a></li>)}</ul>
      </section>

      <section className={s.ctMap}>
        <Image src="/art/map.svg" alt="Drawing of a map with one bright pin standing out from the grey ones" width={460} height={260} />
        <div><h2 className={s.h2s}>Based in {PLACE}</h2><p>We work with businesses in Vashi, Nerul, Kharghar, Belapur, Panvel and nearby, and online anywhere in India.</p></div>
      </section>
    </main>
  );
}

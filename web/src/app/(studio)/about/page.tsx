import Image from "next/image";
import Ask from "@/components/studio/Ask";
import Faq from "@/components/studio/Faq";
import { A, Crumbs, JsonLd, Next, WaIcon } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, LINKS, PLACE, SITE_URL, whatsapp } from "@/lib/site";

const PATH = "/about";

export const generateMetadata = () => pageMetadata("about");

export default async function About() {
  const { site: { ssLive, lfpLive }, faqTitle, faqs } = await pageCopy("about");
  const built = [
    ["MySiteMaker", "/sitemaker", "Ready websites for 20 kinds of shop. People make their own and pay once.", "Live", s.yellow],
    ["Star Scanner", "/starscanner", "A free report on your Google listing, and review pages you open from a QR.", ssLive ? "Live" : "Launching soon", s.pink],
    ["Super-SPA", "/seo-retainers#super-spa", "The tool behind our Google growth work. It lists what to fix first on a website.", "My own tool", s.sky],
    ["LeadsFlowPro", "/leadsflowpro", "Finds businesses on Google Maps that have no website yet.", lfpLive ? "Invite only" : "Under maintenance", s.lilac],
    ["Shahi Durbar", "/work/shahi-durbar", "One website for three dessert brands, with a menu their own team can change.", "Client website", s.green],
  ];
  return (
    <main className={s.wrap}>
      {/* The Person itself lives in the root layout under FOUNDER_ID; this page only says it is about him. */}
      <JsonLd data={{
        "@type": "ProfilePage",
        "@id": `${SITE_URL}${PATH}#page`,
        url: `${SITE_URL}${PATH}`,
        name: "About Subhan Balbale",
        mainEntity: { "@id": FOUNDER_ID },
        about: { "@id": FOUNDER_ID },
        dateModified: "2026-12-24",
      }} />
      <Crumbs name="About Subhan Balbale" path={PATH} />

      {/* ponytail: Subhan's portrait goes beside the name once he sends the photo. */}
      <section className={s.abTop}>
        <h1>Subhan Balbale</h1>
        <p className={s.sub}>I run FlowCraft Studio from {PLACE}. I build the websites and the software, and I am the one who answers your message.</p>
        <div className={s.leadBtns}>
          <a className={s.btn} href={whatsapp("Hi Subhan, I read your page and want to talk.")}><WaIcon />Message me</a>
          <a className={`${s.btn} ${s.soft}`} href={LINKS.linkedin}>LinkedIn</a>
          <a className={`${s.btn} ${s.soft}`} href={LINKS.github}>GitHub</a>
        </div>
        <Image className={s.abCast} src="/art/cast-row.svg" alt="" width={420} height={117} loading="eager" />
      </section>

      <section>
        <h2 className={s.h2}>What I have built</h2>
        <ul className={s.abList}>
          {built.map(([name, href, text, state, tone]) => <li key={name}><h3><A href={href}>{name}<Next /></A></h3><p>{text}</p><span className={tone}>{state}</span></li>)}
        </ul>
      </section>

      <section className={s.abHow}>
        <h2 className={s.h2s}>How I work</h2>
        <ul>
          <li>You get the price in writing before I start.</li>
          <li>For custom work you pay half to start, and half when it is ready to go live.</li>
          <li>If I write the code for you, you own it.</li>
          <li>I never buy reviews or links, and I never promise first place on Google.</li>
        </ul>
      </section>

      <section>
        <h2 className={s.h2}>In short</h2>
        <dl className={`${s.info} ${s.abFacts}`}>
          <div><dt>Based in</dt><dd>{PLACE}</dd></div>
          <div><dt>Founder of</dt><dd>FlowCraft Studio and MySiteMaker</dd></div>
          <div><dt>Studying</dt><dd>BCA, Amity University Online</dd></div>
        </dl>
      </section>

      <Faq title={faqTitle} faqs={faqs} />

      <Ask h="Have something in mind?" p="Tell me what you need. I reply on WhatsApp with what it takes and what it costs." />
    </main>
  );
}

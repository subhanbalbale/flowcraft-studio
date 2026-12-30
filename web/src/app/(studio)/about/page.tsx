import { Crumbs, Facts, Faq, Go, JsonLd, Rise, Start } from "@/components/studio/parts";
import { Portrait } from "@/components/studio/Subhan";
import { A } from "@/components/studio/parts";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, LINKS, PLACE, SITE_URL } from "@/lib/site";

const PATH = "/about";
export const generateMetadata = () => pageMetadata("about");

const BUILT = [
  ["Subhan's Smart Review System (SSRS)", "/reviews", "Helps customers write a Google review about what they really had, with a new set of reviews possible every 30 days."],
  ["Star Scanner", "/starscanner", "A free score for your Google listing, and the home of SSRS."],
  ["MySiteMaker", "/sitemaker", "People make their own business website and see it finished before they decide."],
  ["Super-SPA", "/seo-retainers#super-spa", "The software behind our Google work. It lists what to fix first on a website."],
  ["Shahi Durbar", "/work/shahi-durbar", "One website for three dessert brands, with a menu their own team can change."],
];

export default async function About() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("about");
  return (
    <>
      {/* The Person itself lives in the root layout under FOUNDER_ID; this page only says it is about them. */}
      <JsonLd data={{ "@type": "ProfilePage", "@id": `${SITE_URL}${PATH}#page`, url: `${SITE_URL}${PATH}`, name: "About Subhan Balbale", mainEntity: { "@id": FOUNDER_ID }, about: { "@id": FOUNDER_ID }, dateModified: "2026-12-31" }} />
      <Crumbs name="About Subhan Balbale" path={PATH} />
      <section className="me g4 topme">
        <Portrait />
        <div className="tx">
          <h1 className="t1">Subhan Balbale</h1>
          <div><p className="t4">I run FlowCraft Studio from {PLACE}. I design the websites, build the software, and I am the one who answers your message.</p><div className="way"><Go href="#start">Tell me what you need</Go><a className="btn soft" href={LINKS.linkedin}>LinkedIn</a><a className="btn soft" href={LINKS.github}>GitHub</a></div></div>
        </div>
      </section>

      <section>
        <div className="g4 head"><Rise>What I have made</Rise></div>
        <ul className="rows">{BUILT.map(([name, href, text]) => <li key={name}><h3 className="t4"><A href={href}>{name}</A></h3><p>{text}</p></li>)}</ul>
      </section>

      <section>
        <div className="g4 head"><Rise>How I work</Rise></div>
        <Facts items={[
          ["You see it early", "I show you the work while it is being made, so you can change things."],
          ["One person", "The person you talk to is the person who does the work."],
          ["You own it", "If I write the code for you, it is yours."],
          ["No false promises", "I never buy reviews or links, and I never promise first place on Google."],
        ]} />
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

import Image from "next/image";
import { A, Checks, CREDIT, Crumbs, Facts, Faq, Frame, Go, JsonLd, Rise, Start, Tile } from "@/components/studio/parts";
import { Portrait } from "@/components/studio/Subhan";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, LINKS, PLACE, SITE_URL } from "@/lib/site";

const PATH = "/about";
export const generateMetadata = () => pageMetadata("about");

/// Only facts Subhan stated or that are public on his own sites. Written about him by name, so a search
/// engine or AI tool can quote any line alone.
const GLANCE = [
  ["Work", "Software engineer, web developer and SEO strategist"],
  ["Founder of", <><A key="f" href="/">FlowCraft Studio</A> and <A key="m" href={LINKS.mysitemaker}>MySiteMaker</A></>],
  ["Creator of", <><A key="s" href="/reviews">Subhan&apos;s Smart Review System (SSRS)</A>, <A key="ss" href="/starscanner">Star Scanner</A> and <A key="p" href="/seo-retainers#super-spa">Super-SPA</A></>],
  ["Studying", "BCA, Amity University Online"],
  ["Lives in", `${PLACE}, India`],
  ["Online", <><A key="l" href={LINKS.linkedin}>LinkedIn</A>, <A key="i" href={LINKS.instagramPersonal}>Instagram</A> and <A key="g" href={LINKS.github}>GitHub</A></>],
] as const;

const SKILLS = [
  ["Websites and software", "Next.js, React, TypeScript, Node.js, Python and Firebase."],
  ["Being found on Google", "Technical SEO, local SEO, Google Business Profile, and how AI tools describe a business."],
  ["AI inside products", "Features that read and write text with the Google Gemini API, and work that runs by itself."],
  ["Business systems", "Billing, point of sale, bookings and reports."],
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
          <div><h1 className="t1">Subhan Balbale</h1><p className="t4 lead">Software engineer and SEO strategist in Navi Mumbai, India. Founder of FlowCraft Studio and creator of SSRS.</p></div>
          <dl className="rows glance">{GLANCE.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        </div>
      </section>

      <section className="g4 bio">
        <h2 className="t2 half">Who is Subhan Balbale?</h2>
        <div className="half">
          <p className="t4">Subhan Balbale designs websites, builds software and helps businesses get found on Google. He runs FlowCraft Studio from Ulwe in Navi Mumbai, and he is studying for a BCA at Amity University Online.</p>
          <p>He started MySiteMaker after seeing local clinics and shops asked for a large amount for an agency website, plus a monthly fee to keep it running. With MySiteMaker, an owner makes the website on a phone and sees it finished before paying.</p>
          <p>He also created Subhan&apos;s Smart Review System, SSRS for short. It helps a customer write a Google review about what they really had. It works inside Star Scanner, which he built too.</p>
          <p>For his SEO work he wrote his own software, Super-SPA. It opens every page of a website and lists what to fix first.</p>
        </div>
      </section>

      <section>
        <div className="g4 head"><Rise>What he created</Rise></div>
        <div className="tiles">
          <Tile size="na" kind="shop" tone="deep" pic={<Image className="fit" src="/home/example-review-page.webp" alt="SSRS review page for an example cafe" width={520} height={783} sizes="(max-width:820px) 80vw, 28vw" />} h="SSRS and Star Scanner" p="Customers scan, tap a star, change the words and post a Google review. The set of reviews can be new every 30 days." act={<Go href="/reviews">See SSRS</Go>} />
          <Tile size="wd" kind="msm" tone="blue" pic={<Image src="/img/msm.webp" alt="MySiteMaker home page" width={1500} height={938} sizes="(max-width:820px) 125vw, 60vw" />} h="MySiteMaker" p="People make their own business website and see it finished before they decide." act={<Go href={LINKS.mysitemaker}>Open MySiteMaker</Go>} />
          <Tile size="wd" tone="sky" pic={<Frame name="shahi" alt="The website Subhan Balbale made for Shahi Durbar, on a computer and then on a phone" />} h="Website for Shahi Durbar" p="One website for three dessert brands, with a menu their own team changes." act={<Go href="/work">See more client work</Go>} />
          <Tile size="na" tone="lime" pic={<Checks />} h="Super-SPA" p="His own SEO software. He uses it for his Google work." act={<Go href="/seo-retainers#super-spa">See Super-SPA</Go>} />
        </div>
        <p className="note">{CREDIT}</p>
      </section>

      <section>
        <div className="g4 head"><Rise>What he works with</Rise></div>
        <ul className="rows">{SKILLS.map(([h, p]) => <li key={h}><h3 className="t4">{h}</h3><p>{p}</p></li>)}</ul>
      </section>

      <section>
        <div className="g4 bio head"><h2 className="t2 half">An individual web developer in Navi Mumbai</h2><p className="t4 half">You hire one person, as you would with a freelance web developer. Subhan meets clients across Navi Mumbai, Mumbai and Thane, and works with the rest of India on WhatsApp and calls.</p></div>
        <Facts items={[
          ["One person", "The person you talk to is the person who does the work."],
          ["You see it early", "Subhan shows you the work while it is being made, so you can change things."],
          ["You own it", "If Subhan writes the code for you, it is yours."],
          ["No false promises", "No bought reviews or links, and no promise of first place on Google."],
        ]} />
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

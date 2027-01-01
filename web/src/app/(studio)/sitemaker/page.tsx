import Image from "next/image";
import { Crumbs, Facts, Faq, Go, JsonLd, Phone, Rise, Start, Tile, Top } from "@/components/studio/parts";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { LINKS, SITE_URL } from "@/lib/site";

const PATH = "/sitemaker";
export const generateMetadata = () => pageMetadata("sitemaker");

export default async function MySiteMaker() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("sitemaker");
  return (
    <>
      <JsonLd data={{
        "@type": "WebApplication",
        "@id": `${SITE_URL}/#mysitemaker`,
        name: "MySiteMaker",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description: "Ready one-page websites for Indian businesses, with nine designs and a preview before payment.",
        url: `${LINKS.mysitemaker}/`,
        creator: { "@id": `${SITE_URL}/#organization` },
      }} />
      <Crumbs name="MySiteMaker" path={PATH} />
      <Top h="Make your own business website" p="MySiteMaker is our own website maker. Pick a design, add your details and see it finished on your phone before you decide."><Go href={`${LINKS.mysitemaker}/templates`}>Open MySiteMaker</Go></Top>
      <section className="tiles">
        <Tile top size="wd" kind="msm" tone="blue" pic={<Image src="/img/msm.webp" alt="MySiteMaker home page" width={1500} height={938} sizes="(max-width:820px) 125vw, 60vw" loading="eager" />} h="Made for one job" p="A clear page with your services, photos, timings, WhatsApp and the way to your door." />
        <Tile top size="na" kind="shop" tone="lilac" pic={<Phone className="mid" src="/home/bakery-energy-top.webp" w={624} h={1280} alt="Example bakery website in the Energy design" />} h="Change the design any time" p="One example bakery in the Energy design. There are nine, and you can switch even when it is live." />
      </section>

      <section>
        <div className="g4 head"><Rise>How it works</Rise></div>
        <Facts n items={[
          ["Pick a design", "Choose your kind of business and a look you like."],
          ["Add your details", "Name, photos, services, timings and WhatsApp number."],
          ["See it finished", "Open the preview on your own phone. The preview is free."],
          ["Put it online", "Pay when you want it live. It is online within 6 working hours."],
        ]} />
      </section>

      <section>
        <div className="g4 head"><Rise>Which one is right for you?</Rise></div>
        <div className="duo pick2">
          <div className="lime" data-in><h3 className="t2">MySiteMaker is enough if</h3><ul className="t4"><li>One page can say it all.</li><li>You want people to call or message you.</li><li>You are happy to make it yourself.</li></ul><Go href={`${LINKS.mysitemaker}/templates`}>Open MySiteMaker</Go></div>
          <div className="sky" data-in><h3 className="t2">Ask us to design it if</h3><ul className="t4"><li>You want to sell online or take bookings.</li><li>You need more pages or a login.</li><li>You want a design nobody else has.</li></ul><Go href="/website-developer-navi-mumbai">See our websites</Go></div>
        </div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

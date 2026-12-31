import Image from "next/image";
import { Crumbs, Facts, Faq, Frame, Go, More, Phone, Rise, Service, Start, Tile, Top, Want } from "@/components/studio/parts";
import { WEBSITE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";

const PATH = "/website-developer-navi-mumbai";
export const generateMetadata = () => pageMetadata("websites");

export default async function Websites() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("websites");
  return (
    <>
      <Service path={PATH} name="Website design and development in Navi Mumbai" type="Website design and development" />
      <Crumbs name="Websites" path={PATH} />
      <Top h="Website designer and developer in Navi Mumbai" p="We design your website for your brand, build it, and put it online. You talk to the person who makes it."><Want need={WEBSITE}>I want a website</Want></Top>
      <section className="tiles">
        <Tile top size="wd" tone="sky" pic={<Frame name="shahi" alt="Shahi Durbar website on a computer, then on a phone" />} h="Shahi Durbar" p="One website for three dessert brands, with a menu their own team changes." act={<Go href="/work/shahi-durbar">See the project</Go>} />
        <Tile top size="na" tone="rose" pic={<Phone className="mid" src="/img/brite-phone.webp" w={460} h={995} alt="Brite Caterers website on a phone" />} h="Brite Caterers" p="A website for a Mumbai caterer. The menu and the consultation button come first." />
      </section>

      <section>
        <div className="g4 head"><Rise>What you get</Rise></div>
        <Facts items={[
          ["A design of your own", "We start from your brand, your photos and what your customers ask. Nobody else has the same website."],
          ["Easy on a phone", "Most people will open it on a phone, so we check every page there first."],
          ["Ready for Google", "Clear page names, fast pictures and the right details, so Google can read and understand it."],
          ["Yours to keep", "The web address is in your name, and you get the code."],
        ]} />
      </section>

      <section>
        <div className="g4 head"><Rise>How it works</Rise></div>
        <Facts n items={[
          ["Tell us", "Answer three questions here. Subhan replies on WhatsApp and asks what is missing."],
          ["We plan it", "We suggest the pages you need and tell you when they can be ready."],
          ["See it", "You open the design on your own phone and tell us what to change."],
          ["Go live", "We put it online, test the buttons and show your team how to use it."],
        ]} />
      </section>

      <section className="tiles two">
        <Tile size="ha" tone="rose" pic={<Image className="corner" src="/home/shahi-durbar-menu.webp" alt="Photo menu made for Shahi Durbar" width={1100} height={633} sizes="(max-width:820px) 100vw, 46vw" />} h="For restaurants and cafes" p="A photo menu, all your outlets and enquiries on WhatsApp." act={<Go href="/restaurant-website-design">See food websites</Go>} />
        <Tile size="ha" kind="msm" tone="blue" pic={<Image src="/img/msm.webp" alt="MySiteMaker home page" width={1500} height={938} sizes="(max-width:820px) 125vw, 46vw" />} h="Want to make it yourself?" p="MySiteMaker is our own website maker. Pick a design, add your details and see it finished before you decide." act={<Go href="/sitemaker">See MySiteMaker</Go>} />
      </section>

      <section className="g4 big2">
        <h2 className="t2 half">Where we work</h2>
        <div className="half"><p className="t4">We are in Ulwe and meet clients across Navi Mumbai, Mumbai and Thane, including Vashi, Nerul, Seawoods, Kharghar, CBD Belapur, Panvel and Airoli. For the rest of India we work on WhatsApp and calls.</p><More href="/about">Who you will work with</More></div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

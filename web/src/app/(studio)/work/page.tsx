import Image from "next/image";
import { Checks, CREDIT, Frame, Go, Rise, Start, Tile, Top, Want } from "@/components/studio/parts";
import { WEBSITE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { LINKS } from "@/lib/site";

export const generateMetadata = () => pageMetadata("work");

export default async function Work() {
  const { site: { ssLive } } = await pageCopy("work");
  return (
    <>
      <Top h="Our work" p="Websites we made for clients, then the software we made and run ourselves."><Want need={WEBSITE}>I want a website</Want></Top>
      <section className="tiles">
        <Tile top size="ha" kind="tall" tone="sky" pic={<Frame name="shahi" alt="The website we made for Shahi Durbar, on a computer and then on a phone" />} h="Shahi Durbar" p="One website for Shahi Durbar, Ice Cream Factory and Alice in Gelatoland. Their own team changes the menu." href="/work/shahi-durbar" act={<Go href="/work/shahi-durbar">See the project</Go>} />
        <Tile top size="ha" kind="tall" tone="rose" pic={<Frame name="brite" alt="The website we made for Brite Caterers, on a computer and then on a phone" />} h="Brite Caterers" p="A website for a Mumbai caterer, with the menu and a consultation button up front." />
      </section>
      <section>
        <div className="g4 head"><Rise>Our own products</Rise><p className="lab">We made these. They are not client projects.</p></div>
        <div className="tiles">
          <Tile size="na" kind="shop" tone="deep" pic={<Image className="fit" src="/home/example-review-page.webp" alt="SSRS review page for an example cafe" width={520} height={783} sizes="(max-width:820px) 80vw, 28vw" />} h="Star Scanner and SSRS" p="Customers scan, tap a star, change the words and post a Google review." act={<Go href="/reviews">See SSRS</Go>} />
          <Tile size="wd" kind="msm" tone="blue" pic={<Image src="/img/msm.webp" alt="MySiteMaker home page" width={1500} height={938} sizes="(max-width:820px) 125vw, 60vw" />} h="MySiteMaker" p="Make your own business website and see it finished before you decide." act={<Go href={LINKS.mysitemaker}>Open MySiteMaker</Go>} />
          <Tile size="ha" tone="lime" pic={<Checks />} h="Super-SPA" p="Our own SEO software. We use it for our Google work." act={<Go href="/seo-retainers#super-spa">See Super-SPA</Go>} />
        </div>
        <p className="note">{CREDIT}</p>
      </section>
      <Start ssLive={ssLive} />
    </>
  );
}

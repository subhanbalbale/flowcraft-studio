import Image from "next/image";
import { Crumbs, Facts, Faq, Finder, Frame, Go, Phone, Rise, Service, Start, Tile, Top, Want } from "@/components/studio/parts";
import { WEBSITE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";

const PATH = "/restaurant-website-design";
export const generateMetadata = () => pageMetadata("restaurants");

export default async function Restaurants() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("restaurants");
  return (
    <>
      <Service path={PATH} name="Restaurant and cafe website design" type="Restaurant website design and development" />
      <Crumbs name="Restaurant and cafe websites" path={PATH} />
      <Top h="Websites for restaurants and cafes" p="People look at the food first. Your website shows it properly, with a menu your team can change and the way to your nearest outlet."><Want need={WEBSITE}>I want a website</Want></Top>
      <section className="tiles">
        <Tile top size="wd" tone="rose" pic={<Image className="corner" src="/home/shahi-durbar-menu.webp" alt="The menu on the Shahi Durbar website, with dessert categories in photos" width={1100} height={633} sizes="(max-width:820px) 100vw, 60vw" loading="eager" />} h="A menu made of photos" p="Eight dessert categories for Shahi Durbar. Their team changes the dishes and photos." act={<Go href="/work/shahi-durbar">See the project</Go>} />
        <Tile top size="na" kind="shop" tone="sky" pic={<Phone src="/home/shahi-durbar-stores-phone.webp" w={700} h={894} alt="Store locator with outlet addresses, timings and a directions button" />} h="Every outlet" p="People search by mall or city and tap for directions." />
        <Tile top size="na" kind="shop" tone="lime" pic={<Phone className="mid" src="/img/brite-phone.webp" w={460} h={995} alt="Brite Caterers website on a phone" />} h="Catering and parties" p="For Brite Caterers, the menu and the consultation button come first." />
        <Tile top size="wd" tone="sky" pic={<Frame name="shahi" alt="Shahi Durbar website on a computer, then on a phone" />} h="Many brands, one website" p="Shahi Durbar, Ice Cream Factory and Alice in Gelatoland share one place." />
      </section>

      <section>
        <div className="g4 head"><Rise>What guests look for</Rise></div>
        <Facts items={[
          ["What do you serve?", "A real menu they can read on a phone. No blurred PDF to pinch and zoom."],
          ["Where are you?", "The nearest outlet, today's timings and one button for directions."],
          ["Can I book or order?", "One tap to WhatsApp, a call or your ordering page."],
          ["Can you do my party?", "A short form for catering and events, sent straight to your team."],
        ]} />
      </section>

      <section className="tiles two">
        <Tile size="ha" tone="lime" pic={<Finder q="cafe near me" />} h="Be found on Google" p="A website works better when your Google listing is right too." act={<Go href="/seo-retainers">See how we help</Go>} />
        <Tile size="ha" tone="deep" pic={<Image className="fit" src="/home/example-review-page.webp" alt="SSRS review page for an example cafe" width={520} height={783} sizes="(max-width:820px) 80vw, 30vw" />} h="Google reviews" p="Guests scan a QR on the table and write about what they really ate." act={<Go href="/reviews">See SSRS</Go>} />
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

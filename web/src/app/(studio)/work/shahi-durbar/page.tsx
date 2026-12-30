import Image from "next/image";
import { Crumbs, Frame, Go, More, Phone, Rise, Start, Tile, Top } from "@/components/studio/parts";
import { WEBSITE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";

export const generateMetadata = () => pageMetadata("shahi");

// ponytail: a client quote and what they had before go here once Subhan sends them.
export default async function ShahiDurbar() {
  const { site: { ssLive } } = await pageCopy("shahi");
  return (
    <>
      <Crumbs name="Shahi Durbar" path="/work/shahi-durbar" />
      <Top h="One website for three dessert brands" p="Shahi Durbar, Ice Cream Factory and Alice in Gelatoland belong to one company in Mumbai. They needed one place for the menu, the outlets and anyone who wants to open a franchise."><Go href="https://shahidurbar.com">Open shahidurbar.com</Go></Top>
      <section className="tiles">
        <Tile top size="ha" kind="tall" tone="sky" pic={<Frame name="shahi" alt="The Shahi Durbar website on a computer, then on a phone" />} />
      </section>
      <section>
        <div className="g4 head"><Rise>What we built</Rise></div>
        <div className="tiles">
          <Tile size="wd" tone="rose" pic={<Image className="corner" src="/home/shahi-durbar-menu.webp" alt="The menu, with dessert categories in photos" width={1100} height={633} sizes="(max-width:820px) 100vw, 60vw" />} h="A menu they change themselves" p="Eight dessert categories, each with a photo. Their team changes the menu and photos from its own admin page." />
          <Tile size="na" kind="shop" tone="lime" pic={<Phone src="/home/shahi-durbar-stores-phone.webp" w={700} h={894} alt="The store locator, with outlet addresses and timings" />} h="A store locator" p="People search by mall, city or state and tap for directions." />
          <Tile size="na" kind="shop" tone="lilac" pic={<Phone src="/home/shahi-durbar-franchise-phone.webp" w={700} h={780} alt="The franchise section, comparing shop formats" />} h="Franchise enquiries" p="Shop formats to compare, and a form that sends the enquiry to WhatsApp." />
          <Tile size="wd" tone="sky" pic={<Image className="corner" src="/home/shahi-durbar-stores.webp" alt="The store locator on a computer, with a map" width={1000} height={461} sizes="(max-width:820px) 100vw, 60vw" />} h="A map of every outlet" p="Each one shows its address, timings and a button for directions." />
        </div>
      </section>
      <section className="g4">
        <h2 className="t2 half">In short</h2>
        <dl className="rows half">
          <div><dt>Client</dt><dd>Merchant Foods and Hospitality Pvt. Ltd.</dd></div>
          <div><dt>We made</dt><dd>The website and an admin page for their team</dd></div>
          <div><dt>More work</dt><dd><More href="/work">See everything we made</More></dd></div>
        </dl>
      </section>
      <Start ssLive={ssLive} need={WEBSITE} />
    </>
  );
}

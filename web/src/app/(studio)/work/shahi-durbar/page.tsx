import Image from "next/image";
import Ask from "@/components/studio/Ask";
import { More } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageMetadata } from "@/lib/pages";

export const generateMetadata = () => pageMetadata("shahi");

const PARTS = [
  { pic: "menu", w: 1100, h: 633, ph: 903, alt: "The menu on the Shahi Durbar website, with dessert categories in photos", t: "A menu they change themselves", p: "Eight dessert categories, each with a photo. Their team changes the menu and photos from its own admin page." },
  { pic: "stores", w: 1000, h: 461, ph: 894, alt: "The store locator on the Shahi Durbar website, with outlet addresses and timings", t: "A store locator", p: "People search by mall, city or state. Each outlet shows its address, timings and a button for directions." },
  { pic: "franchise", w: 1000, h: 461, ph: 780, alt: "The franchise section, comparing shop formats by space and money needed", t: "Franchise enquiries", p: "Three shop formats to compare, with the space and money each one needs. The form sends the enquiry to WhatsApp." },
];

// ponytail: a client quote and what they had before go here once Subhan sends them.
export default function ShahiDurbar() {
  return (
    <main className={s.wrap}>
      <section className={s.lead}>
        <More href="/work">All work</More>
        <h1>One website for three dessert brands</h1>
        <p className={s.sub}>Shahi Durbar, Ice Cream Factory and Alice in Gelatoland belong to one company in Mumbai.</p>
        <dl className={s.info}>
          <div><dt>Client</dt><dd>Merchant Foods and Hospitality Pvt. Ltd.</dd></div>
          <div><dt>We built</dt><dd>The website and an admin page for their team</dd></div>
          <div><dt>Live at</dt><dd><a href="https://shahidurbar.com">shahidurbar.com</a></dd></div>
        </dl>
      </section>

      <section className={s.show}>
        <div className={s.laptop}><Image src="/home/shahi-durbar-computer.webp" alt="The Shahi Durbar website, with desserts from its three brands" width={1200} height={980} sizes="(min-width: 1024px) 860px, 100vw" loading="eager" /></div>
        <div className={s.phone}><Image src="/home/shahi-durbar-phone.webp" alt="The Shahi Durbar website on a phone" width={560} height={1120} sizes="240px" loading="eager" /></div>
      </section>

      <section className={s.need}>
        <h2 className={s.h2s}>What they needed</h2>
        <p>One place for the menu, the outlets and anyone who wants to open a franchise.</p>
      </section>

      <section>
        <h2 className={s.h2}>What we built</h2>
        <div className={s.parts}>
          {PARTS.map((x) => (
            <article key={x.pic}>
              <div className={s.shot}>
                <Image className={s.wide} src={`/home/shahi-durbar-${x.pic}.webp`} alt={x.alt} width={x.w} height={x.h} sizes="780px" />
                <Image className={s.narrow} src={`/home/shahi-durbar-${x.pic}-phone.webp`} alt={x.alt} width={700} height={x.ph} sizes="(min-width: 768px) 240px, 100vw" />
              </div>
              <div className={s.partText}><h3>{x.t}</h3><p>{x.p}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className={s.next}><p>More work</p><More href="/work">See the software we built</More></section>

      <Ask h="Need a website like this?" p="Tell us what it should do and we will send a written quote." />
    </main>
  );
}

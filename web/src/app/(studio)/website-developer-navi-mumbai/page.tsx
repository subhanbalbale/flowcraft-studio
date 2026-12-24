import Image from "next/image";
import type { ReactNode } from "react";
import Ask from "@/components/studio/Ask";
import Faq from "@/components/studio/Faq";
import { A, JsonLd, More, Tag } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { READY_URL } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER_ID, SITE_URL } from "@/lib/site";

const PATH = "/website-developer-navi-mumbai";
const AREAS = ["Ulwe", "Vashi", "Nerul", "Seawoods", "Kharghar", "CBD Belapur", "Panvel", "Airoli"];
const DESIGNS = ["Energy", "Luxury", "Premium"];

export const generateMetadata = () => pageMetadata("websites");

function Way({ tone, h, price, p, rows, children }: { tone: string; h: string; price: string; p: string; rows: [string, string][]; children: ReactNode }) {
  return (
    <article className={`${s.way} ${tone}`}>
      <h3>{h}</h3>
      <p className={s.big}>{price}</p>
      <p>{p}</p>
      <dl>{rows.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
      {children}
    </article>
  );
}

export default async function Websites() {
  const { site: { price }, faqTitle, faqs } = await pageCopy("websites");
  return (
    <main className={s.wrap}>
      <JsonLd data={{
        "@type": "Service",
        "@id": `${SITE_URL}${PATH}#service`,
        name: "Website and online store development in Navi Mumbai",
        serviceType: "Website, online store and web application development",
        provider: { "@id": FOUNDER_ID },
        brand: { "@id": `${SITE_URL}/#organization` },
        areaServed: [{ "@type": "City", name: "Navi Mumbai" }, ...AREAS.map((name) => ({ "@type": "Place", name }))],
        offers: [
          { "@type": "Offer", name: "MySiteMaker ready website", price: String(price.mysitemakerNum), priceCurrency: "INR", url: "https://mysitemaker.in" },
          { "@type": "Offer", name: "Custom website, online store or web app", description: "Written quote" },
        ],
      }} />
      <JsonLd data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "Websites", item: `${SITE_URL}${PATH}` },
        ],
      }} />

      <section className={s.lead}>
        <h1>Websites for local businesses in Navi Mumbai</h1>
        <p className={s.sub}>Make a ready one yourself today, or have one designed for you by Subhan Balbale, a web developer in Ulwe.</p>
        <div className={s.leadBtns}><a className={s.btn} href={READY_URL}>Make it on MySiteMaker</a><a className={`${s.btn} ${s.soft}`} href="#ways">Compare the two ways</a></div>
      </section>

      {/* The design buttons are radio inputs and CSS, so they work without JavaScript. */}
      <section className={s.try}>
        <div>
          <h2 className={s.h2s}>Scroll an example website</h2>
          <p>This is one bakery in three ready designs. Tap a design, then scroll.</p>
          <fieldset className={s.pick} aria-label="Choose a design">
            {DESIGNS.map((d, i) => <label key={d}><input type="radio" name="design" className={s[`t${i + 1}`]} defaultChecked={i === 0} />{d}</label>)}
          </fieldset>
        </div>
        <div className={s.view}>
          <div className={s.scroll} tabIndex={0} role="region" aria-label="Example bakery website. Scroll to see more of it.">
            {DESIGNS.map((d, i) => (
              <div key={d} className={s[`i${i + 1}`]}>
                <Image className={s.wide} src={`/home/bakery-${d.toLowerCase()}-computer.webp`} alt={`An example bakery website in the ${d} design`} width={1200} height={2700} sizes="800px" />
                <Image className={s.narrow} src={`/home/bakery-${d.toLowerCase()}-phone.webp`} alt={`An example bakery website in the ${d} design, on a phone`} width={624} height={4300} sizes="300px" />
              </div>
            ))}
          </div>
          <Tag>Example bakery</Tag>
        </div>
      </section>

      <section id="ways">
        <h2 className={`${s.h2} ${s.mid}`}>Ready, or designed for you?</h2>
        <div className={s.ways}>
          <Way tone={s.yellow} h="A ready website" price={price.mysitemakerLine.replace(" until ", " once until ")} p="You make it yourself on MySiteMaker. It is free to try, and you pay only when you want it live." rows={[
            ["Good for", "Shops, salons and clinics that need services, prices, timings, WhatsApp and directions"],
            ["Design", "Pick from 6 designs, for 20 kinds of business"],
            ["Time", "About an hour to make. Live within 6 working hours of payment"],
            ["Hosting", "Included, no monthly fee"],
          ]}><a className={s.btn} href={READY_URL}>Make it on MySiteMaker</a></Way>
          <Way tone={s.sky} h="A website designed for you" price="Written quote" p="We design it and build it. You pay half to start and half when it is ready to go live." rows={[
            ["Good for", "Online stores, bookings, more than one brand, or a menu your team edits"],
            ["Design", "Made for your business, page by page"],
            ["Time", "We agree a date with you before we start"],
            ["You own", "The web address and the code"],
          ]}><A className={s.btn} href="/#start">Get a written quote</A></Way>
        </div>
      </section>

      <section className={s.project}>
        <div className={s.projectText}>
          <p className={s.kicker}>Designed for a client</p>
          <h2>Shahi Durbar</h2>
          <p>Three dessert brands share one site, with a menu their own team can edit.</p>
          <div className={s.btns}><A className={s.btn} href="/work/shahi-durbar">Read the project</A><More href="https://shahidurbar.com">See the live site</More></div>
        </div>
        <div className={s.projectPic}>
          <div className={s.laptop}><Image src="/home/shahi-durbar-computer.webp" alt="The Shahi Durbar website, with desserts from its three brands" width={1200} height={980} sizes="(min-width: 1024px) 720px, 100vw" /></div>
          <div className={s.phone}><Image src="/home/shahi-durbar-phone.webp" alt="The Shahi Durbar website on a phone" width={560} height={1120} sizes="186px" /></div>
        </div>
      </section>

      <section className={s.need}>
        <h2 className={s.h2s}>Where we work</h2>
        <p>We are in Ulwe and work with businesses in Vashi, Nerul, Seawoods, Kharghar, CBD Belapur, Panvel and Airoli. For the rest of India, we do everything on WhatsApp and calls.</p>
      </section>

      <Faq title={faqTitle} faqs={faqs} />

      <Ask h="Not sure which one you need?" p="Tell us about your business and we will tell you if a ready website is enough." />
    </main>
  );
}

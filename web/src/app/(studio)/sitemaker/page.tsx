import Image from "next/image";
import Faq from "@/components/studio/Faq";
import { Crumbs, JsonLd, More } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { READY_URL } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { LINKS, SITE_URL } from "@/lib/site";

const PATH = "/sitemaker";

export const generateMetadata = () => pageMetadata("sitemaker");

export default async function MySiteMaker() {
  const { site: { price }, faqTitle, faqs } = await pageCopy("sitemaker");
  const make = <a className={s.btn} href={READY_URL}>Make my website</a>;
  return (
    <main className={s.wrap}>
      <JsonLd data={{
        "@type": "Product",
        "@id": `${SITE_URL}/#mysitemaker`,
        name: "MySiteMaker",
        description: "Ready one-page websites for 20 kinds of Indian shop, with six designs, a preview before payment and hosting included.",
        url: `${LINKS.mysitemaker}/`,
        image: `${SITE_URL}/home/mysitemaker-designs.webp`,
        brand: { "@type": "Brand", name: "MySiteMaker" },
        manufacturer: { "@id": `${SITE_URL}/#organization` },
        offers: { "@type": "Offer", price: String(price.mysitemakerNum), priceCurrency: "INR", availability: "https://schema.org/InStock", url: `${LINKS.mysitemaker}/pricing` },
      }} />
      <Crumbs name="MySiteMaker" path={PATH} />

      <section className={s.lead}>
        <h1>A ready website for your shop</h1>
        <p className={s.sub}>Pick a design on MySiteMaker, type in your details and see your finished website on your phone. Pay once, only if you like it.</p>
        <div className={s.leadBtns}>{make}</div>
      </section>

      <section>
        <div className={s.mmShow}>
          <div className={s.mmRow} tabIndex={0} role="group" aria-label="One example bakery in three designs">
            {["Luxury", "Premium", "Energy"].map((d, i) => (
              <figure key={d}><figcaption>{d}</figcaption><div className={s.mmPhone}><Image src={`/home/bakery-${d.toLowerCase()}-top.webp`} alt={`Example bakery website in the ${d} design`} width={624} height={1280} sizes="(min-width: 1024px) 270px, 206px" loading={i ? "lazy" : "eager"} fetchPriority={i ? "auto" : "high"} /></div></figure>
            ))}
          </div>
        </div>
        <p className={s.mmCap}>One example bakery in three of the six designs. You can change the design later, even when your website is live.</p>
      </section>

      <section className={s.mmPay}>
        <div>
          <h2 className={s.h2s}>Pay once</h2>
          <b>{price.mysitemaker}</b>
          {price.mysitemakerUntil && <p>Until {price.mysitemakerUntil}. After that it is {price.mysitemakerRegular}.</p>}
          {make}
        </div>
        <ul>
          <li>Hosting and a yourname.mysitemaker.in address are included.</li>
          <li>There is no monthly fee and no renewal.</li>
          <li>It is live within 6 working hours of your payment.</li>
          <li>Your own address, like myshop.in, is extra. You pay the company that sells it, usually ₹800 to ₹1,500 a year.</li>
        </ul>
      </section>

      <section className={s.mmFit}>
        <div className={s.yellow}><h2>This is enough if</h2><ul><li>You want people to see your shop, prices and timings.</li><li>You want them to call or message you on WhatsApp.</li><li>One page is enough.</li></ul></div>
        <div><h2>Ask us for a custom website if</h2><ul><li>You want to sell online or take bookings.</li><li>You need more pages or a login.</li><li>You want a design nobody else has.</li></ul><More href="/website-developer-navi-mumbai">See custom websites</More></div>
      </section>

      <Faq title={faqTitle} faqs={faqs} />
    </main>
  );
}

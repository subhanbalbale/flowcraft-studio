import type { Metadata } from "next";
import Image from "next/image";
import { A, More, Next } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { READY_URL } from "@/lib/leadOptions";
import { getSite } from "@/lib/settings";
import { HOURS, LINKS, reportLink, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "All links",
  description: "Every FlowCraft Studio product and profile in one place.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/links" },
};

export default async function Links() {
  const { price, ssLive } = await getSite();
  const links = [
    ["Message us on WhatsApp", HOURS, whatsapp("Hi Subhan, I came from your Instagram."), s.green],
    ["Make a website for your shop", price.mysitemakerUntil ? `${price.mysitemaker} once until ${price.mysitemakerUntil}` : `${price.mysitemaker} once`, READY_URL, s.yellow],
    ["Get a free report on your Google listing", "A score out of 100, from Star Scanner", reportLink(ssLive), s.sky],
    ["Get more Google reviews", "A QR for your counter", "/reviews", s.pink],
    ["See our work", "A client website and our own software", "/work", s.lilac],
    ["Stands and cards you can tap", "Written quote", "/nfc", s.lkPale],
  ];
  return (
    <main className={s.wrap}>
      <section className={s.lkBox}>
        <Image src="/art/star.svg" alt="" width={120} height={129} loading="eager" />
        <h1>FlowCraft Studio</h1>
        <p>Websites, Google reviews and software for your business. Made by Subhan Balbale in Navi Mumbai.</p>
        <ul>{links.map(([t, p, href, tone]) => <li key={t}><A href={href} className={tone}><span>{t}<small>{p}</small></span><Next /></A></li>)}</ul>
        <div className={s.lkOut}><More href={LINKS.instagramStudio}>Instagram</More><More href={LINKS.linkedin}>LinkedIn</More><More href={LINKS.github}>GitHub</More><More href="/about">About Subhan</More></div>
      </section>
    </main>
  );
}

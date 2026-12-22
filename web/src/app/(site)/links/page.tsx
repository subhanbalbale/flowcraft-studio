import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "@/components/Icons";
import { LINKS, PLACE, whatsapp } from "@/lib/site";
import { getSite } from "@/lib/settings";

export const metadata: Metadata = {
  title: "All links",
  description: "Every FlowCraft Studio product and profile in one place.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/links" },
};


export default async function Page() {
  const { price: PRICE, ssLive } = await getSite();
  const L: [string, string][] = [
    ["WhatsApp Subhan", whatsapp("Hi Subhan, I came from your Instagram.")],
    ["Start a project", "/#start"],
    [`MySiteMaker: a website for ${PRICE.mysitemaker} once`, LINKS.mysitemaker],
    ["Smart Review System", "/reviews"],
    [`Star Scanner${ssLive ? ", free Google listing score" : " (launching soon)"}`, "/starscanner"],
    ["Local SEO with Super-SPA", "/seo-retainers"],
    ["NFC review stands and cards", "/nfc"],
    ["About Subhan Balbale", "/about"],
    ["LinkedIn", LINKS.linkedin],
    ["GitHub", LINKS.github],
  ];
  return (
    <main className="sec"><div className="wrap" style={{ textAlign: "center" }}>
      <h1 className="h2"><span className="b">FlowCraft Studio</span></h1>
      <p className="slead" style={{ margin: "14px auto 0" }}>Subhan Balbale · {PLACE}</p>
      <div className="linkl">
        {L.map(([t, h]) => h.startsWith("/")
          ? <Link key={t} href={h}>{t}<ArrowUpRight /></Link>
          : <a key={t} href={h}>{t}<ArrowUpRight /></a>)}
      </div>
    </div></main>
  );
}

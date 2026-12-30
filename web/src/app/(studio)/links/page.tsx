import type { Metadata } from "next";
import { A, More } from "@/components/studio/parts";
import { getSite } from "@/lib/settings";
import { HOURS, LINKS, reportLink, whatsapp } from "@/lib/site";

export const metadata: Metadata = {
  title: "All links",
  description: "Every FlowCraft Studio product and profile in one place.",
  robots: { index: false, follow: true },
  alternates: { canonical: "/links" },
};

export default async function Links() {
  const { ssLive } = await getSite();
  const links = [
    ["See our work", "Websites and our own software", "/work", "sky"],
    ["Tell us what you need", "Three quick questions", "/contact", "pink"],
    ["Make your own website", "See it finished before you decide", `${LINKS.mysitemaker}/templates`, "blue"],
    ["Get a free report on your Google listing", "A score out of 100, from Star Scanner", reportLink(ssLive), "lime"],
    ["Get more Google reviews", "A QR for your counter", "/reviews", "rose"],
    ["Message us on WhatsApp", HOURS, whatsapp("Hi Subhan, I came from your Instagram."), "lilac"],
  ];
  return (
    <section className="ln2">
      <h1 className="t2">FlowCraft Studio</h1>
      <p>We design websites and build software. Made by Subhan Balbale in Navi Mumbai.</p>
      <ul>{links.map(([t, p, href, tone]) => <li key={t}><A href={href} className={tone}><span className="t4">{t}</span><small>{p}</small></A></li>)}</ul>
      <div className="out"><More href={LINKS.instagramStudio}>Instagram</More><More href={LINKS.linkedin}>LinkedIn</More><More href={LINKS.github}>GitHub</More><More href="/about">About Subhan</More></div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { whatsapp } from "@/lib/site";
import { Footer, Header } from "@/components/Chrome";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const L: [string, string][] = [
  ["Home", "/"],
  ["Websites and online stores", "/website-developer-navi-mumbai"],
  ["MySiteMaker", "/sitemaker"],
  ["Local SEO", "/seo-retainers"],
  ["Smart Review System", "/reviews"],
  ["Custom software", "/custom-software"],
];

export default function NotFound() {
  return (
    <>
    <Header />
    <main className="nf"><div>
      <p className="big404">404</p>
      <h1 className="h2" style={{ marginTop: 10 }}><span className="b">This page</span> <span className="l">is not here.</span></h1>
      <p className="slead" style={{ margin: "16px auto 0" }}>The link may be old or mistyped. Try one of these, or <a href={whatsapp("Hi Subhan, a link on your site did not work.")} style={{ color: "var(--acc)", fontWeight: 700 }}>message Subhan</a> and he will point you to it.</p>
      <div className="linkl">{L.map(([t, h]) => <Link key={h} href={h}>{t} →</Link>)}</div>
    </div></main>
    <Footer />
    </>
  );
}

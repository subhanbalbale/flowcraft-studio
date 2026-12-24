import type { Metadata } from "next";
import { StudioFooter, StudioHeader } from "@/components/studio/Chrome";
import { More, Shell, WaButton } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

const L: [string, string][] = [
  ["Home", "/"],
  ["Websites", "/website-developer-navi-mumbai"],
  ["Google growth", "/seo-retainers"],
  ["Google reviews", "/reviews"],
  ["Software", "/custom-software"],
];

export default function NotFound() {
  return (
    <Shell>
      <StudioHeader />
      <main className={s.nf}>
        <h1 className={s.h2}>This page is not here</h1>
        <p>The link may be old or mistyped. Try one of these, or message us and we will point you to it.</p>
        <div>{L.map(([t, h]) => <More key={h} href={h}>{t}</More>)}</div>
        <WaButton />
      </main>
      <StudioFooter />
    </Shell>
  );
}

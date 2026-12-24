import Image from "next/image";
import type { ReactNode } from "react";
import { LINKS, REPORT_URL, whatsapp } from "@/lib/site";
import { More, Tag } from "./parts";
import s from "./studio.module.css";

/// The software shelf, shared by Home, Work and Software.

export function Product({ name, body, href, link, label, short, children }: { name: string; body: string; href: string; link: string; label: string; short: string; children: ReactNode }) {
  return (
    <article className={s.product}>
      <div className={s.shelf}><div className={s.thumb}>{children}</div><p>{short}</p></div>
      <div className={s.productText}>
        <Tag className={s.wide}>{label}</Tag>
        <h3>{name}</h3>
        <p>{body}</p>
        <More href={href}>{link}</More>
      </div>
    </article>
  );
}

/// A drawn sample of the monthly report. Inline, because its words use the site's own typeface.
export function SampleReport() {
  const line = (x: number, y: number, w: number) => <rect key={`${x}${y}`} x={x} y={y} width={w} height="11" rx="5.5" fill="#D8D2E6" />;
  return (
    <svg className={s.sheet} viewBox="0 0 236 330" role="img" aria-label="Drawing of a sample monthly report: what was fixed and what is next">
      <rect width="236" height="340" rx="18" fill="#fff" />
      <path d="M0 54V18A18 18 0 0 1 18 0h200a18 18 0 0 1 18 18v36z" fill="#46AEFF" />
      <text x="22" y="34" fontSize="20">This month</text>
      <text x="22" y="84" fontSize="17">Fixed</text>
      {[132, 104, 146].map((w, i) => <g key={w}><circle cx="35" cy={108 + i * 34} r="12" fill="#16B26B" /><path d={`M29.5 ${108.5 + i * 34}l3.5 3.5 7-8`} fill="none" stroke="#fff" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />{line(58, 103 + i * 34, w)}</g>)}
      <text x="22" y="226" fontSize="17">Next</text>
      {[120, 140, 96].map((w, i) => <g key={w}><circle cx="35" cy={250 + i * 34} r="10" fill="#fff" stroke="#46AEFF" strokeWidth="4" />{line(58, 245 + i * 34, w)}</g>)}
    </svg>
  );
}

export const MySiteMakerCard = () => (
  <Product name="MySiteMaker" body="A ready website for your trade. Pick a design and see it with your name on it." href={LINKS.mysitemaker} link="See it live" label="Example bakery" short="Example">
    <div className={`${s.phone} ${s.wide}`}><Image src="/home/mysitemaker-designs.webp" alt="MySiteMaker showing one example bakery in several designs" width={585} height={900} sizes="236px" /></div>
    <Image className={s.narrow} src="/home/mysitemaker-example.webp" alt="An example bakery website made with MySiteMaker" width={544} height={351} sizes="200px" />
  </Product>
);

export const StarScannerCard = ({ live }: { live: boolean }) => (
  <Product name="Star Scanner" body="Check your Google listing, and collect reviews with a QR." href={live ? REPORT_URL : "/starscanner"} link="Get my free report" label="Example numbers" short="Example">
    <Image className={s.scan} src="/home/star-scanner-example-scan.webp" alt="An example Star Scanner listing scan with a score of 62 out of 100" width={460} height={741} sizes="(min-width: 1024px) 236px, 60vw" />
  </Product>
);

export const SuperSpaCard = () => (
  <Product name="Super-SPA" body="The tool behind our Google growth work. It lists what to fix first." href="/seo-retainers" link="See a sample report" label="Sample report" short="Sample">
    <SampleReport />
  </Product>
);

export const LeadsFlowRow = ({ live }: { live: boolean }) => (
  <div className={s.lfp}>
    <h3>LeadsFlowPro</h3>
    <span className={s.status}>{live ? "Invite only" : "Under maintenance"}</span>
    <p>Finds businesses on Google Maps that have no website yet.</p>
    <More href={whatsapp(live ? "Hi Subhan, I would like to try LeadsFlowPro." : "Hi Subhan, please tell me when LeadsFlowPro is back.")}>{live ? "Ask for an invite" : "Tell me when it is back"}</More>
  </div>
);

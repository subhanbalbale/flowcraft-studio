import Image from "next/image";
import { FOUNDER, PLACE, PORTRAIT, STUDIO } from "@/lib/site";
import { More } from "./parts";

/// Subhan's portrait, or the logo mark until the photo is here.
export const Portrait = () => (
  <div className="ps">{PORTRAIT ? <Image src={PORTRAIT} alt={`${FOUNDER}, founder of ${STUDIO}`} width={1000} height={1250} sizes="(max-width:820px) 100vw, 24vw" /> : <Image className="mk" src="/logo.svg" alt="" width={436} height={400} />}</div>
);

export const Subhan = () => (
  <section className="me g4" id="subhan">
    <Portrait />
    <div className="tx">
      <h2 className="t1">I design it, I build it, and I am the person who replies to you.</h2>
      <div><p className="t4">{FOUNDER}</p><p>I started FlowCraft Studio in {PLACE}. I made MySiteMaker, Star Scanner and Super-SPA. I never buy reviews, and I never promise first place on Google, because nobody can.</p><More href="/about">More about Subhan</More></div>
    </div>
  </section>
);

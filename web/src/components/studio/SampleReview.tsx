"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import s from "./studio.module.css";

/// The customer's review steps, to try on the Google reviews page. An example
/// cafe; nothing is sent or saved. It follows Star Scanner's own rule: a low
/// star opens a private message to the owner, and every star keeps the Google link.

type View = "rate" | "choose" | "pick" | "draft" | "posted" | "own" | "low" | "sent";

const STEPS = [
  ["Scan the QR", "It stands where people pay. There is no app to install."],
  ["Tap a star", "Then they can pick what they had."],
  ["Change the words", "A short review is ready. They can edit every word."],
  ["Post it on Google", "They paste it and post from their own account."],
];
const STEP_OF: Record<View, number> = { rate: 1, choose: 1, pick: 1, low: 1, sent: 1, draft: 2, posted: 3, own: 3 };

const ITEMS = ["Masala chai", "Cold coffee", "Vada pav", "Sandwich", "Cake slice"];
/// Each draft with what the customer picked, then without.
const DRAFTS: [(had: string) => string, string][] = [
  [(h) => `Had the ${h} at Sunrise Cafe today. Good taste and quick service. I will come again.`, "Stopped at Sunrise Cafe today. Quick service and a clean place. I will come again."],
  [(h) => `Sunrise Cafe is a nice place for a short break. I tried the ${h} and liked it. The staff were polite.`, "Sunrise Cafe is a nice place for a short break. The staff were polite and the food came fast."],
  [(h) => `If you go to Sunrise Cafe, try the ${h}. Fair price, and I did not wait long.`, "Good food at a fair price at Sunrise Cafe. I did not wait long."],
];

const Star = () => <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" /></svg>;
const Under = ({ children, onClick }: { children: string; onClick: () => void }) => <button type="button" className={s.rvLink} onClick={onClick}>{children}</button>;
const Done = ({ title, children }: { title: string; children: ReactNode }) => (
  <div className={s.rvDone}>
    <svg width="52" height="52" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="26" fill="#16B26B" /><path d="M15 27l8 8 14-16" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" /></svg>
    <h4>{title}</h4>
    <p>{children}</p>
  </div>
);

export default function SampleReview() {
  const [view, setView] = useState<View>("rate");
  const [star, setStar] = useState(0);
  const [had, setHad] = useState<string[]>([]);
  const [wording, setWording] = useState(0);
  const card = useRef<HTMLDivElement>(null);
  const moved = useRef(false);

  // The button that was tapped is gone after a step, so the keyboard moves to the new one.
  useEffect(() => { if (moved.current) card.current!.focus({ preventScroll: true }); }, [view]);
  const go = (next: View) => { moved.current = true; setView(next); };
  const rate = (n: number) => { setStar(n); go(n > 3 ? "choose" : "low"); };
  const again = () => { setStar(0); setHad([]); go("rate"); };

  const main = (text: string, next: View) => <button type="button" className={s.rvGo} onClick={() => go(next)}>{text}</button>;
  const google = <Under onClick={() => go("own")}>Write a review on Google</Under>;
  const stars = <div className={s.rvGot} role="img" aria-label={`${star} of 5 stars`}>{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= star ? s.rvOn : undefined}><Star /></i>)}</div>;

  const items = had.map((i) => i.toLowerCase());
  const list = items.length > 1 ? `${items.slice(0, -1).join(", ")} and ${items.at(-1)}` : items[0];
  const [withItems, plain] = DRAFTS[wording % DRAFTS.length];

  const VIEWS: Record<View, ReactNode> = {
    rate: <>
      <h4>How was your visit?</h4>
      <p>Tap a star</p>
      <div className={s.rvStars}>{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" aria-label={`${n} star${n > 1 ? "s" : ""}`} onClick={() => rate(n)}><Star /></button>)}</div>
      <div className={s.rvOwn}><p>Prefer your own words?</p>{google}</div>
    </>,
    choose: <>
      {stars}
      <h4>How do you want to write it?</h4>
      <button type="button" className={s.rvPick} onClick={() => go("pick")}>Say what I had<span>Tap a few things first</span></button>
      <button type="button" className={s.rvPick} onClick={() => go("draft")}>Just write one for me<span>You can still edit it</span></button>
      <div className={s.rvGap} />
    </>,
    pick: <>
      {stars}
      <h4>What did you have?</h4>
      <div className={s.rvChips}>{ITEMS.map((i) => <button key={i} type="button" aria-pressed={had.includes(i)} onClick={() => setHad(had.includes(i) ? had.filter((x) => x !== i) : [...had, i])}>{i}</button>)}</div>
      {main("Write my review", "draft")}
    </>,
    draft: <>
      {stars}
      <h4><label htmlFor="sample-review">Your review. Change any word.</label></h4>
      <textarea key={wording} id="sample-review" defaultValue={list ? withItems(list) : plain} />
      <Under onClick={() => setWording(wording + 1)}>New wording</Under>
      {main("Copy and open Google", "posted")}
    </>,
    posted: <Done title="Now Google opens">The customer pastes the review and posts it from their own account.</Done>,
    own: <Done title="Now Google opens">The customer writes the review in their own words. This link is here for every customer.</Done>,
    low: <>
      {stars}
      <h4><label htmlFor="sample-note">Tell the owner directly</label></h4>
      <textarea className={s.rvLow} id="sample-note" placeholder="What went wrong?" />
      {main("Send to the owner", "sent")}
      <div className={s.rvOwn}><p>You can also post in public.</p>{google}</div>
    </>,
    sent: <>
      <Done title="The owner has it">On the real page, this message reaches the owner at once.</Done>
      <div className={s.rvOwn}>{google}</div>
    </>,
  };

  return (
    <>
      <div className={s.rvScene}>
        <Image className={s.rvStand} src="/art/qr-stand.svg" alt="" width={336} height={440} />
        <div className={s.rvPhone}>
          <h3>Sunrise Cafe</h3>
          <div className={s.rvCard} ref={card} tabIndex={-1} role="group" aria-label="Sample review page">
            <div key={view} className={s.rvView}>
              {VIEWS[view]}
              {view !== "rate" && <Under onClick={again}>Try another star</Under>}
            </div>
          </div>
          <p className={s.rvEx}>Example cafe. Nothing is posted or saved.</p>
        </div>
      </div>
      <ol className={s.rvSteps}>
        {STEPS.map(([h, p], i) => <li key={h} aria-current={i === STEP_OF[view] ? "step" : undefined}><i>{i + 1}</i><div><h3>{h}</h3><p>{p}</p></div></li>)}
      </ol>
    </>
  );
}

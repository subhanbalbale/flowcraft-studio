"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import LeadForm from "./LeadForm";

/// The parts of the public pages that move or answer a tap.

const calm = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

/// Opens pictures and headings as they come into view. The script in the root
/// layout adds `mv` before the first paint, so without JavaScript nothing hides.
export function Arrive() {
  const path = usePathname();
  useEffect(() => {
    document.documentElement.dataset.live = "1";
    const io = new IntersectionObserver((all) => all.forEach((x) => { if (x.isIntersecting) { x.target.classList.add("in1"); io.unobserve(x.target); } }), { rootMargin: "0px 0px -12% 0px" });
    document.querySelectorAll("[data-in]:not(.in1)").forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [path]);
  return null;
}

/// The big sentence that darkens word by word while scrolling.
export function Darken({ text }: { text: string }) {
  const h = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (calm()) return;
    const el = h.current!, words = [...el.querySelectorAll("span")];
    const draw = () => {
      const r = el.getBoundingClientRect(), p = (innerHeight * 0.88 - r.top) / (innerHeight * 0.42 + r.height * 0.5);
      words.forEach((w, i) => w.classList.toggle("on", i < p * words.length));
    };
    draw();
    addEventListener("scroll", draw, { passive: true });
    addEventListener("resize", draw);
    return () => { removeEventListener("scroll", draw); removeEventListener("resize", draw); };
  }, []);
  return <h1 className="t2" ref={h}>{text.split(" ").map((w, i) => <span key={i}>{w} </span>)}</h1>;
}

const WHOLE = "/film/computer-1", TALL = "/film/phone-1";
/// The still picture is the film at this moment, and the film starts here, so nothing jumps.
const FIRST = 1.5;

/// The opening film: always whole on the screen. A canvas fills the space beside
/// it with the film's own edge colours.
export function Film() {
  const video = useRef<HTMLVideoElement>(null), canvas = useRef<HTMLCanvasElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = video.current!, c = canvas.current!, cx = c.getContext("2d")!, tall = matchMedia("(max-width:820px) and (orientation:portrait)");
    let frame = 0;
    // ponytail: 7 to 12.8 s is the software scene, the only one with a gap at its edge. New cut of the film = check these two times.
    const edge = () => {
      const w = v.videoWidth, h = v.videoHeight, W = c.clientWidth, z = v.clientWidth, side = (W - z) / 2;
      if (c.width !== W) c.width = W;
      cx.clearRect(0, 0, W, 720);
      if (!w || side < 2 || v.readyState < 2) return;
      const k = v.currentTime > 7 && v.currentTime < 12.8 ? 0 : 0.018, x = Math.max(3, Math.round(w * k)), o = side + z * k;
      cx.drawImage(v, x, 0, 1, h, 0, 0, o, 720);
      cx.drawImage(v, w - 1 - x, 0, 1, h, W - o, 0, o, 720);
    };
    const tick = () => { if (!v.paused) edge(); frame = requestAnimationFrame(tick); };
    const load = () => { v.src = `${tall.matches ? TALL : WHOLE}.mp4`; v.addEventListener("loadedmetadata", () => { v.currentTime = FIRST; }, { once: true }); v.play().catch(() => {}); };
    const saver = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData;
    const state = () => setOn(!v.paused);
    v.muted = true;
    v.addEventListener("play", state);
    v.addEventListener("pause", state);
    if (calm() || saver) { v.preload = "none"; v.src = `${tall.matches ? TALL : WHOLE}.mp4`; } else load();
    tall.addEventListener("change", load);
    tick();
    return () => { cancelAnimationFrame(frame); tall.removeEventListener("change", load); v.removeEventListener("play", state); v.removeEventListener("pause", state); };
  }, []);
  return (
    <div className="vid">
      <canvas ref={canvas} width="2" height="720" aria-hidden="true" />
      <picture>
        <source media="(max-width:820px) and (orientation:portrait)" srcSet={`${TALL}.webp`} />
        <img src={`${WHOLE}.webp`} alt="" fetchPriority="high" />
      </picture>
      <video ref={video} muted loop playsInline aria-label="A short film of our websites, software, products and clients" />
      <button type="button" className={on ? undefined : "on"} aria-label={on ? "Pause the film" : "Play the film"} onClick={() => { const v = video.current!; if (v.paused) v.play(); else v.pause(); }}>
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d={on ? "M2 1h4v14H2zM10 1h4v14h-4z" : "M3 1l12 7-12 7z"} /></svg>
      </button>
    </div>
  );
}

/// The form in a window. Any link with data-need opens it on the second question.
/// Without JavaScript those links go to the form at the end of the page.
export function LeadDialog({ ssLive }: { ssLive: boolean }) {
  const box = useRef<HTMLDialogElement>(null);
  const [ask, setAsk] = useState({ need: "", n: 0 });
  useEffect(() => {
    const open = (e: MouseEvent) => {
      const b = (e.target as Element).closest?.<HTMLElement>("[data-need]");
      if (!b || e.ctrlKey || e.metaKey) return;
      e.preventDefault();
      setAsk((a) => ({ need: b.dataset.need!, n: a.n + 1 }));
    };
    document.addEventListener("click", open);
    return () => document.removeEventListener("click", open);
  }, []);
  useEffect(() => {
    if (!ask.n) return;
    if (!box.current!.open) box.current!.showModal();
    box.current!.querySelector("h3")?.focus();
  }, [ask]);
  return (
    <dialog ref={box} aria-label="Tell us what you need" onClick={(e) => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
      <button type="button" className="x" aria-label="Close" onClick={() => box.current!.close()}>×</button>
      {ask.n > 0 && <LeadForm key={ask.n} ssLive={ssLive} start={ask.need} />}
    </dialog>
  );
}

/// Buttons that swap what is shown below them. `auto` changes by itself until someone taps.
export function Tabs({ label, tabs, auto = false, className = "" }: { label: string; tabs: [string, ReactNode][]; auto?: boolean; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const [held, setHeld] = useState(!auto);
  useEffect(() => {
    if (held || calm()) return;
    const t = setInterval(() => { const r = box.current!.getBoundingClientRect(); if (r.top < innerHeight && r.bottom > 0) setAt((i) => (i + 1) % tabs.length); }, 4200);
    return () => clearInterval(t);
  }, [held, tabs.length]);
  return (
    <div ref={box} className={className}>
      <div className="tabs" role="group" aria-label={label}>{tabs.map(([t], i) => <button key={t} type="button" aria-pressed={i === at} onClick={() => { setHeld(true); setAt(i); }}>{t}</button>)}</div>
      <div className="rv">{tabs.map(([t, body], i) => <div key={t} className={i === at ? "on" : undefined}>{body}</div>)}</div>
    </div>
  );
}

const STEPS = [
  ["Scan", "The customer scans the QR on your counter."],
  ["Tap", "They tap a star and pick what they had."],
  ["Edit", "A short review is ready. They can change every word."],
  ["Post", "They post it from their own Google account."],
];
type View = { at: "rate" } | { at: "good" | "low"; stars: number } | { at: "sent"; to: "google" | "owner" };

/// SSRS, to try: the four steps follow what the visitor taps on the phone.
export function TryReview() {
  const [v, setV] = useState<View>({ at: "rate" });
  const step = v.at === "good" ? 2 : v.at === "sent" && v.to === "google" ? 3 : 1;
  const stars = (n: number) => (
    <div className="st">{[1, 2, 3, 4, 5].map((i) => (
      <button key={i} type="button" className={i <= n ? "on" : undefined} aria-label={`${i} star${i > 1 ? "s" : ""}`} onClick={() => setV({ at: i > 3 ? "good" : "low", stars: i })}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.500l2.900 6.100 6.600.8-4.900 4.600 1.300 6.600L12 17.300l-5.900 3.300 1.300-6.600-4.900-4.600 6.600-.8z" /></svg>
      </button>
    ))}</div>
  );
  const google = () => setV({ at: "sent", to: "google" });
  const own = <button type="button" className="ln" onClick={google}>Write my own on Google</button>;
  return (
    <div className="try" data-in>
      <ol className="steps">{STEPS.map(([h, p], i) => <li key={h} className={i === step ? "on" : undefined}><b className="t4">{h}</b><p>{p}</p></li>)}</ol>
      <div className="demo" aria-live="polite">
        {v.at === "rate" && <><small>Try it. Example cafe.</small><p className="hh">How was your visit to Sunrise Cafe?</p>{stars(0)}<small className="end">Tap a star</small>{own}</>}
        {v.at === "good" && <>{stars(v.stars)}<p className="hh"><label htmlFor="rv">Your review. Change any word.</label></p><textarea key="good" id="rv" defaultValue="Had the masala chai at Sunrise Cafe today. Good taste and quick service. I will come again." /><button type="button" className="btn end" onClick={google}>Copy and open Google</button>{own}</>}
        {v.at === "low" && <>{stars(v.stars)}<p className="hh"><label htmlFor="rv">Sorry about that. What went wrong?</label></p><textarea key="low" id="rv" placeholder="The owner reads this." /><button type="button" className="btn end" onClick={() => setV({ at: "sent", to: "owner" })}>Tell the owner</button>{own}</>}
        {v.at === "sent" && <><p className="hh">{v.to === "owner" ? "The owner can now reply and put it right." : "Now Google opens. The customer posts from their own account."}</p><small className="end">This is only an example. Nothing was sent.</small><button type="button" className="ln" onClick={() => setV({ at: "rate" })}>Try again</button></>}
      </div>
    </div>
  );
}

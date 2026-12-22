"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";

/// The motion layer. Lenis and the custom cursor start once for the whole
/// visit; reveals, hero tiles and magnetic buttons are wired again on every
/// page change, because the layout (and this component) stays mounted.
/// Under "reduce motion" only the reveals run, and they show at once.
/// Every word is in the server HTML before any of this runs.
export default function Effects() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const path = usePathname();

  // Once per visit: smooth scroll and the cursor.
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const off: (() => void)[] = [];
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -96 } });
    off.push(() => lenis.destroy());
    if (matchMedia("(pointer: fine)").matches) {
      const H = document.documentElement, d = dot.current!, r = ring.current!;
      H.classList.add("cur");
      let mx = -100, my = -100, rx = -100, ry = -100, raf = 0;
      const move = (e: PointerEvent) => {
        mx = e.clientX; my = e.clientY; H.classList.add("cur-on");
        d.style.transform = `translate3d(${mx}px,${my}px,0)`;
        const t = e.target as Element;
        const card = !!t.closest(".bcard"), hov = !card && !!t.closest("a,button,summary,.ans"), dk = !!t.closest(".dark,.mq,.top");
        r.classList.toggle("card", card); r.classList.toggle("hov", hov); r.classList.toggle("dk", dk);
        d.classList.toggle("hov", hov || card); d.classList.toggle("dk", dk);
      };
      const down = () => r.classList.add("down"), up = () => r.classList.remove("down"), leave = () => H.classList.remove("cur-on");
      addEventListener("pointermove", move); addEventListener("pointerdown", down); addEventListener("pointerup", up);
      document.addEventListener("pointerleave", leave);
      const loop = () => { rx += (mx - rx) * 0.18; ry += (my - ry) * 0.18; r.style.transform = `translate3d(${rx}px,${ry}px,0)`; raf = requestAnimationFrame(loop); };
      loop();
      off.push(() => {
        removeEventListener("pointermove", move); removeEventListener("pointerdown", down); removeEventListener("pointerup", up);
        document.removeEventListener("pointerleave", leave); cancelAnimationFrame(raf); H.classList.remove("cur", "cur-on");
      });
    }
    return () => off.forEach((f) => f());
  }, []);

  // Every page: reveals, hero tiles, magnetic buttons.
  useEffect(() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(k: K, f: (e: WindowEventMap[K]) => void, o?: AddEventListenerOptions) => {
      addEventListener(k, f, o);
      off.push(() => removeEventListener(k, f));
    };

    // Reveals. `?shot=1` shows everything at once for full-page screenshots.
    const items = document.querySelectorAll<HTMLElement>(".reveal");
    if (reduce || location.search.includes("shot=1")) items.forEach((e) => e.classList.add("in"));
    else {
      const io = new IntersectionObserver(
        (es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
        { threshold: 0.15 },
      );
      items.forEach((e, i) => { e.style.transitionDelay = `${(i % 4) * 80}ms`; io.observe(e); });
      off.push(() => io.disconnect());
    }
    if (reduce) return () => off.forEach((f) => f());

    // Hero tiles: depth-weighted follow, then spread apart as the hero scrolls away.
    const tiles = [...document.querySelectorAll<HTMLElement>(".hero .tile")];
    on("pointermove", (e) => {
      const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
      tiles.forEach((t) => { const d = +t.dataset.depth!; t.style.translate = `${x * d}px ${y * d}px`; });
    });
    on("scroll", () => {
      const s = Math.min(scrollY, 600);
      tiles.forEach((t, i) => { const d = +t.dataset.depth!; t.style.translate = `${(i % 2 ? 1 : -1) * s * d / 120}px ${-s * d / 90}px`; });
    }, { passive: true });

    if (!matchMedia("(pointer: fine)").matches) return () => off.forEach((f) => f());

    // Magnetic buttons.
    document.querySelectorAll<HTMLElement>(".pill,.round").forEach((el) => {
      const move = (e: PointerEvent) => { const b = el.getBoundingClientRect(); el.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.22}px ${(e.clientY - b.top - b.height / 2) * 0.35}px`; };
      const out = () => { el.style.translate = ""; };
      el.addEventListener("pointermove", move); el.addEventListener("pointerleave", out);
      off.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", out); });
    });

    return () => off.forEach((f) => f());
  }, [path]);

  return (
    <>
      <div ref={dot} className="cdot" aria-hidden />
      <div ref={ring} className="cring" aria-hidden>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><path d="M7 17 17 7M8 7h9v9" /></svg>
      </div>
    </>
  );
}

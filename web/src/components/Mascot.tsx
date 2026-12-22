"use client";

import { useEffect, useRef } from "react";

/// Subhan's mascot, standing in until the portrait arrives. It looks toward
/// the pointer through 8 sprite frames and shows one of 9 reactions on tap.
const DIR = ["100% 50%", "100% 100%", "50% 100%", "0% 100%", "0% 50%", "0% 0%", "50% 0%", "100% 0%"];

export default function Mascot() {
  const box = useRef<HTMLButtonElement>(null);
  const busy = useRef(false);
  const n = useRef(0);

  useEffect(() => {
    const el = box.current!;
    const move = (e: PointerEvent) => {
      if (busy.current) return;
      const r = el.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2;
      let a = Math.atan2(dy, dx);
      if (a < 0) a += Math.PI * 2;
      el.style.backgroundPosition = Math.hypot(dx, dy) < 60 ? "50% 50%" : DIR[Math.round(a / (Math.PI / 4)) % 8];
    };
    addEventListener("pointermove", move, { passive: true });
    return () => removeEventListener("pointermove", move);
  }, []);

  const react = () => {
    const el = box.current!;
    busy.current = true;
    n.current = (n.current + 1) % 9;
    el.style.backgroundImage = "url('/mascot/subhan-reactions.webp')";
    el.style.backgroundPosition = `${(n.current % 3) * 50}% ${Math.floor(n.current / 3) * 50}%`;
    el.classList.remove("boop");
    void el.offsetWidth;
    el.classList.add("boop");
    setTimeout(() => { busy.current = false; el.style.backgroundImage = ""; el.classList.remove("boop"); }, 550);
  };

  return <button ref={box} type="button" className="mascot" onClick={react} aria-label="Subhan Balbale's mascot. Tap for a reaction." />;
}

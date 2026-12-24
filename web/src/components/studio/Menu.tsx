"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/// A menu that opens under the header. It is a <details>, so it opens without
/// JavaScript; the script only closes it: after a tap on a link or outside,
/// on Escape, and when the keyboard moves past it.
export function Menu({ className, label, children }: { className: string; label: ReactNode; children: ReactNode }) {
  const box = useRef<HTMLDetailsElement>(null);
  const close = () => { box.current!.open = false; };
  useEffect(() => {
    const outside = (e: PointerEvent) => {
      const d = box.current!;
      // The dimmed page is the <details> element's own ::before, so a tap on it counts as outside.
      if (d.open && (e.target === d || !d.contains(e.target as Node))) d.open = false;
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);
  return (
    <details
      ref={box}
      className={className}
      onKeyDown={(e) => { if (e.key === "Escape" && box.current!.open) { close(); box.current!.querySelector("summary")!.focus(); } }}
      onClick={(e) => { if ((e.target as Element).closest("a")) close(); }}
      onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) close(); }}
    >
      <summary>{label}</summary>
      {children}
    </details>
  );
}

/// A header link that knows when its page is the open one.
export function NavLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const here = usePathname() === href;
  return <Link href={href} className={className} aria-current={here ? "page" : undefined}>{children}</Link>;
}

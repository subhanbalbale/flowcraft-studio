"use client";

import { useEffect, useRef, type ReactNode } from "react";

/// Opens the first question on a computer. On a phone they all start closed, to keep the page short.
export default function OpenFirst({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (matchMedia("(min-width: 1024px)").matches) box.current!.querySelector("details")?.setAttribute("open", "");
  }, []);
  return <div ref={box}>{children}</div>;
}

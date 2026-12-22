/// Inline SVG icons, 24px grid, drawn from the mockup. Decorative unless a
/// label is passed by the caller.
const line = { fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const Globe = () => (
  <svg viewBox="0 0 24 24" {...line} aria-hidden><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
);
export const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="m12 2.8 2.8 5.7 6.3.9-4.6 4.4 1.1 6.2L12 17l-5.6 3 1.1-6.2L2.9 9.4l6.3-.9z" /></svg>
);
export const Code = () => (
  <svg viewBox="0 0 24 24" {...line} aria-hidden><path d="m16 18 6-6-6-6M8 6l-6 6 6 6" /></svg>
);
export const SeoSearch = () => (
  <svg viewBox="0 0 24 24" {...line} strokeWidth={2.2} aria-hidden><circle cx="10.5" cy="10.5" r="6.5" /><path d="m20 20-4.8-4.8M7.5 12l2-2 1.5 1.5 3-3" /></svg>
);
export const Chart = () => (
  <svg viewBox="0 0 24 24" {...line} aria-hidden><path d="M3 3v18h18" /><path d="m7 14 4-4 3 3 5-6" /></svg>
);
export const Browser = () => (
  <svg viewBox="0 0 24 24" {...line} aria-hidden><rect x="3" y="4" width="18" height="16" rx="3" /><path d="M3 9h18" /></svg>
);
export const Pin = () => (
  <svg viewBox="0 0 24 24" {...line} aria-hidden><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const ArrowUpRight = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...line} strokeWidth={2.5} aria-hidden><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ArrowDown = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...line} aria-hidden><path d="M12 5v14m-6-6 6 6 6-6" /></svg>
);
export const Sparkle = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 0c.7 7 5 11.3 12 12-7 .7-11.3 5-12 12-.7-7-5-11.3-12-12 7-.7 11.3-5 12-12Z" /></svg>
);
export const Menu = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" {...line} strokeWidth={2.2} aria-hidden><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const Check = () => (
  <svg width="36" height="36" viewBox="0 0 24 24" {...line} strokeWidth={3} aria-hidden><path d="m5 12 5 5 9-10" /></svg>
);

export const PRODUCT_ICON = { chart: Chart, star: Star, browser: Browser, pin: Pin };

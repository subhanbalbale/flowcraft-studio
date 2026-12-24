import { LINKS } from "./site";

/// The lead form's questions, shared by the form (to show them) and the server
/// action (to accept only these answers). `v` is what the inbox stores.
/// Each service asks the one thing that changes the reply. A ready website asks
/// nothing: people make it themselves on MySiteMaker, unless they want help.

export type Need = { v: string; label: string; q: string; a: readonly string[] };

export const READY = "Ready website (MySiteMaker)";
export const READY_HELP = "Wants help making it";
export const READY_URL = `${LINKS.mysitemaker}/templates`;

export const NEEDS: readonly Need[] = [
  { v: READY, label: "A ready website", q: "", a: [READY_HELP] },
  { v: "Custom website or online store", label: "A website designed for me", q: "What should the website do?", a: ["Show my business and get calls", "Sell products online", "Take bookings or orders", "Replace the website I have"] },
  { v: "More Google reviews", label: "More Google reviews", q: "How many outlets do you have?", a: ["One", "2 to 5", "More than 5"] },
  { v: "Show up on Google", label: "To be found on Google", q: "What do you have today?", a: ["A website and a Google listing", "Only a Google listing", "Only a website", "Neither, or not sure"] },
  { v: "Custom software", label: "Software for my work", q: "What should it help with?", a: ["Billing", "Bookings", "Reports and dashboards", "WhatsApp messages", "Something else"] },
];

/// The two stored values if this pair was really on offer, else null.
export function validAnswers(need: string, detail: string) {
  const n = NEEDS.find((x) => x.v === need);
  return n?.a.includes(detail) ? { need: n.v, detail } : null;
}

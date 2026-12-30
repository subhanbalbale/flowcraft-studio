/// The lead form's questions, shared by the form (to show them) and the server
/// action (to accept only these answers). `v` is what the inbox stores.
/// Each need asks the one thing that changes the reply.

/// `page`: asked only from that product's own page, so the first question stays short.
export type Need = { v: string; q: string; a: readonly string[]; page?: true };

export const WEBSITE = "A website";
export const STORE = "An online store";
export const SOFTWARE = "Software for my work";
export const GOOGLE = "To be found on Google";
export const REVIEWS = "More Google reviews";
export const STANDS = "QR or NFC stands";
export const LEADSFLOW = "LeadsFlowPro";

export const NEEDS: readonly Need[] = [
  { v: WEBSITE, q: "What should it do?", a: ["Show my business and get calls", "Take bookings or orders", "Replace the one I have", "Something else"] },
  { v: STORE, q: "What do you sell?", a: ["Food or drinks", "Clothes or beauty", "Things for the home", "Something else"] },
  { v: SOFTWARE, q: "What should it help with?", a: ["Billing", "Bookings", "Reports", "WhatsApp messages", "Something else"] },
  { v: GOOGLE, q: "What do you have today?", a: ["Website and Google listing", "Only a Google listing", "Only a website", "Nothing yet"] },
  { v: REVIEWS, q: "How many outlets do you have?", a: ["One", "2 to 5", "More than 5"] },
  { v: "I am not sure yet", q: "What is the problem?", a: ["I get few customers", "Too much work by hand", "My website looks old", "Something else"] },
  { v: STANDS, q: "How many do you need?", a: ["1 to 5", "6 to 20", "More than 20"], page: true },
  { v: LEADSFLOW, q: "How many people will use it?", a: ["Only me", "2 to 5", "More than 5"], page: true },
];

/// The two stored values if this pair was really on offer, else null.
export function validAnswers(need: string, detail: string) {
  const n = NEEDS.find((x) => x.v === need);
  return n?.a.includes(detail) ? { need: n.v, detail } : null;
}

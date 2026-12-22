/// The lead form's answers, shared by the form (to show them) and the server
/// action (to accept only these). A plain module, so both sides can import it.

export const NEEDS = [
  { v: "Ready website (MySiteMaker)", label: "A ready website" },
  { v: "Custom website or online store", label: "A custom website or online store" },
  { v: "Custom software", label: "Custom software or an app" },
  { v: "More Google reviews", label: "More Google reviews" },
  { v: "Show up on Google", label: "To show up on Google" },
] as const;

export const WHENS = [
  { v: "This week", label: "This week" },
  { v: "This month", label: "This month" },
  { v: "In a few months", label: "In a few months" },
  { v: "Just looking", label: "Just looking for now" },
] as const;

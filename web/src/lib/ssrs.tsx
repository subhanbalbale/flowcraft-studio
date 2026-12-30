import type { ReactNode } from "react";

/// What Home and the reviews page both say about SSRS. Checked against Star
/// Scanner's code on 31 December 2026: a new set can be asked for once the
/// current one is 30 days old, on plans of 3 months or more, and Subhan
/// approves each one. So it "can" be new, never "is".

const M = ({ children }: { children: string }) => <mark>{children}</mark>;
export const NEW_SETS: [string, ReactNode][] = [
  ["Day 1", <p key="1" className="t3">Had the <M>masala chai</M> at Sunrise Cafe today. Good taste and quick service.</p>],
  ["Day 31", <p key="2" className="t3">Stopped here after work. The <M>masala chai</M> was hot and fresh, and the staff were polite.</p>],
  ["Day 61", <p key="3" className="t3">My new evening place in Ulwe. Try the <M>masala chai</M> with a <M>vada pav</M>.</p>],
];

export const WHY_SSRS: [string, string][] = [
  ["New words, new styles", "Reviews that all sound the same look copied. SSRS can write a completely new set every 30 days."],
  ["Real details", "SEO reviews name the real things people had, in place of only \"nice place\". That tells the next customer, and Google, what you are known for."],
  ["Used only once", "Once a customer uses a review, it is taken out of the set."],
  ["Checked by a person", "Subhan checks every request for a new set before it goes live."],
];

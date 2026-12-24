"use client";

import { useRef, useState } from "react";
import s from "./studio.module.css";

/// A small working example for the Software page: a counter that takes a bill,
/// and the owner's phone, which counts it at once. An example cafe with sample
/// numbers; nothing is saved or sent.

const ITEMS = [
  { k: "chai", name: "Masala chai", price: 20, sold: 40, art: <><path d="M27 11q-3-3 0-6M36 11q-3-3 0-6" fill="none" stroke="#C9BDFF" strokeWidth="2.6" strokeLinecap="round" /><path d="M20 15h24l-3 29a3 3 0 0 1-3 2H26a3 3 0 0 1-3-2z" fill="#D9833B" /><path d="M20 15h24l-.8 7H20.800z" fill="#FFE9C9" /></> },
  { k: "samosa", name: "Samosa", price: 25, sold: 26, art: <><path d="M32 7q3 0 5 3l17 27q2 5-4 6-18 3-36 0-6-1-4-6l17-27q2-3 5-3z" fill="#F0A23A" /><path d="M14 36q18 5 36 0" fill="none" stroke="#C97A1E" strokeWidth="2.600" strokeLinecap="round" /></> },
  { k: "sandwich", name: "Sandwich", price: 80, sold: 18, art: <><path d="M8 22L32 8l24 14z" fill="#FFD48A" /><rect x="8" y="23" width="48" height="6" rx="3" fill="#16B26B" /><rect x="8" y="29" width="48" height="5" rx="2.500" fill="#FF6542" /><rect x="8" y="35" width="48" height="8" rx="4" fill="#F5B957" /></> },
  { k: "coffee", name: "Filter coffee", price: 40, sold: 15, art: <><path d="M27 11q-3-3 0-6M36 11q-3-3 0-6" fill="none" stroke="#C9BDFF" strokeWidth="2.6" strokeLinecap="round" /><path d="M17 16h28v16a10 10 0 0 1-10 10h-8a10 10 0 0 1-10-10z" fill="#8A5A3B" /><path d="M45 20h3a6 6 0 0 1 0 12h-3" fill="none" stroke="#8A5A3B" strokeWidth="4" /><path d="M17 16h28v5H17z" fill="#EBD2B8" /></> },
  { k: "vada", name: "Vada pav", price: 20, sold: 11, art: <><path d="M10 24a22 16 0 0 1 44 0z" fill="#E9A04A" /><rect x="8" y="24" width="48" height="8" rx="4" fill="#FFBF35" /><path d="M10 33h44v4a7 7 0 0 1-7 7H17a7 7 0 0 1-7-7z" fill="#E9A04A" /></> },
  { k: "cake", name: "Cake slice", price: 90, sold: 6, art: <><path d="M10 24L46 12q8 3 8 12z" fill="#FFB3C7" /><rect x="10" y="24" width="44" height="8" fill="#FFF1F5" /><path d="M10 32h44v9a3 3 0 0 1-3 3H13a3 3 0 0 1-3-3z" fill="#E8336D" /><circle cx="44" cy="11" r="4" fill="#E8336D" /></> },
];
const EARLIER: [string, number][] = [["10am", 620], ["11am", 900], ["12pm", 1370], ["1pm", 840]];
const BILLS = 48;

const EARLIER_SALES = EARLIER.reduce((t, [, v]) => t + v, 0);
const START_SALES = ITEMS.reduce((t, i) => t + i.price * i.sold, 0);
const rs = (n: number) => `₹${n.toLocaleString("en-IN")}`;
type Bill = Record<string, number>;
const total = (bill: Bill) => ITEMS.reduce((t, i) => t + i.price * (bill[i.k] ?? 0), 0);

export default function SampleTill() {
  const [bill, setBill] = useState<Bill>({ chai: 2, samosa: 1 });
  const [paid, setPaid] = useState<Bill[]>([]);
  const pay = useRef<HTMLButtonElement>(null);

  const change = (k: string, by: number) => {
    // The last "remove" button disappears with its line, so the keyboard moves on to the payment button.
    if (by < 0 && bill[k] === 1) pay.current!.focus();
    setBill((b) => ({ ...b, [k]: (b[k] ?? 0) + by }));
  };
  const due = total(bill);
  const take = () => { if (due) { setPaid([...paid, bill]); setBill({}); } };

  const extra = paid.reduce((t, b) => t + total(b), 0);
  const day = START_SALES + extra;
  const hours: [string, number][] = [...EARLIER, ["Now", START_SALES - EARLIER_SALES + extra]];
  const most = Math.max(...hours.map(([, v]) => v));
  const top = ITEMS.map((i) => ({ name: i.name, n: i.sold + paid.reduce((t, b) => t + (b[i.k] ?? 0), 0) })).sort((a, b) => b.n - a.n).slice(0, 3);
  const last = paid.at(-1);
  const count = BILLS + paid.length;

  return (
    <div className={s.screens}>
      <div className={s.till2}>
        <div className={s.th}>At the counter<span>Bill {count + 1}</span></div>
        <div className={s.items}>
          {ITEMS.map((i) => (
            <button key={i.k} type="button" onClick={() => change(i.k, 1)}>
              <svg viewBox="0 0 64 48" width="64" height="48" aria-hidden="true">{i.art}</svg>
              {i.name}<b>{rs(i.price)}</b>
            </button>
          ))}
        </div>
        <div className={s.bill}>
          <ul className={s.lines}>
            {ITEMS.filter((i) => bill[i.k]).map((i) => (
              <li key={i.k}>
                <span>{bill[i.k]} x {i.name}</span>
                <span>{rs(i.price * bill[i.k])}</span>
                <button type="button" aria-label={`Remove one ${i.name}`} onClick={() => change(i.k, -1)}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true"><path d="M6 12h12" /></svg></button>
              </li>
            ))}
            {!due && <li className={s.none}>{last ? `Paid ${rs(total(last))}. The owner can see it now.` : "Tap an item to start a bill."}</li>}
          </ul>
          <div className={s.tot}><span>Total</span><span>{rs(due)}</span></div>
          <button ref={pay} type="button" className={s.btn} aria-disabled={!due} onClick={take}>Take payment</button>
          <p className={s.sr} role="status">{due ? `Total ${rs(due)}` : last ? `Paid ${rs(total(last))}. The day is now ${rs(day)}.` : ""}</p>
        </div>
      </div>
      <div className={s.own}>
        <h3>On the owner&apos;s phone</h3>
        <p className={s.day}>{rs(day)}</p>
        <p>{count} bills today</p>
        <div className={s.bars} role="img" aria-label={`Sample sales by hour. ${hours.map(([h, v]) => `${h} ${rs(v)}`).join(", ")}`}>
          {hours.map(([h, v]) => <div key={h}><i style={{ height: `${(v * 78) / most}%` }} />{h}</div>)}
        </div>
        <div className={s.most}>
          <p>Most sold today</p>
          <ul>{top.map((i) => <li key={i.name}><span>{i.name}</span><span>{i.n}</span></li>)}</ul>
        </div>
      </div>
    </div>
  );
}

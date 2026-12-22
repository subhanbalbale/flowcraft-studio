"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { Check } from "./Icons";
import { HOURS, LINKS, whatsapp } from "@/lib/site";
import { NEEDS, WHENS } from "@/lib/leadOptions";
import { saveLead } from "@/app/actions";

const STEPS = [
  { key: "need", q: "What do you need?", a: NEEDS },
  { key: "when", q: "When do you want to start?", a: WHENS },
] as const;

/// The lead form from the reel Subhan picked: three questions, one at a
/// time, answered with a tap. Step 3 asks only for a name and a WhatsApp number.
export function LeadForm({ price }: { price: string }) {
  const [step, setStep] = useState(0);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<{ msg: string; wa: string } | null>(null);
  const page = usePathname();
  const [data, setData] = useState<Record<string, string>>({});
  const [name, setName] = useState("");
  const heads = useRef<(HTMLHeadingElement | null)[]>([]);
  const phone = useRef<HTMLInputElement>(null);
  const first = useRef(true);

  // Move focus to each new question so keyboard and screen-reader users follow along.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    heads.current[step]?.focus({ preventScroll: true });
  }, [step]);

  const pick = (key: string, v: string) => {
    setData((d) => ({ ...d, [key]: v }));
    setTimeout(() => setStep((s) => s + 1), 220);
  };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget;
    const n = (f.elements.namedItem("name") as HTMLInputElement).value.trim();
    const p = phone.current!;
    if (!n) return (f.elements.namedItem("name") as HTMLInputElement).focus();
    if (p.value.replace(/\D/g, "").length < 10) {
      p.setCustomValidity("Enter a 10-digit mobile number");
      p.reportValidity();
      p.setCustomValidity("");
      return;
    }
    if (sending) return;
    setSending(true);
    setError(null);
    const website = (f.elements.namedItem("website") as HTMLInputElement).value;
    const res = await saveLead({ need: data.need, when: data.when, name: n, phone: p.value, page, website }).catch(() => ({ ok: false as const, reason: "failed" as const }));
    setSending(false);
    if (res.ok) { setName(n.split(" ")[0]); setStep(3); return; }
    setError({
      msg: res.reason === "busy" ? "Too many tries from this connection. Please message Subhan on WhatsApp instead."
        : res.reason === "invalid" ? "Please check your name and number, or send it on WhatsApp."
        : "This did not go through. Please send it on WhatsApp instead.",
      wa: `Hi Subhan, I need: ${data.need}. Start: ${data.when}. I'm ${n}.`,
    });
  };

  return (
    <form className="qf reveal" onSubmit={submit} noValidate aria-label="Start a project">
      <div className="bar" aria-hidden>
        {[0, 1, 2].map((i) => <i key={i} className={i <= Math.min(step, 2) ? "on" : ""} />)}
      </div>
      <div className="qtop">
        <button type="button" className="back" style={{ visibility: step > 0 && step < 3 ? "visible" : "hidden" }} onClick={() => setStep((s) => s - 1)}>
          ← Back
        </button>
        <span aria-live="polite">{step < 3 ? `Question ${step + 1} of 3` : "Sent"}</span>
      </div>

      {STEPS.map((s, i) => (
        <div key={s.key} className={`q${step === i ? " on" : ""}`}>
          <h3 tabIndex={-1} ref={(el) => { heads.current[i] = el; }}>{s.q}</h3>
          {s.a.map((a) => (
            <button key={a.v} type="button" className={`ans${data[s.key] === a.v ? " sel" : ""}`} aria-pressed={data[s.key] === a.v} onClick={() => pick(s.key, a.v)}>
              {a.label}
              {i === 0 && a.v === NEEDS[0].v && <small>{price}</small>}
            </button>
          ))}
        </div>
      ))}

      <div className={`q${step === 2 ? " on" : ""}`}>
        <h3 tabIndex={-1} ref={(el) => { heads.current[2] = el; }}>Where should Subhan reply?</h3>
        <label className="inp"><span>Your name</span><input name="name" autoComplete="name" required /></label>
        <label className="inp">
          <span>WhatsApp number</span>
          <input ref={phone} name="phone" type="tel" inputMode="numeric" autoComplete="tel" placeholder="10-digit mobile number" required />
        </label>
        {/* Honeypot: hidden from people, filled by bots. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: "absolute", left: -9999, width: 1, height: 1 }} />
        <button className="pill acc send" type="submit" disabled={sending}>{sending ? "Sending…" : "Send to Subhan →"}</button>
        {error && <p className="ferr" role="alert">{error.msg} <a href={whatsapp(error.wa)}>WhatsApp Subhan →</a></p>}
        <p className="fine">Your number is only used to reply to you.</p>
      </div>

      <div className={`q done${step === 3 ? " on" : ""}`}>
        <div className="ok"><Check /></div>
        <h3 tabIndex={-1} ref={(el) => { heads.current[3] = el; }}>Thanks, {name}.</h3>
        {data.need === NEEDS[0].v ? (
          <p>Subhan will message you on WhatsApp. In a hurry? You can <a href={LINKS.mysitemaker}>build it yourself on mysitemaker.in</a> right now.</p>
        ) : (
          <p>Subhan will message you on WhatsApp, {HOURS}.</p>
        )}
      </div>
    </form>
  );
}

/// Star Scanner is not live yet, so the free check hands the Maps link to
/// Subhan on WhatsApp and he replies when it launches.
export function NotifyForm() {
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const link = (e.currentTarget.elements.namedItem("maps") as HTMLInputElement).value.trim();
    window.open(whatsapp(`Please tell me when Star Scanner launches.${link ? ` My Google Maps link: ${link}` : ""}`), "_blank", "noopener");
  };
  return (
    <form className="field" onSubmit={submit}>
      <input name="maps" type="url" placeholder="Paste your Google Maps link" aria-label="Google Maps link" />
      <button className="pill acc" style={{ height: 48, border: 0, font: "inherit", fontWeight: 700, cursor: "pointer" }}>Notify me at launch</button>
    </form>
  );
}

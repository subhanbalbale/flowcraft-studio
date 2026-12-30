"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { saveLead } from "@/app/actions";
import { GOOGLE, NEEDS, REVIEWS } from "@/lib/leadOptions";
import { HOURS, reportLink, whatsapp } from "@/lib/site";

/// Three questions, one at a time: two taps, then a name and a WhatsApp number.
/// `start` skips the first one when a button on the page already answered it.
/// Answers stay if sending fails.
export default function LeadForm({ ssLive, start = "" }: { ssLive: boolean; start?: string }) {
  const page = usePathname();
  const id = useId();
  const [step, setStep] = useState(start ? 1 : 0);
  const [data, setData] = useState({ need: start, detail: "", name: "", phone: "", website: "" });
  const [bad, setBad] = useState({ name: "", phone: "" });
  const [fail, setFail] = useState<"" | "busy" | "failed">("");
  const [sending, setSending] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const shown = useRef(step + fail);

  // Move focus to each new question, so keyboard and screen reader users follow along.
  useEffect(() => {
    if (shown.current === step + fail) return;
    shown.current = step + fail;
    head.current?.focus({ preventScroll: true });
    head.current?.scrollIntoView({ block: "nearest" });
  }, [step, fail]);

  const need = NEEDS.find((n) => n.v === data.need);
  const type = (k: "name" | "phone" | "website", v: string) => { setData((d) => ({ ...d, [k]: v })); setBad((b) => ({ ...b, [k]: "" })); };
  const pick = (a: string) => {
    setData((d) => (step === 0 ? { ...d, need: a, detail: a === d.need ? d.detail : "" } : { ...d, detail: a }));
    setTimeout(() => setStep(step + 1), 160);
  };
  const abroad = /^\s*(\+|00)(?!\s*91)/.test(data.phone);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step !== 2 || sending) return;
    const form = e.currentTarget;
    const digits = data.phone.replace(/\D/g, "").replace(/^00/, "").replace(/^(91|0)(?=\d{10}$)/, "");
    const err = {
      name: data.name.trim() ? "" : "Please write your name",
      phone: (abroad ? /^\d{11,13}$/ : /^[6-9]\d{9}$/).test(digits) ? "" : "Please write a 10-digit mobile number",
    };
    setBad(err);
    if (err.name || err.phone) return form.querySelector<HTMLInputElement>(`[name=${err.name ? "name" : "phone"}]`)?.focus();
    setSending(true);
    const res = await saveLead({ ...data, phone: digits, page }).catch(() => ({ ok: false as const, reason: "failed" as const }));
    setSending(false);
    if (res.ok) { setFail(""); return setStep(3); }
    if (res.reason === "invalid") return setBad({ name: "", phone: "Please check this number and try again" });
    setFail(res.reason);
  };

  const answers = (list: readonly string[], on: string) => (
    <div className="an">{list.map((a) => <button key={a} type="button" aria-pressed={a === on} onClick={() => pick(a)}>{a}</button>)}</div>
  );
  const h = (t: string) => <h3 key={step + fail} ref={head} className="t3" tabIndex={-1}>{t}</h3>;

  return (
    <form className="lf" onSubmit={submit} noValidate aria-label="Tell us what you need">
      <noscript><p>This form needs JavaScript. Please message us on WhatsApp or by email instead.</p></noscript>
      <div className="bar" aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i < step ? "on" : i === step ? "now" : undefined} />)}</div>
      <div className="ft">
        <span>{step === 3 ? "Sent" : `Question ${step + 1} of 3${step ? ` · ${data.need}` : ""}`}</span>
        {(step === 1 || step === 2) && <button type="button" onClick={() => { setFail(""); setStep(step - 1); }}>Back</button>}
      </div>

      {step === 0 && <>{h("What do you need?")}{answers(NEEDS.filter((n) => !n.page).map((n) => n.v), data.need)}<p className="fine">Tap one answer. No typing yet.</p></>}

      {step === 1 && need && <>{h(need.q)}{answers(need.a, data.detail)}<p className="fine">Only one question after this.</p></>}

      {step === 2 && (
        <>
          {h(fail ? "This did not go through" : "Where should Subhan reply?")}
          {fail ? (
            <>
              <p role="alert">{fail === "busy" ? "There were too many tries from this connection. Your answers are still here. Send them on WhatsApp." : "Your answers are still here. Try again, or send them on WhatsApp."}</p>
              <a className="btn again" href={whatsapp(`Hi Subhan. I need: ${data.need}. ${need?.q} ${data.detail}. My name is ${data.name.trim()}.`)}>Send on WhatsApp</a>
            </>
          ) : (
            <>
              <label htmlFor={`${id}n`}>Your name</label>
              <div className="in"><input id={`${id}n`} name="name" autoComplete="name" maxLength={80} value={data.name} onChange={(e) => type("name", e.target.value)} aria-invalid={!!bad.name} aria-describedby={`${id}en`} /></div>
              <p className="er" id={`${id}en`} role="alert">{bad.name}</p>
              <label htmlFor={`${id}p`}>WhatsApp number</label>
              <div className="in">{!/^\s*(\+|00)/.test(data.phone) && <span>+91</span>}<input id={`${id}p`} name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} value={data.phone} onChange={(e) => type("phone", e.target.value)} aria-invalid={!!bad.phone} aria-describedby={`${id}ep`} /></div>
              <p className="er" id={`${id}ep`} role="alert">{bad.phone}</p>
              {/* Hidden from people, filled in by bots. */}
              <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={data.website} onChange={(e) => type("website", e.target.value)} />
            </>
          )}
          {fail !== "busy" && <button className="btn send" type="submit" disabled={sending}>{sending ? "Sending" : "Send to Subhan"}</button>}
          <p className="fine">We use your number only to reply to you. No spam calls. <Link href="/privacy">Privacy</Link></p>
        </>
      )}

      {step === 3 && (
        <>
          {h("Thank you. Subhan has it.")}
          <p>You will get a reply on WhatsApp, {HOURS}.</p>
          {ssLive && (data.need === REVIEWS || data.need === GOOGLE) && <p className="fine"><a href={reportLink(true)}>See your free Google report while you wait</a></p>}
        </>
      )}
    </form>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { usePathname } from "next/navigation";
import { saveLead } from "@/app/actions";
import { NEEDS, READY, READY_HELP, READY_URL } from "@/lib/leadOptions";
import { HOURS, REPORT_URL, whatsapp } from "@/lib/site";
import { More, WaButton } from "./parts";
import s from "./studio.module.css";

/// Three questions, one at a time. The first is what they need, the second is
/// about that service, the last is a name and a WhatsApp number. A ready website
/// goes to MySiteMaker instead. Answers stay if sending fails.
export default function LeadForm({ price, ssLive }: { price: string; ssLive: boolean }) {
  const page = usePathname();
  const [step, setStep] = useState(0);
  const [data, setData] = useState({ need: "", detail: "", name: "", phone: "", website: "" });
  const [bad, setBad] = useState({ name: "", phone: "" });
  const [fail, setFail] = useState<"" | "busy" | "failed">("");
  const [sending, setSending] = useState(false);
  const head = useRef<HTMLHeadingElement>(null);
  const shown = useRef("0");

  // Move focus to each new question, so keyboard and screen reader users follow along.
  useEffect(() => {
    if (shown.current === step + fail) return;
    shown.current = step + fail;
    head.current?.focus({ preventScroll: true });
    head.current?.scrollIntoView({ block: "nearest" });
  }, [step, fail]);

  const set = (k: keyof typeof data, v: string) => setData((d) => ({ ...d, [k]: v }));
  const need = NEEDS.find((n) => n.v === data.need);
  const ready = data.need === READY;
  const pickNeed = (v: string) => { setData((d) => ({ ...d, need: v, detail: v === d.need ? d.detail : "" })); setTimeout(() => setStep(1), 180); };
  const pickDetail = (v: string) => { set("detail", v); setTimeout(() => setStep(2), 180); };
  const back = () => { setFail(""); setStep(step - 1); };

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step !== 2 || sending) return;
    const form = e.currentTarget;
    const digits = data.phone.replace(/\D/g, "").replace(/^0(?=\d{10}$)/, "");
    const err = {
      name: data.name.trim() ? "" : "Enter your name",
      phone: digits.length < 10 || digits.length > 13 ? "Enter a 10-digit mobile number" : "",
    };
    setBad(err);
    if (err.name || err.phone) return form.querySelector<HTMLInputElement>(err.name ? "#lead-name" : "#lead-phone")?.focus();
    setSending(true);
    const res = await saveLead({ ...data, page }).catch(() => ({ ok: false as const, reason: "failed" as const }));
    setSending(false);
    if (res.ok) { setFail(""); return setStep(3); }
    if (res.reason === "invalid") return setBad({ name: "", phone: "Check this number and try again" });
    setFail(res.reason);
  };

  const send = <button className={`${s.btn} ${s.send}`} type="submit" disabled={sending}>{sending ? "Sending" : "Send"}</button>;

  return (
    <form className={s.form} onSubmit={submit} noValidate aria-label="Start a project">
      <noscript><p>This form needs JavaScript. Please message us on WhatsApp or call instead.</p></noscript>
      <div className={s.bar} aria-hidden="true">{[0, 1, 2].map((i) => <i key={i} className={i <= step ? s.on : undefined} />)}</div>
      <div className={s.formTop}>
        <span>{step === 3 ? "Sent" : ready && step > 0 ? "A ready website" : `Question ${step + 1} of 3`}</span>
        {(step === 1 || step === 2) && <button type="button" onClick={back}>Back</button>}
      </div>

      {step === 0 && (
        <>
          <h3 ref={head} tabIndex={-1}>What do you need?</h3>
          <div className={s.answers}>
            {NEEDS.map((n) => (
              <button key={n.v} type="button" aria-pressed={data.need === n.v} onClick={() => pickNeed(n.v)}>
                {n.label}{n.v === READY && <small>{price}</small>}
              </button>
            ))}
          </div>
        </>
      )}

      {step === 1 && ready && (
        <>
          <h3 ref={head} tabIndex={-1}>You can make this yourself, in about an hour</h3>
          <p>Pick a design on MySiteMaker, add your details and see the finished website. It is free to try. Pay only if you like it.</p>
          <a className={`${s.btn} ${s.full}`} href={READY_URL}>Make it on MySiteMaker</a>
          <button type="button" className={`${s.btn} ${s.soft} ${s.full} ${s.help}`} onClick={() => pickDetail(READY_HELP)}>I want help making it</button>
        </>
      )}

      {step === 1 && !ready && need && (
        <>
          <h3 ref={head} tabIndex={-1}>{need.q}</h3>
          <div className={s.answers}>
            {need.a.map((a) => <button key={a} type="button" aria-pressed={data.detail === a} onClick={() => pickDetail(a)}>{a}</button>)}
          </div>
        </>
      )}

      {step === 2 && (
        <>
          <h3 ref={head} tabIndex={-1}>{fail ? "This did not go through" : "Where should we reply?"}</h3>
          {fail ? (
            <>
              <p role="alert">{fail === "busy" ? "There were too many tries from this connection. Your answers are still here. Send them on WhatsApp." : "Your answers are still here. Try again, or send them on WhatsApp."}</p>
              <WaButton className={s.full} href={whatsapp(`Hi Subhan, I need: ${data.need}. ${need?.q} ${data.detail}. I'm ${data.name.trim()}.`.replace(/ {2,}/g, " "))} />
            </>
          ) : (
            <>
              <label htmlFor="lead-name">Your name</label>
              <input id="lead-name" name="name" autoComplete="name" maxLength={80} value={data.name} onChange={(e) => set("name", e.target.value)} aria-invalid={!!bad.name} aria-describedby={bad.name ? "lead-name-e" : undefined} />
              {bad.name && <p className={s.err} id="lead-name-e" role="alert">{bad.name}</p>}
              <label htmlFor="lead-phone">WhatsApp number</label>
              <input id="lead-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" value={data.phone} onChange={(e) => set("phone", e.target.value)} aria-invalid={!!bad.phone} aria-describedby={bad.phone ? "lead-phone-e" : undefined} />
              {bad.phone && <p className={s.err} id="lead-phone-e" role="alert">{bad.phone}</p>}
              {/* Hidden from people, filled in by bots. */}
              <input className={s.trap} name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={data.website} onChange={(e) => set("website", e.target.value)} />
            </>
          )}
          {fail !== "busy" && send}
          <p className={s.fine}>We only use your number to reply to you. <Link href="/privacy">Privacy</Link></p>
        </>
      )}

      {step === 3 && (
        <div className={s.sent}>
          <Image src="/art/star.svg" alt="" width={84} height={90} />
          <h3 ref={head} tabIndex={-1}>Thanks, we have it.</h3>
          <p>We will message you on WhatsApp, {HOURS}.</p>
          {ssLive && (data.need === "More Google reviews" || data.detail.includes("Google listing")) && <More href={REPORT_URL}>Get your free Google report now</More>}
        </div>
      )}
    </form>
  );
}

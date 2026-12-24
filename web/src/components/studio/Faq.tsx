import { WA_HELLO } from "@/lib/site";
import OpenFirst from "./OpenFirst";
import { JsonLd } from "./parts";
import s from "./studio.module.css";

/// Questions and answers, on the page and in the page's structured data.
export default function Faq({ title, faqs }: { title: string; faqs: [string, string][] }) {
  return (
    <section className={s.faq} id="questions">
      <JsonLd data={{ "@type": "FAQPage", mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />
      <div>
        <h2 className={s.h2s}>{title}</h2>
        <p className={s.wide}>Something else? <a href={WA_HELLO}>Ask on WhatsApp</a>.</p>
      </div>
      <OpenFirst>
        {faqs.map(([q, a]) => (
          <details key={q}>
            <summary><h3>{q}</h3><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg></summary>
            <p>{a}</p>
          </details>
        ))}
      </OpenFirst>
    </section>
  );
}

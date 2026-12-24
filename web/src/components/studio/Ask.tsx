import { A, WaButton } from "./parts";
import s from "./studio.module.css";

/// The closing band on every page after Home.
export default function Ask({ h, p }: { h: string; p: string }) {
  return (
    <section className={s.ask}>
      <div><h2 className={s.h2s}>{h}</h2><p>{p}</p></div>
      <div className={s.askBtns}><A className={s.btn} href="/#start">Tell us what you need</A><WaButton /></div>
    </section>
  );
}

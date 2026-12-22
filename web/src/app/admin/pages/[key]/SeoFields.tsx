"use client";

import { useState } from "react";

/// Title and description with live counts and the two previews that matter:
/// a Google result and a WhatsApp link card.
export function SeoFields({ title, description, url, image }: { title: string; description: string; url: string; image: string }) {
  const [t, setT] = useState(title);
  const [d, setD] = useState(description);
  const count = (n: number, good: number) => <small className={n > good ? "warn" : ""}>{n} / {good}{n > good ? ", may be cut off" : ""}</small>;
  return (
    <div className="seoed">
      <div>
        <label className="inp"><span>Title {count(t.length, 60)}</span><input name="title" value={t} onChange={(e) => setT(e.target.value)} maxLength={120} required /></label>
        <label className="inp"><span>Description {count(d.length, 155)}</span><textarea name="description" value={d} onChange={(e) => setD(e.target.value)} maxLength={320} rows={4} required /></label>
      </div>
      <div className="previews" aria-hidden>
        <p className="pvh">Google</p>
        <div className="gprev"><span className="gurl">{url}</span><span className="gt">{t.length > 62 ? `${t.slice(0, 60)}…` : t}</span><span className="gd">{d.length > 158 ? `${d.slice(0, 155)}…` : d}</span></div>
        <p className="pvh">WhatsApp</p>
        <div className="wprev">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image} alt="" />
          <div><b>{t}</b><span>{d}</span><small>{new URL(url).host}</small></div>
        </div>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import Mascot from "@/components/Mascot";
import { AuditCta, Start, Work } from "@/components/Blocks";
import { getSite } from "@/lib/settings";
import { ArrowDown, ArrowUpRight, Code, Globe, PRODUCT_ICON, SeoSearch, Sparkle, Star } from "@/components/Icons";
import { CLIENTS, LINKS, MARQUEE, PLACE } from "@/lib/site";
import { pageMetadata } from "@/lib/pages";

export const generateMetadata = () => pageMetadata("home");

export default async function Home() {
  const { price: PRICE, products: PRODUCTS, ssLive } = await getSite();
  return (
    <>
      <main id="top">
        <section className="hero">
          <div className="tile acc t1" data-depth="26" aria-hidden><Globe /><span className="lab">Websites</span></div>
          <div className="tile wht t2" data-depth="18" aria-hidden><Star /><span className="lab">Reviews</span></div>
          <div className="tile ink t3" data-depth="22" aria-hidden><Code /><span className="lab">Software</span></div>
          <div className="tile acc t4" data-depth="30" aria-hidden><SeoSearch /><span className="lab">Local SEO</span></div>
          <div className="wrap">
            <h1>
              <span className="ln"><span className="b">Websites</span> <span className="l">and</span> <span className="b">software</span></span>
              <span className="ln"><span className="l">that get your business</span></span>
              <span className="ln"><span className="b">found on Google</span><span className="stop">.</span></span>
            </h1>
            <p className="sub">Online stores, business websites and custom software, built by Subhan Balbale in {PLACE}.</p>
            <div className="ctas">
              <a className="pill acc" href="#start">Start a project →</a>
              <a className="pill white" href="#paths">See prices</a>
              <a className="round" href="#paths" aria-label="Scroll to prices"><ArrowDown /></a>
            </div>
          </div>
        </section>

        <div className="mq" aria-hidden><div className="track">
          {[0, 1].map((k) => MARQUEE.map((w, i) => (
            <span key={`${k}${i}`} style={{ display: "contents" }}><span className={`w${i % 2 ? " o" : ""}`}>{w}</span><Sparkle /></span>
          )))}
        </div></div>

        <section className="brands" aria-labelledby="brands-h">
          <p className="lbl" id="brands-h">Brands that work with FlowCraft Studio</p>
          <div className="bslide"><div className="btrack">
            {[0, 1, 2, 3].map((k) => CLIENTS.map((c) => (
              <div className="bcard" key={`${k}${c.file}`} aria-hidden={k > 0}>
                <Image src={`/clients/${c.file}.webp`} alt={k > 0 ? "" : c.name} width={c.w} height={120} className={"tall" in c ? "tall" : undefined} />
              </div>
            )))}
          </div></div>
        </section>

        <Work />

        <section className="sec" id="paths" style={{ paddingBottom: 30 }}><div className="wrap">
          <div className="reveal"><p className="eyebrow">Prices</p><h2 className="h2" style={{ marginTop: 14 }}><span className="b">Which one</span> <span className="l">do you need?</span></h2></div>
          <div className="paths">
            <article className="path reveal">
              <span className="tag">Ready website</span><h3>You just want to be online</h3>
              <div className="price">{PRICE.mysitemaker} <small>one time</small></div>
              <ul className="list"><li>Made from your Google Maps listing</li><li>See it before you pay</li><li>Live within 24 hours</li><li>Hosting included, no monthly bill</li></ul>
              <a className="pill ghost" href={LINKS.mysitemaker}>Build it on mysitemaker.in →</a>
            </article>
            <article className="path pro reveal">
              <span className="tag">Custom build by Subhan</span><h3>You want a site that sells</h3>
              <div className="price">Quote <small>in writing, before any work</small></div>
              <ul className="list"><li>Online store with payments, bookings or logins</li><li>Designed and coded for your business</li><li>Set up to show on Google from day one</li><li>You own the domain and the code</li></ul>
              <a className="pill acc" href="#start">Start a project →</a>
            </article>
          </div>
        </div></section>

        <section className="sec" id="services"><div className="wrap">
          <div className="sec-head reveal"><div><p className="eyebrow">Services</p><h2 className="h2" style={{ marginTop: 14 }}><span className="b">What Subhan</span> <span className="l">builds.</span></h2></div></div>
          <div className="rows">
            <div className="row reveal"><span className="n">01</span><h3>Websites<small>and online stores</small></h3><p>Business websites, online stores and booking sites that load fast on a phone. Your customers can browse, pay and book without calling you.</p><div><div className="chips"><span className="chip">Online payments</span><span className="chip">Bookings</span><span className="chip">Fast on mobile</span></div><Link className="rowlink" href="/website-developer-navi-mumbai">Websites and online stores →</Link></div></div>
            <div className="row reveal"><span className="n">02</span><h3>Getting found<small>on Google and Google Maps</small></h3><p>Every custom site launches with SEO done. On a monthly plan, Subhan compares your site with the businesses ranking above you, using Super-SPA, his own SEO tool, and sends you what changed.</p><div><div className="chips"><span className="chip">Google Maps</span><span className="chip">Monthly report</span><span className="chip">No paid ads</span></div><Link className="rowlink" href="/seo-retainers">Local SEO with Super-SPA →</Link></div></div>
            <div className="row reveal"><span className="n">03</span><h3>Custom software<small>built around your team</small></h3><p>Dashboards, billing, client portals and WhatsApp tools shaped around how your business already works. Delight Hub, which Subhan built for Delight Services, is one of them.</p><div><div className="chips"><span className="chip">Billing</span><span className="chip">Dashboards</span><span className="chip">WhatsApp tools</span></div><Link className="rowlink" href="/custom-software">Custom software →</Link></div></div>
          </div>
        </div></section>

        <section className="sec" style={{ background: "var(--ground)" }} id="reviews"><div className="wrap">
          <div className="ssrs">
            <div className="reveal">
              <span className="soon"><i />Star Scanner · {ssLive ? "live now" : "launching soon"}</span>
              <h2 className="h2" style={{ fontSize: "clamp(34px,3.8vw,54px)" }}><span className="b">More Google reviews</span><br /><span className="l">from happy customers.</span></h2>
              <p className="lead">Many happy customers mean to leave a review and stop at the empty box. Subhan&apos;s Smart Review System hands them a finished review about your business, written around your real menu or services. They pick what they had, copy it, and post it from their own Google account.</p>
              <p className="price"><b>{PRICE.reviewsMonthly}</b>a month per outlet, or {PRICE.reviewsYear} for 12 months</p>
              <p className="note">Customers who tap a low rating also get a private form and a one-tap WhatsApp message to you, so you can put it right. The Google link stays on for them by default.</p>
              <Link className="rowlink" href="/reviews">How the Smart Review System works →</Link>
            </div>
            <ol className="steps reveal">
              <li className="step"><b>Paste your Maps link</b><span>Subhan reads your listing, your menu or services, and the searches you want to show up for.</span></li>
              <li className="step"><b>Your review pool</b><span>More than 1,000 combinations about your business, checked by Subhan. On 3, 6 and 12-month plans you can ask for a fresh pool every month.</span></li>
              <li className="step"><b>QR on the counter</b><span>A plaque where customers wait to pay. It still opens Google signed in when they scan from Instagram or WhatsApp.</span></li>
              <li className="step"><b>Reviews come in</b><span>Your dashboard shows every scan, every handoff to Google and any private feedback.</span></li>
            </ol>
          </div>
          <div className="auditstrip reveal" id="audit">
            <div><h3>Free: see how far behind you are.</h3><p>Paste your Google Maps link and get a score out of 100, with your reviews against the top three near you.</p></div>
            <AuditCta live={ssLive} />
          </div>
        </div></section>

        <section className="sec" id="founder"><div className="wrap founder">
          <div className="portrait reveal">
            <Mascot /><span className="hint">Tap me</span>
            <div className="tile wht" aria-hidden><Code /></div>
            <div className="badge"><span><b>Subhan Balbale</b><br /><span style={{ color: "var(--muted)" }}>Founder, FlowCraft Studio</span></span><span className="chip">{PLACE}</span></div>
          </div>
          <div className="reveal">
            <p className="eyebrow">The founder</p>
            <h2 className="h2" style={{ marginTop: 14, fontSize: "clamp(34px,4vw,58px)" }}><span className="l">Meet</span> <span className="b">Subhan Balbale.</span></h2>
            <p className="lead">Software engineer and SEO strategist from {PLACE}. He built Super-SPA, Star Scanner with its Smart Review System, MySiteMaker and LeadsFlowPro on his own, and he still writes every client project himself. When you message FlowCraft Studio, he is the one who replies.</p>
            <div className="facts"><span className="chip">Next.js and TypeScript</span><span className="chip">Local SEO, AEO, GEO</span><span className="chip">AI and WhatsApp automation</span><span className="chip">BCA, Amity University Online</span></div>
            <div style={{ display: "flex", gap: 12, marginTop: 34, flexWrap: "wrap" }}>
              <Link className="pill ink" href="/about">About Subhan<span className="circ"><ArrowUpRight /></span></Link>
              <a className="pill ghost" href={LINKS.linkedin}>LinkedIn</a>
            </div>
          </div>
        </div></section>

        <section className="sec" style={{ paddingTop: 0 }} id="products"><div className="wrap">
          <div className="sec-head reveal"><div><p className="eyebrow">Built by Subhan</p><h2 className="h2" style={{ marginTop: 14 }}><span className="b">Products</span> <span className="l">he built and runs.</span></h2></div></div>
          <div className="prods">
            {PRODUCTS.map((p) => {
              const Icon = PRODUCT_ICON[p.icon];
              return (
                <article className="prod reveal" key={p.name}>
                  <div className="meta"><span className="ic"><Icon /></span><span className={`st ${p.status}`}>{p.statusLabel}</span></div>
                  <h3>{p.name}</h3>
                  {p.kicker && <p style={{ fontWeight: 600, color: "var(--ink)", marginTop: -6 }}>{p.kicker}</p>}
                  <p>{p.body}</p>
                  <Link className="more" href={p.href}>About {p.name} →</Link>
                </article>
              );
            })}
          </div>
        </div></section>

        <Start />
      </main>

    </>
  );
}

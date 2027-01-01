import Image from "next/image";
import { Film, Tabs, TryReview } from "@/components/studio/live";
import { Bag, Checks, CREDIT, Facts, Faq, Finder, Frame, Go, More, Phone, Rise, Start, Tile, WaIcon, Want } from "@/components/studio/parts";
import { Subhan } from "@/components/studio/Subhan";
import { GOOGLE, SOFTWARE, STORE, WEBSITE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { LINKS, STARSCANNER_URL, WA_HELLO } from "@/lib/site";
import { NEW_SETS, WHY_SSRS } from "@/lib/ssrs";

export const generateMetadata = () => pageMetadata("home");

const ROWS = [["Table for 4, 8 pm", "Booked"], ["Bill 49", "Paid"], ["WhatsApp message", "Sent"], ["6 jars left", "Reminder"]];

export default async function Home() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("home");
  return (
    <>
      <section className="hi">
        <div>
          <h1 className="t2">We design websites and build software for businesses in Navi Mumbai and all over India.</h1>
          <div className="way"><Want need="">Tell us what you need</Want><a className="btn soft" href={WA_HELLO}><WaIcon />Message on WhatsApp</a></div>
          <p>You get a written quote before any work starts.</p>
        </div>
        <Film />
      </section>

      <section className="ask">
        <div className="g4 hd"><h2 className="t2">What do you need?</h2><p className="lab">Tap one to start</p></div>
        <div className="q" data-in>
          <Want need={WEBSITE} className="sky t3">A website<i className="plus" /><span className="v v1" aria-hidden="true"><Image src="/img/brite-desk.webp" alt="" width={1300} height={813} sizes="(max-width:820px) 40vw, 24vw" /><Image src="/img/brite-phone.webp" alt="" width={460} height={995} sizes="140px" /></span></Want>
          <Want need={STORE} className="rose t3">An online store<i className="plus" /><Bag /></Want>
          <Want need={SOFTWARE} className="lilac t3">Software<i className="plus" /><span className="v v3" aria-hidden="true"><span className="tk">{[...ROWS, ...ROWS.slice(0, 3)].map(([a, b], i) => <span key={i} className="rw">{a}<em>{b}</em></span>)}</span></span></Want>
          <Want need={GOOGLE} className="lime t3">Found on Google<i className="plus" />
            <span className="v v4" aria-hidden="true">
              <svg viewBox="0 0 450 360" preserveAspectRatio="xMidYMax slice"><g fill="none" stroke="#fff" strokeLinecap="round"><path strokeWidth="26" d="M-30 250C90 215 150 260 250 205S400 120 500 135" /><path strokeWidth="16" d="M95 -10C120 90 70 160 110 235S150 330 140 400M335 -10C310 60 350 110 322 172S380 290 360 400M-20 95C70 110 200 60 330 88S430 60 480 50M125 330C220 300 290 330 372 318S450 290 480 300" /></g></svg>
              <span className="pin"><svg viewBox="0 0 60 76"><path fill="#ff2e93" d="M30 2a27 27 0 0 1 27 27c0 20-19 33-27 45C22 62 3 49 3 29A27 27 0 0 1 30 2Z" /><circle cx="30" cy="29" r="10" fill="#fff" /></svg></span>
              <span className="lb">Your business<em>Open now</em></span>
            </span>
          </Want>
        </div>
      </section>

      <section id="do">
        <div className="g4 head"><Rise>What we do</Rise></div>
        <div className="tiles">
          <Tile size="wd" tone="sky" pic={<Frame name="shahi" alt="The website we made for Shahi Durbar, Ice Cream Factory and Alice in Gelatoland" />} h="Websites" p="Made for your brand. It fits a computer, a tablet and a phone by itself." href="/website-developer-navi-mumbai" act={<Want need={WEBSITE}>I want a website</Want>} />
          <Tile size="na" kind="shop" tone="rose" pic={<Phone src="/img/menu.webp" w={700} h={903} alt="Dessert menu with order buttons, on a phone" />} h="Online stores" p="Show your products and let people order from their phone." href="/online-store-development" act={<Want need={STORE}>I want a store</Want>} />
          <Tile size="na" tone="lime" pic={<Finder q="caterers near me" />} h="Google" p="We help nearby customers find you when they search." href="/seo-retainers" act={<Want need={GOOGLE}>Get found</Want>} />
          <Tile size="wd" kind="sof" tone="lilac" pic={<><Image className="bill" src="/img/bill.webp" alt="Sample billing screen" width={1424} height={963} sizes="(max-width:820px) 86vw, 40vw" /><Phone className="own" src="/img/owner.webp" w={600} h={971} alt="Sample sales report on the owner's phone" /></>} h="Custom software" p="Billing, bookings, reports and WhatsApp messages, made for the way you work." href="/custom-software" act={<Want need={SOFTWARE}>I need software</Want>} />
        </div>
      </section>

      <section id="products">
        <div className="g4 head"><Rise>Our own products</Rise><p className="lab">Subhan saw the same problems again and again, so we built our own answers.</p></div>
        <div className="ss" id="ssrs">
          <div className="g4 nt"><div><h3 className="lab">Star Scanner</h3><p className="t2">SSRS is Subhan&apos;s Smart Review System. It helps your customers write a Google review about what they really had.</p></div><p className="lab">Created by Subhan Balbale. Many QR codes only open an empty review box. SSRS gives a short review to start from.</p></div>
          <div className="duo">
            <TryReview />
            <div className="new rose" data-in><h3 className="t1">SEO reviews, new every 30 days</h3><div className="card"><Tabs auto label="See the reviews on" tabs={NEW_SETS} /><small>Example reviews for an example cafe.</small></div></div>
          </div>
          <Facts items={WHY_SSRS} />
          <div className="ft2"><p>{CREDIT}</p><span className="acts"><More href="/reviews">How SSRS works</More><Go href={STARSCANNER_URL}>Open Star Scanner</Go></span></div>
        </div>
        <div className="tiles two more-room">
          <Tile size="ha" kind="msm" tone="blue" pic={<Image src="/img/msm.webp" alt="MySiteMaker home page" width={1500} height={938} sizes="(max-width:820px) 125vw, 46vw" />} h="MySiteMaker" p="Make your own business website. Pick a design, add your details and see it finished before you decide." act={<Go href={LINKS.mysitemaker}>Open MySiteMaker</Go>} />
          <Tile size="ha" tone="lime" pic={<Checks />} h="Super-SPA" p="Our own SEO software. It opens every page of a website, finds what stops people from finding it, and puts the most important fix first. We use it for our Google work." />
        </div>
      </section>

      <Subhan />
      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

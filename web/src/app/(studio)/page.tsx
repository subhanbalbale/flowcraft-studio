import Image from "next/image";
import type { ReactNode } from "react";
import Faq from "@/components/studio/Faq";
import LeadForm from "@/components/studio/LeadForm";
import { A, More, Tag, WaButton } from "@/components/studio/parts";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { FOUNDER, HOURS, LINKS, PHONE_DISPLAY, PHONE_E164, PLACE, REPORT_URL } from "@/lib/site";

export const generateMetadata = () => pageMetadata("home");

const SHAHI = "https://shahidurbar.com";

function Door({ tone, h, p, price, href, link, children }: { tone: string; h: string; p: string; price: string[]; href: string; link: string; children: ReactNode }) {
  return (
    <article className={`${s.door} ${tone}`}>
      <div className={s.doorText}>
        <h3>{h}</h3>
        <p>{p}</p>
        {price.map((x) => <p key={x} className={s.price}>{x}</p>)}
        <More href={href}>{link}</More>
      </div>
      {children}
    </article>
  );
}

const STREET = [
  "The shop is grey and has a question mark on the map",
  "The shop has colour and its own website",
  "The shop is bright, with a map pin, stars and a sales screen",
];

export default async function Home() {
  const { site: { price, ssLive }, faqTitle, faqs } = await pageCopy("home");
  const report = ssLive ? REPORT_URL : "/starscanner";

  const facts = [
    ["Shahi Durbar", "A Mumbai dessert company. We built its website.", "/work/shahi-durbar"],
    ["MySiteMaker", "Our own website builder, free to try.", LINKS.mysitemaker],
    ["Star Scanner", "Our own Google review tool. The report is free.", report],
    [`${FOUNDER}, Navi Mumbai`, "You talk to the person who builds your work.", "/about"],
  ];
  const steps = [
    ["1. Start", "Make a ready website yourself on MySiteMaker, or tell us what you need and get a written quote.", "You pay: nothing"],
    ["2. See it", "Add your photos, timings and prices. You see a ready website with your own name on it.", "You pay: nothing yet"],
    ["3. Go live", "Say yes, and a ready website goes live within 6 working hours.", "You pay: once, by UPI"],
  ];

  return (
    <main className={s.home}>
      <section className={s.hero}>
        <Image className={`${s.cast} ${s.castL}`} src="/art/cast-left.svg" alt="" width={440} height={620} />
        <Image className={`${s.cast} ${s.castR}`} src="/art/cast-right.svg" alt="" width={440} height={620} />
        <div className={s.heroText}>
          <Image className={s.castRow} src="/art/cast-row.svg" alt="" width={340} height={100} loading="eager" />
          <h1>Get your business online, <br className={s.wide} />found on Google and <br className={s.wide} />easier to run.</h1>
          <p className={s.sub}>Websites, Google reviews and simple software for shops, restaurants, salons and clinics in India.</p>
          <div className={s.ctas}><a className={s.btn} href="#start">Tell us what you need</a><WaButton /></div>
          <p className={s.proof}>Real client site: <a href={SHAHI}>shahidurbar.com</a></p>
        </div>
      </section>

      <div className={s.wrap}>
        <section className={s.stage}>
          <div className={s.stageText}>
            <h2>See how your shop looks on Google</h2>
            <p>Paste your Google Maps link. The free report puts your reviews next to the top three shops near you.</p>
            <More href={report}>Get my free Google report</More>
          </div>
          <div className={s.stagePic}>
            <div className={s.listing}>
              <p>Your shop</p>
              <p>Cafe in your area</p>
              <p>
                {[0, 1, 2, 3, 4].map((i) => <svg key={i} width="17" height="17" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.2l1.4-7L2 9.4l7-.8z" fill={i < 4 ? "#FFBF35" : "#E3DFEA"} /></svg>)}
                <span>186 reviews</span>
              </p>
            </div>
            <svg className={s.arrow} viewBox="0 0 96 60" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 8c10 34 42 42 74 32M66 28l16 11-13 15" /></svg>
            <div className={s.report}><Image src="/home/example-google-report.webp" alt="A Star Scanner report with example numbers: your reviews against the top three shops near you, and where you show in search" width={560} height={915} sizes="300px" /></div>
            <Tag className={s.stageTag}>Example<span className={s.wide}> numbers</span></Tag>
          </div>
        </section>

        <section className={s.facts}>
          <h2 className={s.h2s}>Open these and check for yourself</h2>
          <ul>{facts.map(([t, p, href]) => <li key={t}><A href={href}>{t}</A><p>{p}</p></li>)}</ul>
        </section>

        <section>
          <h2 className={`${s.h2} ${s.mid}`}>What do you need?</h2>
          <div className={s.doors}>
            <Door tone={s.yellow} h="A website" p="Pick a ready design and go live within 6 working hours, or have one designed just for you." price={[`Ready design: ${price.mysitemakerLine}`, "Designed for you: written quote"]} href="/website-developer-navi-mumbai" link="Compare website options">
              <div className={`${s.media} ${s.bakery}`}>
                <div className={s.laptop}><Image src="/home/example-bakery-computer.webp" alt="An example bakery website made with MySiteMaker" width={960} height={600} sizes="540px" /></div>
                <div className={s.phone}><Image src="/home/example-bakery-phone.webp" alt="An example bakery website on a phone, made with MySiteMaker" width={520} height={980} sizes="196px" /></div>
                <Tag>Example bakery</Tag>
              </div>
            </Door>
            <Door tone={s.pink} h="More Google reviews" p="A QR on your counter opens a draft review. Every customer can edit it and post it from their own Google account." price={[`${price.reviewsMonthly} for 1 month, per outlet`]} href="/reviews" link="See how it works">
              <div className={`${s.media} ${s.cafe}`}>
                <div className={s.phone}><Image src="/home/example-review-page.webp" alt="Star Scanner review page for an example cafe" width={520} height={783} sizes="236px" /></div>
                <Tag>Example cafe</Tag>
              </div>
            </Door>
            <Door tone={s.sky} h="To be found on Google" p="Every month we work on your website and Google listing, and show you what changed." price={["Written quote"]} href="/seo-retainers" link="See a sample report">
              <div className={s.scene}>
                <Image className={s.wide} src="/art/map.svg" alt="Drawing of a map with one bright pin standing out from the grey ones" width={460} height={260} />
                <Image className={s.narrow} src="/art/map-phone.svg" alt="Drawing of a map with one bright pin standing out from the grey ones" width={375} height={160} />
              </div>
            </Door>
            <Door tone={s.lilac} h="Software for your work" p="Billing, bookings, dashboards and WhatsApp tools that fit how you work." price={["Written quote"]} href="/custom-software" link="See our software">
              <div className={`${s.scene} ${s.till}`}>
                <Image src="/art/screen.svg" alt="Drawing of a tablet with a simple sales screen, beside a printed bill" width={640} height={290} />
              </div>
              <Tag className={s.tillTag}>Example screen</Tag>
            </Door>
          </div>
        </section>

        <section className={s.project} id="work">
          <div className={s.projectText}>
            <p className={s.kicker}>Client project: Shahi Durbar</p>
            <h2>One website for three dessert brands</h2>
            <p>Shahi Durbar, Ice Cream Factory and Alice in Gelatoland belong to one company. Now they share one site.</p>
            <ul>{["A menu their own team can edit", "A store locator for their outlets", "Franchise enquiries sent to WhatsApp"].map((t) => (
              <li key={t}><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0B6B45" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 13l5 5L20 6" /></svg>{t}</li>
            ))}</ul>
            <div className={s.btns}><A className={s.btn} href="/work/shahi-durbar">Read the project</A><More href={SHAHI}>See the live site</More></div>
          </div>
          <div className={s.projectPic}>
            <div className={s.laptop}><Image src="/home/shahi-durbar-computer.webp" alt="The Shahi Durbar website, with desserts from its three brands" width={1200} height={980} sizes="(min-width: 1024px) 720px, 100vw" /></div>
            <div className={s.phone}><Image src="/home/shahi-durbar-phone.webp" alt="The Shahi Durbar website on a phone" width={560} height={1120} sizes="186px" /></div>
          </div>
        </section>

        <section>
          <h2 className={s.h2}>How it works</h2>
          <ol className={s.street}>
            {steps.map(([t, p, pay], i) => (
              <li key={t}>
                <div className={s.block}>
                  <Image src={`/art/street-${i + 1}.svg`} alt={STREET[i]} width={400} height={250} />
                  {i > 0 && <Image className={s.before} src={`/art/street-${i + 1}-before.svg`} alt="" width={400} height={250} />}
                  {i === 0 && <Tag>Example</Tag>}
                </div>
                <div className={s.stepText}>
                  <h3>{t}</h3>
                  <p>{p}</p>
                  <p className={s.price}>{pay}</p>
                  {i === 2 && <p className={s.note}>Custom work: half to start, half when it is ready to go live.</p>}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ponytail: a third column for Subhan's portrait goes here once he sends the photo. */}
        <section className={s.who}>
          <div>
            <h2>Who you will work with</h2>
            <p className={s.name}>Subhan<br />Balbale</p>
          </div>
          <div className={s.whoText}>
            <p>I run FlowCraft Studio from {PLACE}.</p>
            <p>I built MySiteMaker, Star Scanner and Super-SPA.</p>
            <p>You message me, and I do the work myself.</p>
            <p>I reply {HOURS}.</p>
            <More href="/about">More about Subhan</More>
          </div>
        </section>

        <Faq title={faqTitle} faqs={faqs} />

        <section className={s.start} id="start">
          <div className={s.startText}>
            <h2 className={s.h2}>Tell us what you need</h2>
            <p>Three quick questions. We reply on WhatsApp<span className={s.wide}>, {HOURS}</span>.</p>
          </div>
          <LeadForm price={price.mysitemakerShort} ssLive={ssLive} />
          <div className={s.startAlt}><WaButton /><a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a></div>
        </section>
      </div>
    </main>
  );
}

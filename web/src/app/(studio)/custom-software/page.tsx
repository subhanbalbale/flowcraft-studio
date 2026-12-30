import { Checks, Crumbs, Facts, Faq, Go, Rise, Service, Start, Tile, Top, Want } from "@/components/studio/parts";
import SampleTill from "@/components/studio/SampleTill";
import Image from "next/image";
import { SOFTWARE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";

const PATH = "/custom-software";
export const generateMetadata = () => pageMetadata("software");

const SWAP = [
  ["Bills written by hand, then added up at night", "A billing screen that adds up the day for you"],
  ["Bookings spread over a notebook and WhatsApp chats", "One calendar your whole team can open on a phone"],
  ["Calling the shop to ask how the day went", "One page with today's sales, wherever you are"],
  ["Typing the same WhatsApp message again and again", "Booking and bill messages that are ready to send"],
];

/// Other people's software. Mark one `ready` only after we have run and checked it.
const SYSTEMS = [
  { name: "Free GST Billing Software", what: "GST bills for shops", maker: "DiceCodes", licence: "MIT", url: "https://github.com/IamRamgarhia/Free-GST-Billing-Software", ready: true },
  { name: "OrderRestro", what: "Restaurant billing and kitchen screen", maker: "Nodedr", licence: "AGPL-3.0", url: "https://github.com/Raktim94/orderrestro", ready: false },
  { name: "DRXStore", what: "Medical shop billing with expiry dates", maker: "psvim", licence: "GPL-3.0", url: "https://github.com/psvim/drxstore", ready: false },
  { name: "Fleetbase", what: "Delivery and rider tracking", maker: "Fleetbase", licence: "AGPL-3.0", url: "https://github.com/fleetbase/fleetbase", ready: false },
];

export default async function Software() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("software");
  return (
    <>
      <Service path={PATH} id="/#software" name="Custom business software and billing setup" type="Custom software development, and setup and support of open-source business software" />
      <Crumbs name="Custom software" path={PATH} />
      <Top h="Software made for the way you work" p="Billing, bookings, reports and WhatsApp messages, built around what your team already does every day."><Want need={SOFTWARE}>I need software</Want></Top>
      <section id="try">
        <SampleTill />
        <p className="note">Try it: add a few items and take the payment. The owner&apos;s phone changes by itself. Example cafe with sample numbers.</p>
      </section>

      <section>
        <div className="g4 head"><Rise>What slows your day down?</Rise></div>
        <ul className="rows">{SWAP.map(([now, then]) => <li key={now}><p>{now}</p><h3 className="t4">{then}</h3></li>)}</ul>
      </section>

      <section>
        <div className="g4 head"><Rise>How a project goes</Rise></div>
        <Facts n items={[
          ["Show us", "Send a photo of your bill book, register or sheet on WhatsApp."],
          ["We plan it", "We show you which screens you need and when they can be ready."],
          ["Test it", "You try it with your own work and tell us what to change."],
          ["Go live", "We train your team and hand over the code."],
        ]} />
      </section>

      <section>
        <div className="g4 head"><Rise>Software we built</Rise><p className="lab">We made these, and we run them ourselves.</p></div>
        <div className="tiles two">
          <Tile size="ha" kind="msm" tone="blue" pic={<Image src="/img/msm.webp" alt="MySiteMaker home page" width={1500} height={938} sizes="(max-width:820px) 125vw, 46vw" />} h="MySiteMaker" p="People make their own business website and see it finished before they decide." act={<Go href="/sitemaker">See MySiteMaker</Go>} />
          <Tile size="ha" tone="lime" pic={<Checks />} h="Super-SPA" p="It checks a website and puts the most important fix first." act={<Go href="/seo-retainers#super-spa">See Super-SPA</Go>} />
        </div>
      </section>

      <section className="g4">
        <div className="half"><h2 className="t2">Sometimes a good system already exists</h2><p className="after">Other people made these four and share them free. We did not write them. We set one up, train your team and help afterwards.</p></div>
        <ul className="rows half">{SYSTEMS.map(({ name, what, maker, licence, url, ready }) => (
          <li key={name}><h3 className="t4">{name}</h3><p>{what}. Made by {maker}, {licence} licence. {ready ? "Ready to set up." : "On request, after we test it."} <a href={url} aria-label={`See the maker's page for ${name}`}>See the maker&apos;s page</a></p></li>
        ))}</ul>
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

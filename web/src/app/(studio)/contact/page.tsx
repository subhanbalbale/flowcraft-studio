import { Crumbs, JsonLd, Start, Top } from "@/components/studio/parts";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { EMAIL, HOURS, PHONE_DISPLAY, PHONE_E164, PLACE, SITE_URL, WA_HELLO } from "@/lib/site";

const PATH = "/contact";
export const generateMetadata = () => pageMetadata("contact");

export default async function Contact() {
  const { site: { ssLive } } = await pageCopy("contact");
  return (
    <>
      <JsonLd data={{ "@type": "ContactPage", "@id": `${SITE_URL}${PATH}#page`, url: `${SITE_URL}${PATH}`, name: "Contact FlowCraft Studio", about: { "@id": `${SITE_URL}/#organization` } }} />
      <Crumbs name="Contact" path={PATH} />
      <Top h="Talk to Subhan" p="Answer three quick questions, or write to Subhan directly. We can meet where it is comfortable for you, or do everything on WhatsApp and calls." />
      <Start ssLive={ssLive} />
      <section className="g4 after-go">
        <h2 className="t2 half">Other ways</h2>
        <dl className="rows half">
          <div><dt>WhatsApp</dt><dd><a href={WA_HELLO}>{PHONE_DISPLAY}</a></dd></div>
          <div><dt>Call</dt><dd><a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a></dd></div>
          <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          <div><dt>Hours</dt><dd>{HOURS}</dd></div>
          <div><dt>Place</dt><dd>{PLACE}</dd></div>
        </dl>
      </section>
    </>
  );
}

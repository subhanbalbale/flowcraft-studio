import { Bag, Crumbs, Facts, Faq, Go, Phone, Rise, Service, Start, Tile, Top, Want } from "@/components/studio/parts";
import { STORE } from "@/lib/leadOptions";
import { pageCopy, pageMetadata } from "@/lib/pages";

const PATH = "/online-store-development";
export const generateMetadata = () => pageMetadata("stores");

export default async function Stores() {
  const { site: { ssLive }, faqTitle, faqs } = await pageCopy("stores");
  return (
    <>
      <Service path={PATH} name="Online store design and development" type="Ecommerce website development" />
      <Crumbs name="Online stores" path={PATH} />
      <Top h="Your own online store" p="People see your products, add them to a bag and pay from their phone. We design it for your brand and build it for you."><Want need={STORE}>I want a store</Want></Top>
      <section className="tiles">
        <Tile top size="wd" kind="shop" tone="rose" pic={<Bag />} h="Easy to buy from" p="Big photos, clear buttons and a short way from the product to the payment." />
        <Tile top size="na" kind="shop" tone="sky" pic={<Phone src="/img/menu.webp" w={700} h={903} alt="Dessert menu with order buttons, on a phone" />} h="Order buttons in the menu" p="Part of the website we built for Shahi Durbar." act={<Go href="/work/shahi-durbar">See the project</Go>} />
      </section>

      <section>
        <div className="g4 head"><Rise>What your store can do</Rise></div>
        <Facts items={[
          ["Product pages", "Photos, sizes, colours and answers to what customers always ask."],
          ["Bag and payment", "Customers pay online, and the money goes to your own account with the payment company."],
          ["Order tracking", "Customers see where their order is, so they do not have to ask you."],
          ["Your own panel", "Add products, change photos and mark things as sold out by yourself."],
        ]} />
      </section>

      <section className="g4 big2">
        <h2 className="t2 half">Do you really need a store?</h2>
        <div className="half"><p className="t4">If you send the same photos and answer the same questions on Instagram all day, yes. If you get a few orders a week, a simple website with a WhatsApp button is enough. We will tell you which one you need.</p></div>
      </section>

      <section>
        <div className="g4 head"><Rise>How it works</Rise></div>
        <Facts n items={[
          ["Tell us what you sell", "Send your Instagram page or a few product photos."],
          ["Agree", "You see what the store will do and when it will be ready, in writing."],
          ["Try it", "You place a test order on your own phone before anyone else does."],
          ["Open", "We put it online and show you how to add products and see orders."],
        ]} />
      </section>

      <Faq title={faqTitle} faqs={faqs} />
      <Start ssLive={ssLive} />
    </>
  );
}

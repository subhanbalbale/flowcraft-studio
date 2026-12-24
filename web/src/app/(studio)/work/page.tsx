import Image from "next/image";
import Ask from "@/components/studio/Ask";
import { A, More, Tag } from "@/components/studio/parts";
import { LeadsFlowRow, MySiteMakerCard, SuperSpaCard } from "@/components/studio/Products";
import s from "@/components/studio/studio.module.css";
import { pageCopy, pageMetadata } from "@/lib/pages";
import { REPORT_URL } from "@/lib/site";

export const generateMetadata = () => pageMetadata("work");

export default async function Work() {
  const { site: { ssLive, lfpLive } } = await pageCopy("work");
  return (
    <main className={s.wrap}>
      <section className={s.lead}>
        <h1>Work you can open and check</h1>
        <p className={s.sub}>A real client website, then the software we built and run ourselves.</p>
        <Image className={s.stand} src="/art/cast-row.svg" alt="" width={340} height={100} loading="eager" />
      </section>

      <section className={s.project}>
        <div className={s.projectText}>
          <p className={s.kicker}>Client project: website</p>
          <h2>Shahi Durbar</h2>
          <p>One site for three dessert brands from the same company, with a menu their own team can edit.</p>
          <div className={s.btns}><A className={s.btn} href="/work/shahi-durbar">Read the project</A><More href="https://shahidurbar.com">See the live site</More></div>
        </div>
        <div className={s.projectPic}>
          <div className={s.laptop}><Image src="/home/shahi-durbar-computer.webp" alt="The Shahi Durbar website, with desserts from its three brands" width={1200} height={980} sizes="(min-width: 1024px) 720px, 100vw" loading="eager" /></div>
          <div className={s.phone}><Image src="/home/shahi-durbar-phone.webp" alt="The Shahi Durbar website on a phone" width={560} height={1120} sizes="186px" loading="eager" /></div>
        </div>
      </section>

      <section>
        <h2 className={s.h2}>Our own software</h2>
        <p className={s.intro}>We made these. They are not client projects.</p>
        <article className={`${s.project} ${s.feat}`}>
          <div className={s.projectText}>
            <p className={s.kicker}>Google reviews</p>
            <h3 className={s.featH}>Star Scanner</h3>
            <p>Customers scan a QR, tap a star and get a draft review to edit. They post it from their own Google account.</p>
            <div className={s.btns}><A className={s.btn} href={ssLive ? REPORT_URL : "/starscanner"}>Get my free report</A><More href="/reviews">See how it works</More></div>
          </div>
          <div className={s.projectPic}>
            <Image src="/art/stand.svg" alt="Drawing of a QR stand on a shop counter beside a smiling phone" width={800} height={600} />
            <div className={s.phone}><Image src="/home/example-review-page.webp" alt="Star Scanner review page for an example cafe" width={520} height={783} sizes="214px" /></div>
            <Tag>Example cafe</Tag>
          </div>
        </article>
        <div className={`${s.products} ${s.two}`}><MySiteMakerCard /><SuperSpaCard /></div>
        <LeadsFlowRow live={lfpLive} />
      </section>

      <Ask h="Want something like this?" p="Tell us what you need. We reply on WhatsApp with what it takes and what it costs." />
    </main>
  );
}

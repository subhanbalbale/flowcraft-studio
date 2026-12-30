import { StudioFooter, StudioHeader } from "@/components/studio/Chrome";
import { Arrive, LeadDialog } from "@/components/studio/live";
import { Shell } from "@/components/studio/parts";
import { getSite } from "@/lib/settings";

/// Public pages are static and re-render at least hourly. An admin save
/// refreshes them at once.
export const revalidate = 3600;

export default async function StudioLayout({ children }: LayoutProps<"/">) {
  const { ssLive } = await getSite();
  return (
    <Shell>
      <a className="sk" href="#main">Skip to the page</a>
      <StudioHeader />
      <main id="main">{children}</main>
      <StudioFooter />
      <LeadDialog ssLive={ssLive} />
      <Arrive />
    </Shell>
  );
}

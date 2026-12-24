import { StudioFooter, StudioHeader } from "@/components/studio/Chrome";
import { Shell } from "@/components/studio/parts";

/// Public pages are static and re-render at least hourly, so an offer end
/// date takes effect without anyone touching the site. An admin save
/// refreshes them at once.
export const revalidate = 3600;

export default function StudioLayout({ children }: LayoutProps<"/">) {
  return (
    <Shell>
      <StudioHeader />
      {children}
      <StudioFooter />
    </Shell>
  );
}

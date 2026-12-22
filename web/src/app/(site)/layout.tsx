import { Footer, Header } from "@/components/Chrome";
import Effects from "@/components/Effects";

/// Public pages are static and re-render at least hourly, so an offer end
/// date takes effect without anyone touching the site. An admin save
/// refreshes them at once.
export const revalidate = 3600;

export default function SiteLayout({ children }: LayoutProps<"/">) {
  return (
    <>
      <Header />
      {children}
      <Footer />
      <Effects />
    </>
  );
}

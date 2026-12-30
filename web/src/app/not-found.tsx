import type { Metadata } from "next";
import { StudioFooter, StudioHeader } from "@/components/studio/Chrome";
import { Go, Shell, Top } from "@/components/studio/parts";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <Shell>
      <StudioHeader />
      <main id="main"><Top h="This page is not here" p="The link may be old or typed wrong. Go to the home page, or pick one from the menu above."><Go href="/">Go to the home page</Go></Top></main>
      <StudioFooter />
    </Shell>
  );
}

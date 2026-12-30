import type { MetadataRoute } from "next";
import { PAGES } from "@/lib/pages";
import { SITE_URL } from "@/lib/site";

/// Change this date when the pages change.
const CHANGED = new Date("2026-12-31");

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(PAGES).map((p) => ({ url: `${SITE_URL}${p.path === "/" ? "" : p.path}`, lastModified: CHANGED }));
}

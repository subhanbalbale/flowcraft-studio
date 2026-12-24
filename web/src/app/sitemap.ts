import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

const PAGES = ["", "/website-developer-navi-mumbai", "/seo-retainers", "/custom-software", "/work", "/work/shahi-durbar", "/reviews", "/starscanner", "/sitemaker", "/nfc", "/leadsflowpro", "/about", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: new Date("2026-12-24") }));
}

import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = { ar: SITE_URL, en: `${SITE_URL}/en` };
  return Object.values(languages).map((url) => ({ url, alternates: { languages } }));
}

import type { MetadataRoute } from "next";
import { localeUrl, type SeoLocale } from "@/lib/seo";

const locales: SeoLocale[] = ["fr", "en", "zh"];

const staticRoutes = ["", "/studio", "/work", "/contact", "/help", "/legal", "/privacy", "/blog"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return locales.flatMap((locale) =>
    staticRoutes.map((route) => ({
      url: localeUrl(locale, route),
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : route === "/contact" || route === "/work" ? 0.9 : 0.7,
    }))
  );
}

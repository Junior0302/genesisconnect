import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/lib/servicesSiteContent";
import { localeUrl, type SeoLocale } from "@/lib/seo";

const locales: SeoLocale[] = ["fr", "en", "zh"];

const staticRoutes = [
  "",
  "/studio",
  "/services",
  "/services/domaines",
  "/services/a-propos",
  "/services/faq",
  "/services/contact",
  "/work",
  "/contact",
  "/help",
  "/legal",
  "/privacy",
  "/cookies",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = locales.flatMap((locale) =>
    staticRoutes.map((route) => ({
      url: localeUrl(locale, route),
      lastModified: now,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority:
        route === ""
          ? 1
          : route === "/contact" || route === "/services" || route === "/work"
            ? 0.9
            : 0.7,
    }))
  );

  const serviceEntries = locales.flatMap((locale) =>
    serviceSlugs.map((slug) => ({
      url: localeUrl(locale, `/services/domaines/${slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }))
  );

  return [...staticEntries, ...serviceEntries];
}

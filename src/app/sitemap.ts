import type { MetadataRoute } from "next";
import { serviceSlugs } from "@/lib/servicesSiteContent";
import { localeUrl, type SeoLocale } from "@/lib/seo";

const locales: SeoLocale[] = ["fr", "en", "zh"];

const staticRoutes: Array<{
  route: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
}> = [
  { route: "", priority: 1, changeFrequency: "weekly" },
  { route: "/services", priority: 0.95, changeFrequency: "weekly" },
  { route: "/services/faq", priority: 0.9, changeFrequency: "weekly" },
  { route: "/services/domaines", priority: 0.9, changeFrequency: "weekly" },
  { route: "/contact", priority: 0.9, changeFrequency: "monthly" },
  { route: "/studio", priority: 0.8, changeFrequency: "monthly" },
  { route: "/work", priority: 0.8, changeFrequency: "monthly" },
  { route: "/help", priority: 0.75, changeFrequency: "monthly" },
  { route: "/services/a-propos", priority: 0.7, changeFrequency: "monthly" },
  { route: "/legal", priority: 0.3, changeFrequency: "yearly" },
  { route: "/privacy", priority: 0.3, changeFrequency: "yearly" },
  { route: "/cookies", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries = locales.flatMap((locale) =>
    staticRoutes.map(({ route, priority, changeFrequency }) => ({
      url: localeUrl(locale, route),
      lastModified: now,
      changeFrequency,
      priority: locale === "fr" ? priority : Math.max(0.4, priority - 0.05),
    }))
  );

  const serviceEntries = locales.flatMap((locale) =>
    serviceSlugs.map((slug) => ({
      url: localeUrl(locale, `/services/domaines/${slug}`),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: locale === "fr" ? 0.85 : 0.75,
    }))
  );

  return [...staticEntries, ...serviceEntries];
}

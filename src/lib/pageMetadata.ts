import type { Metadata } from "next";
import { siteUrl, type SeoLocale } from "@/lib/seo";

const locales = ["fr", "en", "zh"] as const;

const openGraphLocale: Record<SeoLocale, string> = {
  fr: "fr_FR",
  en: "en_US",
  zh: "zh_CN",
};

function asSeoLocale(locale: string): SeoLocale {
  return (locales as readonly string[]).includes(locale) ? (locale as SeoLocale) : "fr";
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.replace(/\/+$/, "");
}

function localizedUrl(locale: SeoLocale, path: string): string {
  const origin = siteUrl.replace(/\/+$/, "");
  return `${origin}/${locale}${normalizePath(path)}`;
}

function oneLine(value: string): string {
  return value.replace(/\s+/g, " ").trim();
}

export function buildPageMetadata(
  locale: string,
  path: string,
  title: string,
  description: string
): Metadata {
  const safeLocale = asSeoLocale(locale);
  const canonical = localizedUrl(safeLocale, path);
  const pageTitle = oneLine(title);
  const pageDescription = oneLine(description);

  return {
    title: { absolute: pageTitle },
    description: pageDescription,
    alternates: {
      canonical,
      languages: {
        "fr-FR": localizedUrl("fr", path),
        "en-US": localizedUrl("en", path),
        "zh-CN": localizedUrl("zh", path),
        "x-default": localizedUrl("fr", path),
      },
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: canonical,
      locale: openGraphLocale[safeLocale],
    },
    twitter: {
      title: pageTitle,
      description: pageDescription,
    },
  };
}

import type { Metadata } from "next";
import { absoluteUrl, siteName, siteUrl, type SeoLocale } from "@/lib/seo";

const locales = ["fr", "en", "zh"] as const;

const openGraphLocale: Record<SeoLocale, string> = {
  fr: "fr_FR",
  en: "en_US",
  zh: "zh_CN",
};

function asSeoLocale(locale: string): SeoLocale {
  return (locales as readonly string[]).includes(locale)
    ? (locale as SeoLocale)
    : "fr";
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
  const ogImage = absoluteUrl("/opengraph-image");
  const twitterImage = absoluteUrl("/twitter-image");

  return {
    title: { absolute: pageTitle },
    description: pageDescription,
    applicationName: siteName,
    authors: [{ name: siteName, url: siteUrl }],
    creator: siteName,
    publisher: siteName,
    category: "technology",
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
      type: "website",
      title: pageTitle,
      description: pageDescription,
      url: canonical,
      locale: openGraphLocale[safeLocale],
      siteName,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      images: [twitterImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

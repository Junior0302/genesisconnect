import { Metadata } from "next";

export type SeoLocale = "fr" | "en" | "zh";

export const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ?? "https://www.genesisconnectstudio.com";
export const siteName = "Genesis Connect";
export const businessEmail = "hello@genesisconnectstudio.com";

export type ServedLocation = {
  name: string;
  type: "City" | "AdministrativeArea";
  countryCode: "FR" | "CH" | "US";
};

export const aiSearchPlatforms = [
  "ChatGPT",
  "Gemini",
  "Claude",
  "Perplexity",
  "Bing AI",
] as const;

export const servedLocations: ServedLocation[] = [
  { name: "Paris", type: "City", countryCode: "FR" },
  { name: "Strasbourg", type: "City", countryCode: "FR" },
  { name: "Colmar", type: "City", countryCode: "FR" },
  { name: "Mulhouse", type: "City", countryCode: "FR" },
  { name: "Lyon", type: "City", countryCode: "FR" },
  { name: "Geneve", type: "City", countryCode: "CH" },
  { name: "Lausanne", type: "City", countryCode: "CH" },
  { name: "New York", type: "City", countryCode: "US" },
];

export const targetCities = servedLocations.map((location) => location.name);

export const studioKeywords = [
  "studio numerique",
  "experiences web immersives",
  "creation de site internet premium",
  "experiences 3D",
  "design digital",
  "identite numerique",
  "performance web",
  "Genesis Connect Studio",
];

export const serviceCatalog = [
  {
    slug: "creation-sites-internet",
    name: "Creation de sites internet",
    description:
      "Sites vitrines et plateformes premium alliant design, performance et image de marque.",
  },
  {
    slug: "experiences-3d",
    name: "Experiences 3D",
    description:
      "Univers immersifs et narration interactive pour des marques exigeantes.",
  },
];

export function absoluteUrl(path = "") {
  return new URL(path || "/", siteUrl).toString();
}

export function localeUrl(locale: SeoLocale, path = "") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return absoluteUrl(`/${locale}${normalizedPath === "/" ? "" : normalizedPath}`);
}

export const pageSeo: Record<
  string,
  Record<
    SeoLocale,
    {
      title: string;
      description: string;
    }
  >
> = {
  "/": {
    fr: {
      title: "Genesis Connect | Sites premium et experiences 3D",
      description:
        "Studio numerique premium : creation de sites internet haut de gamme et experiences 3D immersives pour marques exigeantes.",
    },
    en: {
      title: "Genesis Connect | Premium websites and 3D experiences",
      description:
        "Premium digital studio crafting high-end websites and immersive 3D experiences for demanding brands.",
    },
    zh: {
      title: "Genesis Connect | 高端网站与 3D 体验",
      description:
        "高端数字工作室：为高要求品牌打造高端网站与沉浸式 3D 体验。",
    },
  },
  "/studio": {
    fr: {
      title: "Studio | Genesis Connect",
      description:
        "Decouvrez l'approche Genesis Connect : exigence, narration digitale et execution premium du concept a l'impact.",
    },
    en: {
      title: "Studio | Genesis Connect",
      description:
        "Discover the Genesis Connect approach: craft, digital storytelling and premium execution from idea to impact.",
    },
    zh: {
      title: "Studio | Genesis Connect",
      description: "了解 Genesis Connect 的方法：从创意到影响的高端数字叙事与执行。",
    },
  },
  "/work": {
    fr: {
      title: "Projets | Genesis Connect",
      description:
        "Selection de projets web et experiences digitales concus par Genesis Connect Studio.",
    },
    en: {
      title: "Work | Genesis Connect",
      description:
        "Selected web projects and digital experiences crafted by Genesis Connect Studio.",
    },
    zh: {
      title: "项目 | Genesis Connect",
      description: "Genesis Connect Studio 精选网页与数字体验项目。",
    },
  },
  "/services": {
    fr: {
      title: "Services | Genesis Connect",
      description:
        "Creation de sites internet premium et experiences 3D immersives par Genesis Connect Studio.",
    },
    en: {
      title: "Services | Genesis Connect",
      description:
        "Premium website creation and immersive 3D experiences by Genesis Connect Studio.",
    },
    zh: {
      title: "服务 | Genesis Connect",
      description: "Genesis Connect Studio 提供高端网站建设与沉浸式 3D 体验。",
    },
  },
  "/contact": {
    fr: {
      title: "Contact | Genesis Connect",
      description:
        "Parlez-nous de votre site internet premium ou de votre experience 3D immersive.",
    },
    en: {
      title: "Contact | Genesis Connect",
      description:
        "Tell us about your premium website or immersive 3D experience project.",
    },
    zh: {
      title: "联系 | Genesis Connect",
      description: "欢迎联系我们，讨论高端网站或沉浸式 3D 体验项目。",
    },
  },
  "/help": {
    fr: {
      title: "Help | Genesis Connect",
      description:
        "Soutien accessible pour sites internet et experiences 3D, reserve aux projets clairs a budget limite.",
    },
    en: {
      title: "Help | Genesis Connect",
      description:
        "Accessible support for websites and 3D experiences, for clear projects with limited budgets.",
    },
    zh: {
      title: "Help | Genesis Connect",
      description: "面向预算有限、目标清晰的网站与 3D 体验支持。",
    },
  },
  "/legal": {
    fr: {
      title: "Mentions legales | Genesis Connect",
      description: "Mentions legales et informations editeur du site Genesis Connect.",
    },
    en: {
      title: "Legal | Genesis Connect",
      description: "Legal notices and publisher information for the Genesis Connect website.",
    },
    zh: {
      title: "法律信息 | Genesis Connect",
      description: "Genesis Connect 网站法律声明与发布者信息。",
    },
  },
};

export function buildPageMetadata(
  locale: SeoLocale,
  path: string,
  extras: Metadata = {}
): Metadata {
  const seo = pageSeo[path]?.[locale] ?? pageSeo["/"][locale];
  const canonical = localeUrl(locale, path === "/" ? "" : path);

  return {
    title: seo.title,
    description: seo.description,
    alternates: {
      canonical,
      languages: {
        "fr-FR": localeUrl("fr", path === "/" ? "" : path),
        "en-US": localeUrl("en", path === "/" ? "" : path),
        "zh-CN": localeUrl("zh", path === "/" ? "" : path),
      },
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
    },
    ...extras,
  };
}

const verification = process.env.GOOGLE_SITE_VERIFICATION
  ? { google: process.env.GOOGLE_SITE_VERIFICATION }
  : undefined;

export const defaultSEO: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  themeColor: "#2A1C15",
  title: {
    default: "Genesis Connect | Studio numerique premium",
    template: "%s | Genesis Connect",
  },
  description:
    "Genesis Connect est un studio numerique premium specialise dans les experiences web immersives, les sites haut de gamme, le developpement web et la performance digitale.",
  keywords: [siteName, ...studioKeywords, ...targetCities],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "design",
  alternates: {
    canonical: siteUrl,
    languages: {
      "fr-FR": `${siteUrl}/fr`,
      "en-US": `${siteUrl}/en`,
      "zh-CN": `${siteUrl}/zh`,
    },
  },
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/images/favicon/9.png", type: "image/png", sizes: "192x192" },
      { url: "/images/favicon/10.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png", sizes: "512x512" }],
    shortcut: ["/icon.png"],
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: siteUrl,
    siteName,
    title: "Genesis Connect | Studio numerique premium",
    description:
      "Experiences web immersives, sites haut de gamme, developpement sur mesure et performance digitale.",
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: `${siteName} - studio numerique premium`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Genesis Connect | Studio numerique premium",
    description:
      "Studio numerique premium : experiences immersives, web haut de gamme et performance.",
    images: [absoluteUrl("/twitter-image")],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  ...(verification ? { verification } : {}),
};

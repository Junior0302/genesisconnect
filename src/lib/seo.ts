import { Metadata } from "next";

export type SeoLocale = "fr" | "en" | "zh";

export const productionSiteUrl = "https://www.genesisconnectstudio.com";
export const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? productionSiteUrl;
export const siteName = "Genesis Connect";
export const businessEmail = "contact@genesisconnectstudio.com";
export const helpEmail = "hello@genesisconnectstudio.com";
export const businessPhone = "+33 6 99 24 65 85";
export const businessPhoneHref = "tel:+33699246585";
export const companySiren = "849245899";
export const companySiret = "84924589900018";
export const companyNaf = "6201Z";
export const companyLegalName = "Tamba Niaty Junior";
export const formSubmitId = "e20c3b72cbb481eb03bfe0b20e1b238f";

export const studioAddress = {
  streetAddress: "29 rue Tronchet",
  addressLocality: "Paris",
  postalCode: "75008",
  addressRegion: "Île-de-France",
  addressCountry: "FR" as const,
  latitude: 48.8738,
  longitude: 2.3254,
};

export type ServedLocation = {
  name: string;
  type: "City" | "AdministrativeArea" | "Country" | "Place";
  countryCode?: "FR" | "CH" | "DE" | "US";
};

/** Zones réellement desservies depuis Paris (à distance), pas des agences locales. */
export const servedLocations: ServedLocation[] = [
  { name: "Paris", type: "City", countryCode: "FR" },
  { name: "Île-de-France", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Strasbourg", type: "City", countryCode: "FR" },
  { name: "France", type: "Country", countryCode: "FR" },
  { name: "Switzerland", type: "Country", countryCode: "CH" },
  { name: "Germany", type: "Country", countryCode: "DE" },
  { name: "Europe", type: "Place" },
  { name: "United States", type: "Country", countryCode: "US" },
];

export const targetCities = servedLocations
  .filter((location) => location.type === "City")
  .map((location) => location.name);

export const studioKeywords = [
  "création de site internet premium Paris",
  "agence web premium Paris",
  "site vitrine haut de gamme sur mesure",
  "studio digital expériences 3D Paris",
  "développement site web immersif",
  "création site internet luxe",
  "expérience 3D immersive WebGL",
  "refonte site internet premium",
  "agence webgl Paris",
  "luxury website design Paris",
  "premium web design agency France",
  "immersive 3D website studio",
  "création site internet Strasbourg",
  "agence web Suisse Allemagne",
];

export const serviceCatalog = [
  {
    slug: "creation-sites-internet",
    name: "Création de sites internet premium",
    description:
      "Sites vitrine haut de gamme, refontes et présences digitales sur mesure pour marques exigeantes.",
  },
  {
    slug: "developpement-web-applications",
    name: "Développement web sur mesure",
    description:
      "Plateformes web, applications et expériences digitales conçues pour la performance et la longévité.",
  },
  {
    slug: "experiences-3d",
    name: "Expériences 3D immersives",
    description:
      "Univers interactifs, narration spatiale et expériences WebGL pour des marques premium.",
  },
];

export function absoluteUrl(path = "") {
  return new URL(path || "/", siteUrl).toString();
}

export function localeUrl(locale: SeoLocale, path = "") {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return absoluteUrl(`/${locale}${normalizedPath === "/" ? "" : normalizedPath}`);
}

export function pageAlternates(locale: SeoLocale, path = "") {
  return {
    canonical: localeUrl(locale, path),
    languages: {
      "fr-FR": localeUrl("fr", path),
      "en-US": localeUrl("en", path),
      "zh-CN": localeUrl("zh", path),
      "x-default": localeUrl("fr", path),
    },
  };
}

export function buildPageMetadata(
  locale: SeoLocale,
  path: string,
  seo: { title: string; description: string }
): Metadata {
  const alternates = pageAlternates(locale, path);

  return {
    title: seo.title,
    description: seo.description,
    alternates,
    openGraph: {
      type: "website",
      locale,
      url: alternates.canonical,
      siteName,
      title: seo.title,
      description: seo.description,
      images: [
        {
          url: absoluteUrl("/opengraph-image"),
          width: 1200,
          height: 630,
          alt: `${siteName} — studio numérique premium, sites web et expériences 3D`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [absoluteUrl("/twitter-image")],
    },
  };
}

export const pageSeo: Record<
  string,
  Record<SeoLocale, { title: string; description: string }>
> = {
  "/": {
    fr: {
      title: "Création de site internet premium et expériences 3D à Paris | Genesis Connect",
      description:
        "Studio numérique premium à Paris. Sites internet haut de gamme, sites vitrine sur mesure et expériences 3D immersives pour marques en France, en Europe et à l'international.",
    },
    en: {
      title: "Premium website design studio in Paris | Genesis Connect",
      description:
        "A premium digital studio in Paris. High-end websites, custom showcase sites and immersive 3D experiences for brands in France, Europe and internationally.",
    },
    zh: {
      title: "巴黎高端网站设计工作室 | Genesis Connect",
      description:
        "位于巴黎的高端数字工作室。为高要求品牌打造高端网站、定制展示站与沉浸式 3D 体验。",
    },
  },
  "/studio": {
    fr: {
      title: "Le studio | Genesis Connect Paris",
      description:
        "Genesis Connect est un studio digital à Paris. Sites web premium et expériences 3D immersives pour des marques en France, Suisse, Allemagne, Europe et États-Unis.",
    },
    en: {
      title: "The studio | Genesis Connect Paris",
      description:
        "Genesis Connect is a digital studio in Paris. Premium websites and immersive 3D experiences for brands in France, Switzerland, Germany, Europe and the United States.",
    },
    zh: {
      title: "工作室 | Genesis Connect",
      description:
        "Genesis Connect 是一家位于巴黎的数字工作室，专注于高端网站与沉浸式 3D 体验。",
    },
  },
  "/work": {
    fr: {
      title: "Projets | Sites web premium et expériences 3D",
      description:
        "Sélection de sites internet haut de gamme et d'expériences digitales immersives conçus par Genesis Connect.",
    },
    en: {
      title: "Work | Premium websites and 3D experiences",
      description:
        "Selected high-end websites and immersive digital experiences designed by Genesis Connect.",
    },
    zh: {
      title: "作品 | 高端网站与 3D 体验",
      description:
        "Genesis Connect 打造的高端网站与沉浸式数字体验精选。",
    },
  },
  "/contact": {
    fr: {
      title: "Contact | Projet web premium — Paris, France & international",
      description:
        "Démarrez un projet de site internet premium, de plateforme sur mesure ou d'expérience 3D. Studio à Paris, clients en France, Europe et États-Unis.",
    },
    en: {
      title: "Contact | Start a premium web project from Paris",
      description:
        "Tell us about your premium website, custom platform or 3D experience. A Paris studio working with clients in France, Europe and the United States.",
    },
    zh: {
      title: "联系 | 启动高端网站项目",
      description:
        "告诉我们您的高端网站、定制平台或 3D 体验项目。工作室位于巴黎。",
    },
  },
  "/help": {
    fr: {
      title: "Help | Accompagnement digital pour projets naissants",
      description:
        "Genesis Connect accompagne certains entrepreneurs et associations dans la création d'une présence web claire, premium et réaliste.",
    },
    en: {
      title: "Help | Digital support for emerging projects",
      description:
        "Genesis Connect supports selected founders and associations in building a clear, premium and realistic web presence.",
    },
    zh: {
      title: "Help | 面向早期项目的数字支持",
      description:
        "Genesis Connect 为部分创业者与协会提供清晰、高端且务实的网站支持。",
    },
  },
  "/legal": {
    fr: {
      title: "Mentions légales | Genesis Connect",
      description:
        "Éditeur, hébergeur, propriété intellectuelle, données personnelles et cookies du site Genesis Connect Studio, 29 rue Tronchet, 75008 Paris.",
    },
    en: {
      title: "Legal notice | Genesis Connect",
      description:
        "Publisher, hosting, intellectual property, personal data and cookies for the Genesis Connect Studio website, 29 rue Tronchet, 75008 Paris.",
    },
    zh: {
      title: "法律信息 | Genesis Connect",
      description:
        "Genesis Connect Studio 网站的出版方、托管、知识产权、个人数据与 Cookie 说明。地址：29 rue Tronchet, 75008 Paris。",
    },
  },
  "/privacy": {
    fr: {
      title: "Politique de confidentialité | Genesis Connect",
      description:
        "RGPD : données collectées, finalités, cookies, Google Analytics, Google Ads, FormSubmit, durées de conservation et vos droits.",
    },
    en: {
      title: "Privacy policy | Genesis Connect",
      description:
        "GDPR: data collected, purposes, cookies, Google Analytics, Google Ads, FormSubmit, retention periods and your rights.",
    },
    zh: {
      title: "隐私政策 | Genesis Connect",
      description:
        "GDPR：收集的数据、用途、Cookie、Google Analytics、Google Ads、FormSubmit、保存期限与您的权利。",
    },
  },
};

const verification = process.env.GOOGLE_SITE_VERIFICATION
  ? { google: process.env.GOOGLE_SITE_VERIFICATION }
  : undefined;

export const defaultSEO: Metadata = {
  metadataBase: new URL(siteUrl),
  applicationName: siteName,
  title: {
    default: "Création de site internet premium et expériences 3D à Paris | Genesis Connect",
    template: "%s | Genesis Connect",
  },
  description:
    "Studio numérique premium à Paris. Sites internet haut de gamme, sites vitrine sur mesure et expériences 3D immersives pour marques exigeantes.",
  keywords: studioKeywords,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "design",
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
    title: "Création de site internet premium et expériences 3D à Paris | Genesis Connect",
    description:
      "Studio numérique premium. Sites internet haut de gamme et expériences 3D immersives pour marques exigeantes.",
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: `${siteName} — studio numérique premium, sites web et expériences 3D`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Création de site internet premium et expériences 3D à Paris | Genesis Connect",
    description:
      "Studio numérique premium. Sites internet haut de gamme et expériences 3D immersives.",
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
  other: {
    "geo.region": "FR-IDF",
    "geo.placename": "Paris",
    "geo.position": `${studioAddress.latitude};${studioAddress.longitude}`,
    ICBM: `${studioAddress.latitude}, ${studioAddress.longitude}`,
  },
  ...(verification ? { verification } : {}),
};

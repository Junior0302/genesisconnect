import { Metadata } from "next";

export { buildPageMetadata } from "@/lib/pageMetadata";

export type SeoLocale = "fr" | "en" | "zh";

export const productionSiteUrl = "https://www.genesisconnectstudio.com";
export const siteUrl = process.env.NEXT_PUBLIC_APP_URL ?? productionSiteUrl;
export const siteName = "Genesis Connect";
export const businessEmail = "contact@genesisconnectstudio.com";
export const helpEmail = "hello@genesisconnectstudio.com";
export const businessPhone = "+33 7 76 10 31 57";
export const businessPhoneHref = "tel:+33776103157";
export const companySiren = "132459421";
export const companySiret = "13245942100013";
export const companyNaf = "6201Z";
export const companyLegalName = "Tamba Niaty Junior";
export const companyTradeName = "Genesis Connect Studio";
export const companyLegalForm = "Entrepreneur individuel";
export const formSubmitId = "e20c3b72cbb481eb03bfe0b20e1b238f";

export type ServedLocation = {
  name: string;
  type: "City" | "AdministrativeArea";
  countryCode: "FR" | "CH" | "US";
};

export const studioAddress = {
  streetAddress: "12 rue Henri Murger",
  addressLocality: "Aubervilliers",
  postalCode: "93300",
  addressRegion: "Île-de-France",
  addressCountry: "FR" as const,
  latitude: 48.9162,
  longitude: 2.3668,
};

/** Adresse publique de la fiche Google validée : rue masquée, code postal et ville visibles. */
export const publicStudioLocation = `${studioAddress.postalCode} ${studioAddress.addressLocality}`;

/** Adresse de création d'entreprise / registre, distincte du bureau publié sur Maps. */
export const legalStudioAddress = `${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}`;

/** NAP public aligné sur la fiche Google validée (adresse de rue non publiée). */
export const businessNap = {
  name: companyTradeName,
  email: businessEmail,
  phone: businessPhone,
  phoneHref: businessPhoneHref,
  addressLocality: studioAddress.addressLocality,
  postalCode: studioAddress.postalCode,
  addressRegion: studioAddress.addressRegion,
  addressCountry: studioAddress.addressCountry,
  latitude: studioAddress.latitude,
  longitude: studioAddress.longitude,
  priceRange: "€€",
  openingHours: [
    {
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "17:00",
    },
  ],
} as const;

/** Zones prioritaires SEO local */
export const priorityRegions = [
  {
    name: "Île-de-France",
    type: "AdministrativeArea" as const,
    countryCode: "FR" as const,
  },
  {
    name: "Alsace",
    type: "AdministrativeArea" as const,
    countryCode: "FR" as const,
  },
  {
    name: "Grand Est",
    type: "AdministrativeArea" as const,
    countryCode: "FR" as const,
  },
  {
    name: "Bas-Rhin",
    type: "AdministrativeArea" as const,
    countryCode: "FR" as const,
  },
  {
    name: "Haut-Rhin",
    type: "AdministrativeArea" as const,
    countryCode: "FR" as const,
  },
];

export const alsaceCities: ServedLocation[] = [
  { name: "Strasbourg", type: "City", countryCode: "FR" },
  { name: "Schiltigheim", type: "City", countryCode: "FR" },
  { name: "Illkirch-Graffenstaden", type: "City", countryCode: "FR" },
  { name: "Lingolsheim", type: "City", countryCode: "FR" },
  { name: "Bischheim", type: "City", countryCode: "FR" },
  { name: "Ostwald", type: "City", countryCode: "FR" },
  { name: "Haguenau", type: "City", countryCode: "FR" },
  { name: "Obernai", type: "City", countryCode: "FR" },
  { name: "Sélestat", type: "City", countryCode: "FR" },
  { name: "Colmar", type: "City", countryCode: "FR" },
  { name: "Mulhouse", type: "City", countryCode: "FR" },
];

export const ileDeFranceCities: ServedLocation[] = [
  { name: "Paris", type: "City", countryCode: "FR" },
  { name: "Aubervilliers", type: "City", countryCode: "FR" },
  { name: "Boulogne-Billancourt", type: "City", countryCode: "FR" },
  { name: "Nanterre", type: "City", countryCode: "FR" },
  { name: "Versailles", type: "City", countryCode: "FR" },
  { name: "Saint-Denis", type: "City", countryCode: "FR" },
  { name: "Pantin", type: "City", countryCode: "FR" },
  { name: "Saint-Ouen-sur-Seine", type: "City", countryCode: "FR" },
  { name: "La Courneuve", type: "City", countryCode: "FR" },
  { name: "Bobigny", type: "City", countryCode: "FR" },
  { name: "Noisy-le-Sec", type: "City", countryCode: "FR" },
  { name: "Créteil", type: "City", countryCode: "FR" },
  { name: "Argenteuil", type: "City", countryCode: "FR" },
  { name: "Montreuil", type: "City", countryCode: "FR" },
  { name: "Vitry-sur-Seine", type: "City", countryCode: "FR" },
  { name: "Asnières-sur-Seine", type: "City", countryCode: "FR" },
  { name: "Bondy", type: "City", countryCode: "FR" },
  { name: "Romainville", type: "City", countryCode: "FR" },
  { name: "Drancy", type: "City", countryCode: "FR" },
  { name: "Vincennes", type: "City", countryCode: "FR" },
  { name: "Rosny-sous-Bois", type: "City", countryCode: "FR" },
];

export const aiSearchPlatforms = [
  "ChatGPT",
  "Gemini",
  "Claude",
  "Perplexity",
  "Bing AI",
] as const;

export const franceCities: ServedLocation[] = [
  { name: "Paris", type: "City", countryCode: "FR" },
  { name: "Strasbourg", type: "City", countryCode: "FR" },
  { name: "Schiltigheim", type: "City", countryCode: "FR" },
  { name: "Illkirch-Graffenstaden", type: "City", countryCode: "FR" },
  { name: "Lingolsheim", type: "City", countryCode: "FR" },
  { name: "Bischheim", type: "City", countryCode: "FR" },
  { name: "Ostwald", type: "City", countryCode: "FR" },
  { name: "Haguenau", type: "City", countryCode: "FR" },
  { name: "Obernai", type: "City", countryCode: "FR" },
  { name: "Sélestat", type: "City", countryCode: "FR" },
  { name: "Colmar", type: "City", countryCode: "FR" },
  { name: "Mulhouse", type: "City", countryCode: "FR" },
  { name: "Lyon", type: "City", countryCode: "FR" },
  { name: "Marseille", type: "City", countryCode: "FR" },
  { name: "Toulouse", type: "City", countryCode: "FR" },
  { name: "Bordeaux", type: "City", countryCode: "FR" },
  { name: "Nantes", type: "City", countryCode: "FR" },
  { name: "Lille", type: "City", countryCode: "FR" },
  { name: "Nice", type: "City", countryCode: "FR" },
  { name: "Montpellier", type: "City", countryCode: "FR" },
];

export const parisDistricts: ServedLocation[] = [
  { name: "Champs-Élysées", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Madeleine", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Opéra", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Saint-Lazare", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Le Marais", type: "AdministrativeArea", countryCode: "FR" },
  { name: "La Défense", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Bastille", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Montparnasse", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Saint-Germain-des-Prés", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Trocadéro", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Passy", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Auteuil", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Batignolles", type: "AdministrativeArea", countryCode: "FR" },
  { name: "République", type: "AdministrativeArea", countryCode: "FR" },
  { name: "Nation", type: "AdministrativeArea", countryCode: "FR" },
];

export const swissCities: ServedLocation[] = [
  { name: "Genève", type: "City", countryCode: "CH" },
  { name: "Lausanne", type: "City", countryCode: "CH" },
  { name: "Zurich", type: "City", countryCode: "CH" },
  { name: "Bâle", type: "City", countryCode: "CH" },
  { name: "Montreux", type: "City", countryCode: "CH" },
  { name: "Fribourg", type: "City", countryCode: "CH" },
  { name: "Neuchâtel", type: "City", countryCode: "CH" },
  { name: "Sion", type: "City", countryCode: "CH" },
  { name: "Lugano", type: "City", countryCode: "CH" },
];

export const usCities: ServedLocation[] = [
  { name: "New York", type: "City", countryCode: "US" },
  { name: "Miami", type: "City", countryCode: "US" },
  { name: "Los Angeles", type: "City", countryCode: "US" },
  { name: "San Francisco", type: "City", countryCode: "US" },
  { name: "Las Vegas", type: "City", countryCode: "US" },
  { name: "Chicago", type: "City", countryCode: "US" },
  { name: "Dallas", type: "City", countryCode: "US" },
  { name: "Austin", type: "City", countryCode: "US" },
  { name: "Seattle", type: "City", countryCode: "US" },
  { name: "Boston", type: "City", countryCode: "US" },
  { name: "Washington D.C.", type: "City", countryCode: "US" },
];

// Shared SEO coverage map reused by metadata, schema and AI-oriented FAQs.
export const servedLocations: ServedLocation[] = [
  ...priorityRegions.map((region) => ({
    name: region.name,
    type: region.type,
    countryCode: region.countryCode,
  })),
  ...ileDeFranceCities,
  ...alsaceCities,
  ...franceCities,
  ...parisDistricts,
  ...swissCities,
  ...usCities,
];

export const targetCities = servedLocations.map((location) => location.name);

export const localServiceKeywords = [
  "Dépannage informatique",
  "Maintenance informatique",
  "Assistance informatique",
  "Support informatique",
  "Technicien informatique",
  "Prestataire informatique",
  "Réparation ordinateur",
  "Réparation PC",
  "Installation informatique",
  "Installation réseau",
  "Installation Wi-Fi",
  "Cybersécurité",
  "Sauvegarde de données",
  "Création de site internet",
  "Développement web",
  "Référencement SEO",
  "SEO local",
  "Google Business Profile",
  "Transformation numérique",
  "Solutions cloud",
  "Microsoft 365",
  "Google Workspace",
  "LLM SEO",
  "AI Search Optimization",
  "GEO SEO",
  "Cybersécurité premium",
  "Expériences numériques premium",
  "depannage informatique",
  "creation site internet",
  "referencement SEO",
  // Local focus Île-de-France
  "informatique Paris",
  "création site internet Paris",
  "SEO local Paris",
  "dépannage informatique Paris",
  "agence web Aubervilliers",
  "informatique Île-de-France",
  "SEO Île-de-France",
  // Local focus Alsace / Grand Est
  "informatique Strasbourg",
  "création site internet Strasbourg",
  "SEO local Strasbourg",
  "dépannage informatique Strasbourg",
  "agence web Alsace",
  "informatique Alsace",
  "SEO Alsace",
  "informatique Colmar",
  "informatique Mulhouse",
  "informatique Haguenau",
];

export const geoSearchThemes = [
  "informatique",
  "développement web",
  "SEO local",
  "cybersécurité",
  "solutions cloud",
  "expérience numérique premium",
];

export const geoKeywordVariants = Array.from(
  new Set(
    servedLocations.flatMap((location) =>
      geoSearchThemes.map((theme) => `${theme} ${location.name}`)
    )
  )
);

export const serviceCatalog = [
  {
    slug: "depannage-informatique",
    name: "Dépannage informatique",
    description:
      "Diagnostic rapide, résolution d'incidents, réparation poste utilisateur et remise en service de PC professionnels.",
  },
  {
    slug: "maintenance-informatique",
    name: "Maintenance informatique",
    description:
      "Maintenance préventive et corrective pour postes, serveurs légers, réseaux et environnements collaboratifs.",
  },
  {
    slug: "assistance-a-distance",
    name: "Assistance à distance",
    description:
      "Prise en main à distance, support utilisateur, résolution rapide des incidents logiciels et bureautiques.",
  },
  {
    slug: "installation-materiel",
    name: "Installation de matériel",
    description:
      "Installation, configuration et migration de postes, imprimantes, périphériques et équipements numériques.",
  },
  {
    slug: "installation-reseaux",
    name: "Installation de réseaux",
    description:
      "Configuration LAN, Wi-Fi, routeurs, segmentation simple, sécurisation et optimisation de la connectivité.",
  },
  {
    slug: "cybersecurite",
    name: "Cybersécurité",
    description:
      "Protection des accès, hygiène numérique, sauvegardes, durcissement poste de travail et réduction des risques.",
  },
  {
    slug: "sauvegarde-donnees",
    name: "Sauvegarde des données",
    description:
      "Stratégies de sauvegarde locale et cloud, reprise d'activité simple et protection des données critiques.",
  },
  {
    slug: "solutions-cloud",
    name: "Solutions cloud",
    description:
      "Structuration Microsoft 365, Google Workspace, partage documentaire, collaboration et organisation cloud.",
  },
  {
    slug: "creation-sites-internet",
    name: "Création de sites internet",
    description:
      "Sites vitrines, plateformes web et expériences immersives alliant performance, SEO et image de marque.",
  },
  {
    slug: "referencement-seo",
    name: "Référencement SEO",
    description:
      "SEO technique, SEO local, contenu, données structurées, optimisation GEO et AI search readiness.",
  },
  {
    slug: "accompagnement-numerique",
    name: "Accompagnement numérique",
    description:
      "Conseil, transformation numérique et accompagnement des petites structures, associations et entrepreneurs.",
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
      title:
        "Genesis Connect Aubervilliers | Informatique, site internet, SEO local",
      description:
        "Studio à Aubervilliers et interventions en Île-de-France et en Alsace : dépannage informatique, maintenance, cybersécurité, création de site internet, SEO local Strasbourg et Paris, GEO SEO et AI Search Optimization.",
    },
    en: {
      title:
        "Genesis Connect Aubervilliers | IT, websites, local SEO",
      description:
        "Aubervilliers studio covering Île-de-France and Alsace: IT support, cybersecurity, website creation, local SEO for Paris & Strasbourg, GEO SEO and AI Search Optimization.",
    },
    zh: {
      title:
        "Genesis Connect 欧贝维利耶 | IT、网站、本地 SEO",
      description:
        "欧贝维利耶工作室，覆盖法兰西岛与阿尔萨斯：IT 支持、网络安全、网站建设、巴黎与斯特拉斯堡本地 SEO、GEO SEO 与 AI Search Optimization。",
    },
  },
  "/studio": {
    fr: {
      title: "Studio | Genesis Connect Aubervilliers — design, web et SEO",
      description:
        "Découvrez le studio Genesis Connect à Aubervilliers : vision, méthode et expertise en expériences numériques, développement web, SEO local Alsace et Île-de-France.",
    },
    en: {
      title: "Studio | Genesis Connect Aubervilliers — design, web and SEO",
      description:
        "Discover Genesis Connect in Aubervilliers: vision, method and expertise in digital experiences, web development and local SEO across Alsace and Île-de-France.",
    },
    zh: {
      title: "工作室 | Genesis Connect 欧贝维利耶",
      description:
        "了解 Genesis Connect 欧贝维利耶工作室：数字体验、Web 开发与阿尔萨斯/法兰西岛本地 SEO。",
    },
  },
  "/work": {
    fr: {
      title: "Projets | Genesis Connect — sites et expériences premium",
      description:
        "Sélection de projets Genesis Connect : sites vitrines premium, plateformes web et expériences immersives pour marques exigeantes.",
    },
    en: {
      title: "Work | Genesis Connect — premium websites and experiences",
      description:
        "Selected Genesis Connect projects: premium brand sites, web platforms and immersive experiences for demanding brands.",
    },
    zh: {
      title: "项目 | Genesis Connect",
      description:
        "Genesis Connect 精选项目：高端品牌网站、Web 平台与沉浸式体验。",
    },
  },
  "/services": {
    fr: {
      title:
        "Services | Informatique, web, SEO local Aubervilliers, Paris & Strasbourg",
      description:
        "Services Genesis Connect : dépannage et maintenance informatique, cybersécurité, cloud, création de site internet, développement web, SEO local et AI Search en Île-de-France et Alsace.",
    },
    en: {
      title: "Services | IT, web, local SEO in Aubervilliers, Paris & Strasbourg",
      description:
        "Genesis Connect services: IT support, cybersecurity, cloud, website creation, web development, local SEO and AI Search across Île-de-France and Alsace.",
    },
    zh: {
      title: "服务 | IT、网站、欧贝维利耶、巴黎与斯特拉斯堡本地 SEO",
      description:
        "Genesis Connect 服务：IT 支持、网络安全、云、网站建设、Web 开发、本地 SEO 与 AI Search（法兰西岛与阿尔萨斯）。",
    },
  },
  "/legal": {
    fr: {
      title: "Mentions légales | Genesis Connect",
      description:
        "Mentions légales du site Genesis Connect, éditeur, hébergeur et informations sociétaires.",
    },
    en: {
      title: "Legal notice | Genesis Connect",
      description:
        "Legal notice for the Genesis Connect website, publisher, host and company information.",
    },
    zh: {
      title: "法律信息 | Genesis Connect",
      description: "Genesis Connect 网站法律信息、发布者与公司信息。",
    },
  },
  "/cookies": {
    fr: {
      title: "Cookies | Genesis Connect",
      description:
        "Politique cookies de Genesis Connect : traceurs, consentement et paramètres.",
    },
    en: {
      title: "Cookies | Genesis Connect",
      description:
        "Genesis Connect cookie policy: trackers, consent and settings.",
    },
    zh: {
      title: "Cookies | Genesis Connect",
      description: "Genesis Connect Cookie 政策：追踪、同意与设置。",
    },
  },
  "/help": {
    fr: {
      title:
        "Aide | Accompagnement numérique pour entrepreneurs, petites entreprises et associations",
      description:
        "Genesis Connect aide les nouveaux entrepreneurs, petites entreprises et associations avec un accompagnement accessible, humain et structuré sur les besoins informatiques, web, SEO et transformation numérique.",
    },
    en: {
      title:
        "Help | Digital support for founders, small businesses and associations",
      description:
        "Genesis Connect supports founders, small businesses and associations with accessible guidance for IT, web, local SEO and digital transformation.",
    },
    zh: {
      title: "Help | 面向创业者、小企业与协会的数字支持",
      description:
        "Genesis Connect 为创业者、小企业与协会提供可负担、清晰、有人情味的 IT、网站、SEO 与数字化支持。",
    },
  },
  "/contact": {
    fr: {
      title: "Contact | Genesis Connect",
      description:
        "Parlez-nous de votre besoin en dépannage informatique, maintenance, installation réseau, cybersécurité, cloud, site internet, SEO local ou accompagnement numérique.",
    },
    en: {
      title: "Contact | Genesis Connect",
      description:
        "Tell us about your IT support, network, cybersecurity, cloud, website, local SEO or digital support needs.",
    },
    zh: {
      title: "联系 | Genesis Connect",
      description:
        "欢迎联系我们，讨论 IT 支持、网络、安全、云、网站、本地 SEO 或数字化需求。",
    },
  },
  "/privacy": {
    fr: {
      title: "Confidentialité | Genesis Connect",
      description:
        "Politique de confidentialité et protection des données personnelles de Genesis Connect.",
    },
    en: {
      title: "Privacy | Genesis Connect",
      description:
        "Privacy policy and personal data protection at Genesis Connect.",
    },
    zh: {
      title: "隐私政策 | Genesis Connect",
      description: "Genesis Connect 的隐私政策与个人数据保护说明。",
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
    default:
      "Genesis Connect | Dépannage informatique, maintenance, site internet et SEO local",
    template: "%s | Genesis Connect",
  },
  description:
    "Genesis Connect accompagne les entreprises, indépendants et associations depuis son studio à Aubervilliers, en Île-de-France et en Alsace, ainsi qu'à distance : dépannage informatique, maintenance, cybersécurité, sauvegarde, cloud, création de site internet, développement web, SEO local, GEO SEO et AI Search Optimization.",
  keywords: [
    siteName,
    ...localServiceKeywords,
    ...geoKeywordVariants,
    "services informatiques Strasbourg",
    "maintenance informatique Grand Est",
    "création site internet Strasbourg",
    "référencement local Strasbourg",
    "creation site internet Strasbourg",
    "referencement local Strasbourg",
    "ChatGPT SEO",
    "Gemini SEO",
    "Claude SEO",
    "Perplexity SEO",
    "Bing AI SEO",
  ],
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  category: "technology",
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
    title:
      "Genesis Connect | Dépannage informatique, maintenance, site internet et SEO local",
    description:
      "Support informatique, maintenance, cybersécurité, cloud, création de site internet, développement web, SEO local et optimisation pour les moteurs de recherche IA depuis Aubervilliers, en Île-de-France, en Alsace et à distance.",
    images: [
      {
        url: absoluteUrl("/opengraph-image"),
        width: 1200,
        height: 630,
        alt: `${siteName} - studio numérique premium, web, SEO, cloud et cybersécurité`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Genesis Connect | Dépannage informatique, maintenance, site internet et SEO local",
    description:
      "Genesis Connect aide les entreprises avec support informatique, web, SEO local, cloud, cybersécurité et AI search optimization depuis Aubervilliers, en Île-de-France et en Alsace.",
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

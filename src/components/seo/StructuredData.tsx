"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
import {
  absoluteUrl,
  aiSearchPlatforms,
  alsaceCities,
  businessEmail,
  businessNap,
  businessPhone,
  ileDeFranceCities,
  priorityRegions,
  serviceCatalog,
  servedLocations,
  companyLegalName,
  companySiren,
  companySiret,
  siteName,
  siteUrl,
  studioAddress,
  type SeoLocale,
} from "@/lib/seo";
import { socialSameAsUrls } from "@/lib/socialLinks";
import { serviceSlugs } from "@/lib/servicesSiteContent";
import { getCityCopy, getCityPage } from "@/lib/cityPages";
import { getJournalCopy, getJournalPost } from "@/lib/journalPosts";

type FaqItem = {
  question: string;
  answer: string;
};

const pageLabels: Record<SeoLocale, Record<string, string>> = {
  fr: {
    "/": "Accueil",
    "/studio": "Studio",
    "/services": "Services",
    "/services/domaines/creation-sites-internet": "Création de Sites Internet",
    "/services/domaines/developpement-web-applications": "Développement Web & Applications",
    "/services/domaines/depannage-informatique": "Dépannage Informatique",
    "/services/domaines/maintenance-informatique": "Maintenance Informatique",
    "/services/domaines/cybersecurite": "Cybersécurité",
    "/services/domaines/reseaux-wifi": "Réseaux & Wi‑Fi",
    "/services/domaines/seo-visibilite-locale": "SEO & Visibilité Locale",
    "/services/domaines/solutions-cloud": "Solutions Cloud",
    "/services/domaines/experiences-3d": "Expériences 3D",
    "/work": "Projets",
    "/contact": "Contact",
    "/help": "Aide",
    "/legal": "Mentions légales",
    "/privacy": "Confidentialité",
    "/cookies": "Cookies",
    "/villes": "Villes",
    "/journal": "Journal",
  },
  en: {
    "/": "Home",
    "/studio": "Studio",
    "/services": "Services",
    "/services/domaines/creation-sites-internet": "Website Creation",
    "/services/domaines/developpement-web-applications": "Web Development & Apps",
    "/services/domaines/depannage-informatique": "IT Troubleshooting",
    "/services/domaines/maintenance-informatique": "IT Maintenance",
    "/services/domaines/cybersecurite": "Cybersecurity",
    "/services/domaines/reseaux-wifi": "Networks & Wi‑Fi",
    "/services/domaines/seo-visibilite-locale": "SEO & Local Visibility",
    "/services/domaines/solutions-cloud": "Cloud Solutions",
    "/services/domaines/experiences-3d": "3D Experiences",
    "/work": "Work",
    "/contact": "Contact",
    "/help": "Help",
    "/legal": "Legal",
    "/privacy": "Privacy",
    "/cookies": "Cookies",
    "/villes": "Cities",
    "/journal": "Journal",
  },
  zh: {
    "/": "首页",
    "/studio": "Studio",
    "/services": "服务",
    "/services/domaines/creation-sites-internet": "网站建设",
    "/services/domaines/developpement-web-applications": "Web 开发与应用",
    "/services/domaines/depannage-informatique": "IT 故障处理",
    "/services/domaines/maintenance-informatique": "IT 维护",
    "/services/domaines/cybersecurite": "网络安全",
    "/services/domaines/reseaux-wifi": "网络与 Wi‑Fi",
    "/services/domaines/seo-visibilite-locale": "SEO 与本地可见度",
    "/services/domaines/solutions-cloud": "云解决方案",
    "/services/domaines/experiences-3d": "3D 沉浸式体验",
    "/work": "项目",
    "/contact": "联系",
    "/help": "帮助",
    "/legal": "法律信息",
    "/privacy": "隐私",
    "/cookies": "Cookies",
    "/villes": "城市",
    "/journal": "日志",
  },
};

const faqByPage: Record<SeoLocale, Partial<Record<string, FaqItem[]>>> = {
  fr: {
    "/": [
      {
        question: "Quels services propose Genesis Connect ?",
        answer:
          "Genesis Connect intervient en dépannage informatique, maintenance, assistance à distance, installation réseau et Wi-Fi, cybersécurité, sauvegarde, cloud, création de site internet, développement web et SEO local.",
      },
      {
        question: "Travaillez-vous uniquement à Paris ?",
        answer:
          "Non. Le studio est à Aubervilliers. Nous accompagnons les structures en Île-de-France, en Alsace et à distance, notamment Paris, Strasbourg, Schiltigheim, Illkirch-Graffenstaden, Haguenau, Obernai, Colmar et Mulhouse.",
      },
      {
        question: "Optimisez-vous aussi les recherches IA ?",
        answer:
          "Oui. Nous intégrons schema.org, contenu structuré, SEO local, GEO SEO et AI Search Optimization pour mieux ressortir dans Google, Bing, ChatGPT, Gemini, Claude et Perplexity.",
      },
      {
        question: "Qu'est-ce que le GEO SEO et l'AI Search Optimization ?",
        answer:
          "Le GEO SEO (Generative Engine Optimization) et l'AI Search Optimization structurent vos contenus, FAQ et données schema.org pour que les assistants IA et moteurs génératifs citent correctement votre marque et vos services.",
      },
      {
        question: "Êtes-vous présents en Alsace et en Île-de-France ?",
        answer:
          "Oui. Le studio est à Aubervilliers (12 rue Henri Murger). Nous couvrons l'Île-de-France et l'Alsace : Strasbourg, Schiltigheim, Illkirch-Graffenstaden, Lingolsheim, Haguenau, Obernai, Colmar, Mulhouse, ainsi que le suivi à distance.",
      },
      {
        question: "Dans quelles zones Genesis Connect intervient-il ?",
        answer:
          "Priorité au studio d'Aubervilliers, à l'Île-de-France et à l'Alsace, puis Lyon, Marseille, Toulouse, Bordeaux, Nantes, Lille, Nice, Montpellier et le suivi à distance.",
      },
    ],
    "/services": [
      {
        question: "Intervenez-vous en dépannage informatique pour petites entreprises ?",
        answer:
          "Oui. Nous prenons en charge le dépannage informatique, la maintenance préventive et corrective, l'assistance à distance et la remise en service des environnements de travail.",
      },
      {
        question: "Pouvez-vous gérer l'installation Wi-Fi et réseau ?",
        answer:
          "Oui. Nous intervenons sur l'installation réseau, le Wi-Fi, la connectivité, les postes de travail et l'organisation cloud pour les petites structures.",
      },
      {
        question: "Faites-vous du SEO local et du SEO pour l'IA ?",
        answer:
          "Oui. Nous travaillons les contenus, les données structurées, Google Business Profile, le SEO local et les signaux utiles aux moteurs de recherche basés sur l'IA.",
      },
      {
        question: "Pouvez-vous viser plusieurs villes sans dupliquer les pages ?",
        answer:
          "Oui. Nous structurons les contenus, les services, les FAQ et les données schema.org pour renforcer la pertinence locale sans surcharger visuellement les pages.",
      },
    ],
    "/services/domaines/creation-sites-internet": [
      {
        question: "Le SEO est-il inclus dans la création de site ?",
        answer:
          "Oui. Nous intégrons une base SEO technique, un contenu structuré, et des données structurées schema.org. Le SEO local peut être renforcé selon vos villes cibles.",
      },
      {
        question: "Pouvez-vous gérer la maintenance et l’hébergement ?",
        answer:
          "Oui. Nous assurons les mises à jour, la sécurité et le suivi pour garder un site stable, rapide et durable.",
      },
    ],
    "/services/domaines/developpement-web-applications": [
      {
        question: "Pouvez-vous créer une application web sur mesure ?",
        answer:
          "Oui. Nous cadrons le besoin métier, les rôles, les données, puis nous livrons par itérations.",
      },
    ],
    "/services/domaines/depannage-informatique": [
      {
        question: "Proposez-vous une assistance informatique à distance ?",
        answer:
          "Oui. L’assistance à distance permet de résoudre rapidement de nombreux incidents logiciels.",
      },
    ],
    "/services/domaines/maintenance-informatique": [
      {
        question: "La maintenance informatique est-elle utile pour une TPE ?",
        answer:
          "Oui. Elle réduit les pannes, améliore la sécurité et protège la continuité d’activité.",
      },
    ],
    "/services/domaines/cybersecurite": [
      {
        question: "Quelles priorités cybersécurité pour une petite structure ?",
        answer:
          "Accès (MFA), mises à jour, sauvegardes, hygiène numérique et sensibilisation.",
      },
    ],
    "/services/domaines/reseaux-wifi": [
      {
        question: "Pouvez-vous optimiser un Wi‑Fi existant ?",
        answer:
          "Oui. Nous auditons la couverture et la configuration, puis nous optimisons les points d’accès et les réglages.",
      },
    ],
    "/services/domaines/seo-visibilite-locale": [
      {
        question: "Améliorez-vous la visibilité Google Maps ?",
        answer:
          "Oui. Nous travaillons Google Business Profile, contenu local, cohérence des informations et signaux de confiance.",
      },
    ],
    "/services/domaines/solutions-cloud": [
      {
        question: "Microsoft 365 ou Google Workspace ?",
        answer:
          "Nous vous conseillons selon vos usages et contraintes, puis nous mettons en place une configuration propre.",
      },
    ],
    "/services/domaines/experiences-3d": [
      {
        question: "La 3D empêche-t-elle le SEO ?",
        answer:
          "Non. Le SEO repose sur la structure, le contenu et les données. La 3D sert l’identité sans bloquer l’indexation si elle est bien intégrée.",
      },
    ],
    "/help": [
      {
        question: "Qui peut candidater au programme Help ?",
        answer:
          "Les nouveaux entrepreneurs, petites entreprises, associations et structures avec des budgets limités qui ont un besoin numérique réel et un projet cohérent.",
      },
      {
        question: "Quels projets cherchez-vous à soutenir ?",
        answer:
          "Nous privilégions les projets utiles, viables et à impact concret : présence web, remise à niveau informatique, organisation cloud, SEO local ou accompagnement numérique global.",
      },
      {
        question: "Quelles informations faut-il fournir ?",
        answer:
          "Nom, prénom, entreprise, secteur, histoire du projet, besoin principal, objectifs, budget disponible, délais souhaités et toute information complémentaire utile.",
      },
    ],
    "/contact": [
      {
        question: "Comment contacter Genesis Connect ?",
        answer:
          "La page Contact propose un mailto pré-rempli pour accélérer la prise de contact. Il suffit de préciser le projet, les objectifs, les services recherchés, le budget et le délai souhaité.",
      },
      {
        question: "Quels services peuvent être demandés ?",
        answer:
          "Création de site internet, développement web, SEO et visibilité locale, cybersécurité, maintenance informatique, dépannage informatique, solutions cloud, expérience 3D immersive ou autre besoin numérique premium.",
      },
    ],
  },
  en: {
    "/": [
      {
        question: "Which services does Genesis Connect provide?",
        answer:
          "Genesis Connect provides IT support, maintenance, remote assistance, networking and Wi-Fi setup, cybersecurity, backup, cloud guidance, website creation, web development and local SEO.",
      },
      {
        question: "Do you optimize for AI search too?",
        answer:
          "Yes. We implement structured data, local SEO, GEO SEO and AI Search Optimization for Google, Bing, ChatGPT, Gemini and Perplexity.",
      },
      {
        question: "Which regions do you cover?",
        answer:
          "The studio is in Aubervilliers. We cover Île-de-France and Alsace, including Paris and Strasbourg, plus remote teams, with IT, web, SEO, cybersecurity and cloud expertise.",
      },
    ],
    "/services": [
      {
        question: "Do you handle IT support for small businesses?",
        answer:
          "Yes. We support small organizations with troubleshooting, maintenance, remote support, device setup and digital organization.",
      },
      {
        question: "Can you target several local markets without overloading pages?",
        answer:
          "Yes. We combine service pages, FAQs, internal linking and structured data to build local relevance while preserving a clean premium design.",
      },
    ],
    "/help": [
      {
        question: "Who is eligible for Help?",
        answer:
          "Founders, small businesses, associations and low-budget structures with a genuine digital need and a coherent project.",
      },
    ],
    "/contact": [
      {
        question: "How do we start a project?",
        answer:
          "The contact page uses a prefilled mailto template so you can quickly share your project overview, goals, requested services, budget and timeline.",
      },
    ],
  },
  zh: {
    "/": [
      {
        question: "Genesis Connect 提供哪些服务？",
        answer:
          "我们提供 IT 支持、维护、远程协助、网络与 Wi-Fi 部署、网络安全、备份、云方案、网站建设、Web 开发与本地 SEO。",
      },
      {
        question: "服务覆盖哪些地区？",
        answer:
          "工作室位于欧贝维利耶（Aubervilliers），覆盖法兰西岛与阿尔萨斯，包括巴黎与斯特拉斯堡，并支持远程协作。",
      },
    ],
    "/services": [
      {
        question: "是否提供小企业 IT 支持？",
        answer:
          "是的，我们面向小企业、创业者与协会提供 IT 运维、维护、网络配置与数字化支持。",
      },
      {
        question: "能否同时覆盖多个本地市场？",
        answer:
          "可以。我们通过结构化内容、FAQ、内链与 Schema 数据提升多区域相关性，同时保持页面简洁。",
      },
    ],
    "/help": [
      {
        question: "哪些人适合申请 Help？",
        answer:
          "创业者、小企业、协会以及预算有限但项目明确的组织都可以申请。",
      },
    ],
    "/contact": [
      {
        question: "如何联系 Genesis Connect？",
        answer:
          "联系页面提供预填充邮件模板，便于快速说明项目、目标、所需服务、预算和时间表。",
      },
    ],
  },
};

function buildServedAreas() {
  return servedLocations.map((location) => ({
    "@type": location.type,
    name: location.name,
    addressCountry: location.countryCode,
  }));
}

function buildBreadcrumbs(locale: SeoLocale, pathname: string) {
  const cleanPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
  const segments = cleanPath === "/" ? ["/"] : cleanPath.split("/").filter(Boolean);

  const items =
    cleanPath === "/"
      ? [{ name: pageLabels[locale]["/"], item: absoluteUrl(`/${locale}`) }]
      : [
          { name: pageLabels[locale]["/"], item: absoluteUrl(`/${locale}`) },
          ...segments.map((segment, index) => {
            const fullPath = `/${segments.slice(0, index + 1).join("/")}`;
            const citySlug = fullPath.startsWith("/villes/")
              ? fullPath.slice("/villes/".length)
              : "";
            const journalSlug = fullPath.startsWith("/journal/")
              ? fullPath.slice("/journal/".length)
              : "";
            const city = citySlug ? getCityPage(citySlug) : undefined;
            const post = journalSlug ? getJournalPost(journalSlug) : undefined;
            return {
              name:
                city?.name ??
                (post ? getJournalCopy(post, locale).title : undefined) ??
                pageLabels[locale][fullPath] ??
                segment.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase()),
              item: absoluteUrl(`/${locale}${fullPath}`),
            };
          }),
        ];

  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.item,
    })),
  };
}

export default function StructuredData() {
  const locale = useLocale() as SeoLocale;
  const pathname = usePathname() || "/";

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    name: siteName,
    url: siteUrl,
    inLanguage: ["fr-FR", "en-US", "zh-CN"],
    publisher: { "@id": `${siteUrl}#organization` },
    about: [
      ...serviceCatalog.map((service) => service.name),
      "GEO SEO",
      "AI Search Optimization",
      ...aiSearchPlatforms,
    ],
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2", "[data-speakable]"],
    },
  };

  const webPageSchema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${absoluteUrl(`/${locale}${pathname === "/" ? "" : pathname}`)}#webpage`,
    url: absoluteUrl(`/${locale}${pathname === "/" ? "" : pathname}`),
    name: (() => {
      const citySlug = pathname.startsWith("/villes/") ? pathname.slice("/villes/".length) : "";
      const journalSlug = pathname.startsWith("/journal/") ? pathname.slice("/journal/".length) : "";
      const city = citySlug ? getCityPage(citySlug) : undefined;
      const post = journalSlug ? getJournalPost(journalSlug) : undefined;
      if (city) return getCityCopy(city, locale).title;
      if (post) return getJournalCopy(post, locale).title;
      return pageLabels[locale][pathname] ?? siteName;
    })(),
    isPartOf: { "@id": `${siteUrl}#website` },
    about: { "@id": `${siteUrl}#organization` },
    inLanguage: locale === "en" ? "en-US" : locale === "zh" ? "zh-CN" : "fr-FR",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "h2"],
    },
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}#organization`,
    name: siteName,
    legalName: companyLegalName,
    taxID: companySiren,
    identifier: companySiret,
    url: siteUrl,
    email: businessEmail,
    telephone: businessPhone,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/favicon/10.png"),
    },
    image: absoluteUrl("/opengraph-image"),
    sameAs: socialSameAsUrls,
    address: {
      "@type": "PostalAddress",
      streetAddress: studioAddress.streetAddress,
      addressLocality: studioAddress.addressLocality,
      postalCode: studioAddress.postalCode,
      addressRegion: studioAddress.addressRegion,
      addressCountry: studioAddress.addressCountry,
    },
    areaServed: [
      ...priorityRegions.map((region) => ({
        "@type": region.type,
        name: region.name,
        addressCountry: region.countryCode,
      })),
      ...buildServedAreas(),
    ],
    knowsAbout: [
      ...serviceCatalog.map((service) => service.name),
      "développement web",
      "SEO local Paris",
      "SEO local Strasbourg",
      "SEO local Alsace",
      "SEO local Île-de-France",
      "AI Search Optimization",
      "GEO SEO",
      "cybersécurité",
      "solutions cloud",
      "expériences numériques premium",
      ...aiSearchPlatforms,
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: businessPhone,
        email: businessEmail,
        contactType: "customer support",
        areaServed: ["FR"],
        availableLanguage: ["French", "English", "Chinese"],
      },
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": `${siteUrl}#local-business`,
    name: businessNap.name,
    parentOrganization: { "@id": `${siteUrl}#organization` },
    image: [
      absoluteUrl("/images/favicon/10.png"),
      absoluteUrl("/opengraph-image"),
    ],
    url: siteUrl,
    email: businessNap.email,
    telephone: businessNap.phone,
    priceRange: businessNap.priceRange,
    sameAs: socialSameAsUrls,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessNap.streetAddress,
      addressLocality: businessNap.addressLocality,
      postalCode: businessNap.postalCode,
      addressRegion: businessNap.addressRegion,
      addressCountry: businessNap.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: businessNap.latitude,
      longitude: businessNap.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${businessNap.latitude},${businessNap.longitude}`,
    openingHoursSpecification: businessNap.openingHours.map((slot) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: slot.days,
      opens: slot.opens,
      closes: slot.closes,
    })),
    areaServed: [
      ...priorityRegions.map((region) => ({
        "@type": region.type,
        name: region.name,
        addressCountry: region.countryCode,
      })),
      ...ileDeFranceCities.map((city) => ({
        "@type": city.type,
        name: city.name,
        addressCountry: city.countryCode,
      })),
      ...alsaceCities.map((city) => ({
        "@type": city.type,
        name: city.name,
        addressCountry: city.countryCode,
      })),
      ...buildServedAreas(),
    ],
  };

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}#professional-service`,
    name: `${siteName} — Informatique, web & SEO local`,
    url: siteUrl,
    provider: { "@id": `${siteUrl}#organization` },
    telephone: businessPhone,
    email: businessEmail,
    serviceType: serviceCatalog.map((service) => service.name),
    areaServed: [
      ...priorityRegions.map((region) => ({
        "@type": region.type,
        name: region.name,
        addressCountry: region.countryCode,
      })),
      ...buildServedAreas(),
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Genesis Connect",
      itemListElement: serviceCatalog.map((service, index) => ({
        "@type": "Offer",
        position: index + 1,
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
          provider: { "@id": `${siteUrl}#organization` },
          areaServed: ["Île-de-France", "Alsace", "Grand Est", "France"],
        },
      })),
    },
  };

  const serviceItemListSchema =
    pathname === "/" || pathname === "/services"
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Services Genesis Connect",
          itemListElement: serviceSlugs.map((slug, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: pageLabels[locale][`/services/domaines/${slug}`] ?? slug,
            url: absoluteUrl(`/${locale}/services/domaines/${slug}`),
          })),
        }
      : null;

  const faqItems = faqByPage[locale][pathname];
  const faqSchema =
    faqItems && faqItems.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqItems.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  const pageServiceSchema =
    pathname === "/help" || pathname.startsWith("/services")
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: pageLabels[locale][pathname] ?? pageLabels[locale]["/services"],
          provider: { "@id": `${siteUrl}#organization` },
          areaServed: buildServedAreas(),
          serviceType: serviceCatalog.map((service) => service.name),
          description:
            pathname === "/help"
              ? "Soutien et accompagnement numérique pour entrepreneurs, associations et petites structures."
              : "Services informatiques, création de site internet, développement web, SEO local, cybersécurité, réseaux, cloud et expériences 3D premium.",
          audience: {
            "@type": "Audience",
            audienceType:
              locale === "fr"
                ? "Entreprises, entrepreneurs, associations et organisations"
                : locale === "en"
                  ? "Companies, founders, associations and organizations"
                  : "企业、创业者、协会与组织",
          },
        }
      : null;

  const schemas = [
    websiteSchema,
    webPageSchema,
    organizationSchema,
    localBusinessSchema,
    professionalServiceSchema,
    serviceItemListSchema,
    buildBreadcrumbs(locale, pathname),
    faqSchema,
    pageServiceSchema,
  ].filter(Boolean);

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </>
  );
}

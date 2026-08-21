"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
import {
  absoluteUrl,
  businessEmail,
  businessPhone,
  companyLegalName,
  companyNaf,
  companySiren,
  companySiret,
  serviceCatalog,
  servedLocations,
  siteName,
  siteUrl,
  studioAddress,
  type SeoLocale,
} from "@/lib/seo";
import { socialProfileUrls } from "@/lib/socialLinks";

type FaqItem = {
  question: string;
  answer: string;
};

const pageLabels: Record<SeoLocale, Record<string, string>> = {
  fr: {
    "/": "Accueil",
    "/studio": "Studio",
    "/work": "Projets",
    "/contact": "Contact",
    "/help": "Help",
    "/formation": "Formation",
    "/legal": "Mentions legales",
    "/privacy": "Confidentialité",
    "/blog": "Blog",
  },
  en: {
    "/": "Home",
    "/studio": "Studio",
    "/work": "Work",
    "/contact": "Contact",
    "/help": "Help",
    "/formation": "Training",
    "/legal": "Legal",
    "/privacy": "Privacy",
    "/blog": "Blog",
  },
  zh: {
    "/": "首页",
    "/studio": "Studio",
    "/work": "项目",
    "/contact": "联系",
    "/help": "帮助",
    "/formation": "培训",
    "/legal": "法律信息",
    "/privacy": "隐私",
    "/blog": "博客",
  },
};

const faqByPage: Record<SeoLocale, Partial<Record<string, FaqItem[]>>> = {
  fr: {
    "/": [
      {
        question: "Quels services propose Genesis Connect ?",
        answer:
          "Genesis Connect est un studio numérique premium à Paris. Nous concevons des sites internet haut de gamme, des plateformes web sur mesure et des expériences 3D immersives pour les marques exigeantes.",
      },
      {
        question: "Travaillez-vous à Paris, Strasbourg et en France ?",
        answer:
          "Oui. Le studio est basé à Paris (8e) et accompagne des marques à Paris, en Île-de-France, à Strasbourg et partout en France, en conception à distance.",
      },
      {
        question: "Travaillez-vous en Suisse, en Allemagne, en Europe et aux États-Unis ?",
        answer:
          "Oui. Genesis Connect travaille depuis Paris avec des clients en Suisse, en Allemagne, en Europe et aux États-Unis. Il n'y a pas d'agence locale dans chaque ville : les projets se font à distance, avec le même niveau d'exigence.",
      },
      {
        question: "Proposez-vous encore des services informatiques ou de SEO local ?",
        answer:
          "Non. Genesis Connect se concentre exclusivement sur la création de sites web premium, le développement digital et les expériences 3D.",
      },
    ],
    "/help": [
      {
        question: "Qui peut candidater au programme Help ?",
        answer:
          "Les nouveaux entrepreneurs, petites entreprises, associations et structures avec des budgets limites qui ont un besoin numerique reel et un projet coherent.",
      },
      {
        question: "Quels projets cherchez-vous a soutenir ?",
        answer:
          "Nous privilegions les projets utiles et viables : site internet premium, plateforme web ou presence digitale claire.",
      },
      {
        question: "Quelles informations faut-il fournir ?",
        answer:
          "Nom, prenom, entreprise, secteur, histoire du projet, besoin principal, objectifs, budget disponible, delais souhaites et toute information complementaire utile.",
      },
    ],
    "/contact": [
      {
        question: "Comment contacter Genesis Connect ?",
        answer:
          "La page Contact propose un formulaire (nom, email, entreprise, budget, type de projet) envoyé directement au studio.",
      },
      {
        question: "Quels services peuvent etre demandes ?",
        answer:
          "Creation de site internet premium, developpement web sur mesure, experience 3D immersive ou refonte digitale.",
      },
    ],
  },
  en: {
    "/": [
      {
        question: "Which services does Genesis Connect provide?",
        answer:
          "Genesis Connect designs premium websites, custom web platforms and immersive 3D experiences for demanding brands.",
      },
      {
        question: "Do you optimize for AI search too?",
        answer:
          "Yes. We structure content, schema.org data and page performance so the site can be understood clearly by search engines.",
      },
      {
        question: "Which regions do you cover?",
        answer:
          "The studio is based in Paris and works remotely with brands in France (including Paris and Strasbourg), Switzerland, Germany, Europe and the United States.",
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
          "The contact page uses a form (name, email, company, budget, project type) sent directly to the studio.",
      },
    ],
  },
  zh: {
    "/": [
      {
        question: "Genesis Connect 提供哪些服务？",
        answer:
          "我们提供高端网站建设、定制数字平台与沉浸式 3D 体验，面向高要求品牌。",
      },
      {
        question: "服务覆盖哪些地区？",
        answer:
          "工作室位于巴黎，以远程方式服务法国（含巴黎与斯特拉斯堡）、瑞士、德国、欧洲与美国的品牌，提供高端网站与沉浸式数字体验。",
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
          "联系页面提供表单（姓名、邮箱、公司、预算、项目类型），会直接发送到工作室。",
      },
    ],
  },
};

function buildServedAreas() {
  return servedLocations.map((location) => ({
    "@type": location.type,
    name: location.name,
    ...(location.countryCode ? { addressCountry: location.countryCode } : {}),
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
            return {
              name:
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
    about: serviceCatalog.map((service) => service.name),
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}#organization`,
    name: siteName,
    legalName: companyLegalName,
    alternateName: "Genesis Connect Studio",
    url: siteUrl,
    email: businessEmail,
    telephone: businessPhone,
    identifier: [
      {
        "@type": "PropertyValue",
        name: "SIREN",
        value: companySiren,
      },
      {
        "@type": "PropertyValue",
        name: "SIRET",
        value: companySiret,
      },
      {
        "@type": "PropertyValue",
        name: "NAF",
        value: companyNaf,
      },
    ],
    logo: absoluteUrl("/images/favicon/10.png"),
    sameAs: socialProfileUrls,
    address: {
      "@type": "PostalAddress",
      streetAddress: studioAddress.streetAddress,
      addressLocality: studioAddress.addressLocality,
      postalCode: studioAddress.postalCode,
      addressRegion: studioAddress.addressRegion,
      addressCountry: studioAddress.addressCountry,
    },
    areaServed: buildServedAreas(),
    knowsAbout: [
      ...serviceCatalog.map((service) => service.name),
      "création de site internet premium",
      "studio digital",
      "expériences 3D immersives",
      "site vitrine haut de gamme",
      "luxury website design",
    ],
    knowsLanguage: ["fr", "en", "zh"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: businessEmail,
        telephone: businessPhone,
        contactType: "sales",
        availableLanguage: ["French", "English", "Chinese"],
        areaServed: buildServedAreas(),
      },
    ],
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}#local-business`,
    name: siteName,
    image: absoluteUrl("/images/favicon/10.png"),
    url: siteUrl,
    email: businessEmail,
    telephone: businessPhone,
    sameAs: socialProfileUrls,
    priceRange: "€€€",
    address: {
      "@type": "PostalAddress",
      streetAddress: studioAddress.streetAddress,
      addressLocality: studioAddress.addressLocality,
      postalCode: studioAddress.postalCode,
      addressRegion: studioAddress.addressRegion,
      addressCountry: studioAddress.addressCountry,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: studioAddress.latitude,
      longitude: studioAddress.longitude,
    },
    areaServed: buildServedAreas(),
  };

  const professionalServiceSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteUrl}#professional-service`,
    name: `${siteName} Professional Service`,
    provider: { "@id": `${siteUrl}#organization` },
    serviceType: serviceCatalog.map((service) => service.name),
    areaServed: buildServedAreas(),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services Genesis Connect",
      itemListElement: serviceCatalog.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.name,
          description: service.description,
        },
      })),
    },
  };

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
    pathname === "/help"
      ? {
          "@context": "https://schema.org",
          "@type": "Service",
          name: pageLabels[locale]["/help"],
          provider: { "@id": `${siteUrl}#organization` },
          areaServed: buildServedAreas(),
          serviceType: serviceCatalog.map((service) => service.name),
          description:
            "Accompagnement digital pour entrepreneurs, associations et petites structures.",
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
    organizationSchema,
    localBusinessSchema,
    professionalServiceSchema,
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

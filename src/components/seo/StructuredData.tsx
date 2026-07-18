"use client";

import { useLocale } from "next-intl";
import { usePathname } from "@/i18n/routing";
import {
  absoluteUrl,
  aiSearchPlatforms,
  businessEmail,
  serviceCatalog,
  servedLocations,
  siteName,
  siteUrl,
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
    "/services": "Services",
    "/services/domaines": "Domaines",
    "/services/a-propos": "A propos",
    "/services/faq": "FAQ",
    "/services/contact": "Contact services",
    "/work": "Projets",
    "/contact": "Contact",
    "/help": "Help",
    "/legal": "Mentions legales",
    "/privacy": "Confidentialite",
    "/cookies": "Cookies",
    "/blog": "Blog",
  },
  en: {
    "/": "Home",
    "/studio": "Studio",
    "/services": "Services",
    "/services/domaines": "Domains",
    "/services/a-propos": "About",
    "/services/faq": "FAQ",
    "/services/contact": "Services contact",
    "/work": "Work",
    "/contact": "Contact",
    "/help": "Help",
    "/legal": "Legal",
    "/privacy": "Privacy",
    "/cookies": "Cookies",
    "/blog": "Blog",
  },
  zh: {
    "/": "首页",
    "/studio": "Studio",
    "/services": "服务",
    "/services/domaines": "领域",
    "/services/a-propos": "关于",
    "/services/faq": "FAQ",
    "/services/contact": "服务联系",
    "/work": "项目",
    "/contact": "联系",
    "/help": "帮助",
    "/legal": "法律信息",
    "/privacy": "隐私",
    "/cookies": "Cookies",
    "/blog": "博客",
  },
};

const faqByPage: Record<SeoLocale, Partial<Record<string, FaqItem[]>>> = {
  fr: {
    "/": [
      {
        question: "Que fait Genesis Connect ?",
        answer:
          "Genesis Connect est un studio numerique premium specialise dans les sites internet haut de gamme et les experiences 3D immersives.",
      },
      {
        question: "Ou intervenez-vous ?",
        answer:
          "Nous travaillons principalement a Paris et a distance, avec des projets en France, en Suisse et a l'international.",
      },
      {
        question: "Quels types de projets accompagnez-vous ?",
        answer:
          "Sites vitrines premium et experiences 3D immersives pour marques et fondateurs exigeants.",
      },
    ],
    "/services": [
      {
        question: "Quels services proposez-vous ?",
        answer:
          "Creation de sites internet premium et experiences 3D immersives.",
      },
      {
        question: "Comment demarrer un projet ?",
        answer:
          "Contactez-nous avec le contexte, les objectifs, le delai et le budget estime. Nous revenons avec un cadrage clair.",
      },
    ],
    "/contact": [
      {
        question: "Comment contacter Genesis Connect ?",
        answer:
          "Utilisez la page Contact ou ecrivez a hello@genesisconnectstudio.com avec une presentation concise de votre projet.",
      },
    ],
    "/help": [
      {
        question: "Qui peut candidater au programme Help ?",
        answer:
          "Les fondateurs et petites structures avec un projet site ou 3D clair, et un budget limite annonce honnetement.",
      },
    ],
  },
  en: {
    "/": [
      {
        question: "What does Genesis Connect do?",
        answer:
          "Genesis Connect is a premium digital studio crafting high-end websites and immersive 3D experiences.",
      },
      {
        question: "Where do you work?",
        answer:
          "We work mainly from Paris and remotely, with projects across France, Switzerland and internationally.",
      },
      {
        question: "What kinds of projects do you take on?",
        answer:
          "Premium showcase websites and immersive 3D experiences for demanding brands and founders.",
      },
    ],
    "/services": [
      {
        question: "Which services do you offer?",
        answer:
          "Premium website creation and immersive 3D experiences.",
      },
      {
        question: "How do we start a project?",
        answer:
          "Reach out with context, goals, timeline and estimated budget. We reply with a clear framing.",
      },
    ],
    "/contact": [
      {
        question: "How can I contact Genesis Connect?",
        answer:
          "Use the Contact page or email hello@genesisconnectstudio.com with a concise project overview.",
      },
    ],
    "/help": [
      {
        question: "Who can apply to the Help program?",
        answer:
          "Founders and small teams with a clear website or 3D project and an honestly stated limited budget.",
      },
    ],
  },
  zh: {
    "/": [
      {
        question: "Genesis Connect 做什么？",
        answer:
          "Genesis Connect 是一家高端数字工作室，专注高端网站与沉浸式 3D 体验。",
      },
      {
        question: "你们在哪些地区服务？",
        answer: "我们主要基于巴黎并以远程方式协作，项目覆盖法国、瑞士与国际。",
      },
      {
        question: "适合哪些项目？",
        answer: "高端网站与沉浸式 3D 体验，面向高要求品牌与创始人。",
      },
    ],
    "/services": [
      {
        question: "提供哪些服务？",
        answer: "高端网站建设与沉浸式 3D 体验。",
      },
      {
        question: "如何开始项目？",
        answer: "请提供背景、目标、时间与预算估算，我们会给出清晰的项目框架。",
      },
    ],
    "/contact": [
      {
        question: "如何联系 Genesis Connect？",
        answer: "可通过联系页或发送邮件至 hello@genesisconnectstudio.com，并简述项目。",
      },
    ],
    "/help": [
      {
        question: "谁可以申请 Help 计划？",
        answer: "有清晰网站或 3D 项目、预算有限且如实说明的创始人与小团队。",
      },
    ],
  },
};

function buildServedAreas() {
  return servedLocations.map((location) => ({
    "@type": location.type,
    name: location.name,
  }));
}

function buildBreadcrumbs(locale: SeoLocale, pathname: string) {
  const segments = pathname === "/" ? [] : pathname.split("/").filter(Boolean);
  const items = [
    {
      name: pageLabels[locale]["/"],
      item: absoluteUrl(`/${locale}`),
    },
  ];

  let current = "";
  for (const segment of segments) {
    current += `/${segment}`;
    const label = pageLabels[locale][current] ?? segment.replace(/-/g, " ");
    items.push({
      name: label,
      item: absoluteUrl(`/${locale}${current}`),
    });
  }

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
    publisher: { "@id": `${siteUrl}#organization` },
    about: [...serviceCatalog.map((service) => service.name), ...aiSearchPlatforms],
  };

  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}#organization`,
    name: siteName,
    url: siteUrl,
    email: businessEmail,
    logo: absoluteUrl("/images/favicon/10.png"),
    sameAs: socialProfileUrls,
    knowsAbout: [
      ...serviceCatalog.map((service) => service.name),
      "studio numerique",
      "sites internet premium",
      "experiences 3D immersives",
      ...aiSearchPlatforms,
    ],
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: businessEmail,
        contactType: "customer support",
        availableLanguage: ["French", "English", "Chinese"],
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
    sameAs: socialProfileUrls,
    address: {
      "@type": "PostalAddress",
      streetAddress: "29 rue Tronchet",
      addressLocality: "Paris",
      postalCode: "75008",
      addressCountry: "FR",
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
              ? "Soutien et accompagnement numerique pour entrepreneurs, associations et petites structures."
              : "Services premium : sites internet et experiences 3D immersives.",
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

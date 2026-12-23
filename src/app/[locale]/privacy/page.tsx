import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { buildPageMetadata } from "@/lib/pageMetadata";
import {
  businessEmail,
  companyLegalForm,
  companyLegalName,
  companySiret,
  companySiren,
  companyTradeName,
  siteName,
  studioAddress,
} from "@/lib/seo";

type Locale = "fr" | "en" | "zh";

const privacySeo: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: "Politique de confidentialité",
    description:
      "Genesis Connect respecte la confidentialité. Cette page décrit les principes généraux sur la collecte, l’utilisation et la protection des informations.",
  },
  en: {
    title: "Privacy policy",
    description:
      "Genesis Connect respects privacy. This page outlines the general principles about data collection, use and protection.",
  },
  zh: {
    title: "隐私政策",
    description: "Genesis Connect 尊重隐私。本页说明关于数据收集、使用与保护的基本原则。",
  },
};

function resolveLocale(locale: string): Locale {
  return (["fr", "en", "zh"].includes(locale) ? locale : "fr") as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const page = privacySeo[resolveLocale(locale)];
  return buildPageMetadata(locale, "/privacy", `${page.title} | ${siteName}`, page.description);
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = ["fr", "en", "zh"].includes(locale as Locale) ? (locale as Locale) : "fr";

  const page = {
    fr: {
      eyebrow: "Confidentialité",
      title: "Politique de confidentialité",
      intro:
        "Genesis Connect respecte la confidentialité. Cette page décrit les principes généraux sur la collecte, l’utilisation et la protection des informations.",
      sections: [
        {
          title: "Responsable du traitement",
          text: `${companyLegalName}, ${companyLegalForm.toLowerCase()}, nom commercial ${companyTradeName}, SIREN ${companySiren}, SIRET ${companySiret}, ${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}. Contact : ${businessEmail}.`,
        },
        {
          title: "Données collectées",
          text: "Nous pouvons collecter des informations transmises volontairement (email de contact) et des données techniques nécessaires au fonctionnement et à la mesure d’audience (selon consentement).",
        },
        {
          title: "Finalités",
          text: "Répondre aux demandes, améliorer l’expérience, analyser les performances et sécuriser le site.",
        },
        {
          title: "Conservation",
          text: "Les données sont conservées uniquement le temps nécessaire aux finalités décrites, puis supprimées ou anonymisées.",
        },
        {
          title: "Vos droits",
          text: "Vous pouvez demander l’accès, la rectification ou la suppression de vos données en nous contactant par email.",
        },
      ],
      contact: "Contacter Genesis Connect",
    },
    en: {
      eyebrow: "Privacy",
      title: "Privacy policy",
      intro:
        "Genesis Connect respects privacy. This page outlines the general principles about data collection, use and protection.",
      sections: [
        {
          title: "Data controller",
          text: `${companyLegalName}, sole proprietor, trade name ${companyTradeName}, SIREN ${companySiren}, SIRET ${companySiret}, ${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}, France. Contact: ${businessEmail}.`,
        },
        {
          title: "Collected data",
          text: "We may collect information you voluntarily provide (contact email) and technical data required for operation and analytics (depending on consent).",
        },
        {
          title: "Purposes",
          text: "Respond to requests, improve the experience, analyze performance and secure the website.",
        },
        {
          title: "Retention",
          text: "Data is kept only for as long as needed for the purposes described, then deleted or anonymized.",
        },
        {
          title: "Your rights",
          text: "You can request access, correction or deletion of your data by contacting us via email.",
        },
      ],
      contact: "Contact Genesis Connect",
    },
    zh: {
      eyebrow: "隐私",
      title: "隐私政策",
      intro:
        "Genesis Connect 尊重隐私。本页说明关于数据收集、使用与保护的基本原则。",
      sections: [
        {
          title: "数据处理负责人",
          text: `${companyLegalName}，个体经营者，商号 ${companyTradeName}，SIREN ${companySiren}，SIRET ${companySiret}，${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}, France。联系方式：${businessEmail}。`,
        },
        {
          title: "收集的数据",
          text: "我们可能收集你主动提供的信息（联系邮箱）以及网站运行与统计所需的技术数据（取决于同意）。",
        },
        {
          title: "用途",
          text: "用于回复咨询、优化体验、分析性能并保障网站安全。",
        },
        {
          title: "保存期限",
          text: "数据仅在实现目的所需期限内保存，随后删除或匿名化。",
        },
        {
          title: "你的权利",
          text: "你可以通过邮件联系我们，申请访问、更正或删除相关数据。",
        },
      ],
      contact: "联系 Genesis Connect",
    },
  }[safeLocale];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#2A1C15] pb-16 pt-28 text-[#FAF9F6] sm:pb-20 md:pt-32">
      <div className="page-shell">
        <Reveal className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/45">{page.eyebrow}</p>
          <h1 className="mt-6 break-words font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">{page.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/70 md:text-lg">{page.intro}</p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2">
          {page.sections.map((section, index) => (
            <Reveal
              key={section.title}
              delay={index * 80}
              className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8"
            >
              <h2 className="break-words font-serif text-2xl">{section.title}</h2>
              <p className="mt-5 break-words text-sm leading-7 text-[#FAF9F6]/72 md:text-base">{section.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-10 sm:mt-12">
          <a
            href={`mailto:${businessEmail}`}
            className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/20 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
          >
            {page.contact}
          </a>
        </Reveal>
      </div>
    </div>
  );
}

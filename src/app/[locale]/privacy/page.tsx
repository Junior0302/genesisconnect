import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/pageMetadata";
import {
  businessEmail,
  companyLegalForm,
  companyLegalName,
  companyNaf,
  companySiret,
  companySiren,
  companyTradeName,
  helpEmail,
  siteName,
  studioAddress,
  publicStudioLocation,
  businessPhone,
} from "@/lib/seo";

type Locale = "fr" | "en" | "zh";

type PrivacySection = {
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
};

const privacySeo: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: "Politique de confidentialité",
    description:
      "Genesis Connect décrit ici le responsable du traitement, les données collectées, les finalités, les destinataires, la conservation et vos droits.",
  },
  en: {
    title: "Privacy policy",
    description:
      "Genesis Connect explains the data controller, collected data, purposes, recipients, retention and your rights.",
  },
  zh: {
    title: "隐私政策",
    description: "Genesis Connect 说明数据处理负责人、收集的数据、用途、接收方、保存期限与您的权利。",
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

  const page: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: PrivacySection[];
    contact: string;
  } = {
    fr: {
      eyebrow: "Confidentialité",
      title: "Politique de confidentialité",
      intro:
        "Cette page décrit quelles informations Genesis Connect peut traiter lorsque vous utilisez le site, pour quelles raisons, et quels sont vos droits.",
      sections: [
        {
          title: "Responsable du traitement",
          text: `${companyLegalName}, ${companyLegalForm.toLowerCase()}, nom commercial ${companyTradeName}, SIREN ${companySiren}, SIRET ${companySiret}, APE ${companyNaf}. Siège (création d'entreprise) : ${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}. Bureau (fiche Google) : ${publicStudioLocation}. Contact : ${businessEmail}, ${businessPhone}. Horaires : lundi–vendredi 09:00–17:00.`,
        },
        {
          title: "Données collectées",
          text: `Formulaire de contact : nom, email, entreprise, type de projet, budget et message. Programme Aide : les informations que vous envoyez par email à ${helpEmail}. Demandes adressées à ${businessEmail}. Journaux techniques liés à l’hébergement, tels que l’adresse IP, la date, la page consultée et le type de navigateur, pour le fonctionnement et la sécurité du site. Mesure d’audience Google Analytics (identifiant G-01QV0Z58V8) uniquement si vous l’acceptez.`,
        },
        {
          title: "Finalités",
          text: "Répondre à vos demandes de contact et d’aide, étudier un projet, assurer le fonctionnement et la sécurité du site, et, si vous l’acceptez, mesurer l’audience pour comprendre l’usage du site.",
        },
        {
          title: "Bases légales",
          text: "Pour une demande de contact ou d’aide : votre demande, et notre intérêt à y répondre. Pour la mesure d’audience : votre consentement, que vous pouvez refuser.",
        },
        {
          title: "Destinataires",
          text: "Les données sont destinées à Genesis Connect. L’hébergement du site est assuré par Vercel Inc. Google Analytics n’est chargé que si vous acceptez la mesure d’audience.",
        },
        {
          title: "Conservation",
          text: "Les données liées à une demande sont conservées le temps nécessaire au traitement de la demande, puis archivage limité si une obligation légale l’exige. Votre choix concernant la mesure d’audience est mémorisé dans votre navigateur jusqu’à ce que vous le modifiiez ou l’effaciez.",
        },
        {
          title: "Vos droits",
          text: `Vous pouvez demander l’accès, la rectification, l’effacement, l’opposition, la limitation du traitement et la portabilité de vos données en écrivant à ${businessEmail}. Vous pouvez également introduire une réclamation auprès de la CNIL (www.cnil.fr).`,
        },
        {
          title: "Cookies",
          text: "Le détail des cookies nécessaires, de la mesure d’audience et de vos choix figure dans la politique cookies.",
          href: "/cookies",
          linkLabel: "Consulter la politique cookies",
        },
      ],
      contact: "Contacter Genesis Connect",
    },
    en: {
      eyebrow: "Privacy",
      title: "Privacy policy",
      intro:
        "This page explains which information Genesis Connect may process when you use the website, why, and what your rights are.",
      sections: [
        {
          title: "Data controller",
          text: `${companyLegalName}, sole proprietor, trade name ${companyTradeName}, SIREN ${companySiren}, SIRET ${companySiret}, APE ${companyNaf}. Registered office: ${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}, France. Office (Google listing): ${publicStudioLocation}. Contact: ${businessEmail}, ${businessPhone}. Hours: Monday–Friday 09:00–17:00.`,
        },
        {
          title: "Collected data",
          text: `Contact form: name, email, company, project type, budget and message. Help program: the information you send by email to ${helpEmail}. Requests sent to ${businessEmail}. Technical hosting logs such as IP address, date, page viewed and browser type, used for operation and security. Google Analytics audience measurement (ID G-01QV0Z58V8) only if you accept it.`,
        },
        {
          title: "Purposes",
          text: "Respond to contact and help requests, review a project, keep the website running and secure, and, if you accept it, measure audience to understand how the site is used.",
        },
        {
          title: "Legal bases",
          text: "For a contact or help request: your request, and our interest in answering it. For audience measurement: your consent, which you may refuse.",
        },
        {
          title: "Recipients",
          text: "Data is intended for Genesis Connect. The website is hosted by Vercel Inc. Google Analytics is loaded only if you accept audience measurement.",
        },
        {
          title: "Retention",
          text: "Data linked to a request is kept for as long as needed to handle that request, then archived only in a limited way if a legal obligation requires it. Your audience-measurement choice is stored in your browser until you change or delete it.",
        },
        {
          title: "Your rights",
          text: `You may request access, rectification, erasure, objection, restriction of processing and portability of your data by writing to ${businessEmail}. You may also lodge a complaint with the CNIL (www.cnil.fr).`,
        },
        {
          title: "Cookies",
          text: "Details on necessary cookies, audience measurement and your choices are set out in the cookie policy.",
          href: "/cookies",
          linkLabel: "Read the cookie policy",
        },
      ],
      contact: "Contact Genesis Connect",
    },
    zh: {
      eyebrow: "隐私",
      title: "隐私政策",
      intro: "本页说明您使用本网站时，Genesis Connect 可能处理哪些信息、处理原因，以及您享有的权利。",
      sections: [
        {
          title: "数据处理负责人",
          text: `${companyLegalName}，个体经营者，商号 ${companyTradeName}，SIREN ${companySiren}，SIRET ${companySiret}，APE ${companyNaf}。注册地址：${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}, France。办公室（Google商家）：${publicStudioLocation}。联系方式：${businessEmail}，${businessPhone}。营业时间：周一至周五 09:00–17:00。`,
        },
        {
          title: "收集的数据",
          text: `联系表单：姓名、邮箱、公司、项目类型、预算与留言。Help 计划：您发送至 ${helpEmail} 的邮件信息。发送至 ${businessEmail} 的咨询。与托管相关的技术日志，例如 IP 地址、日期、访问页面与浏览器类型，用于网站运行与安全。仅在您同意后启用 Google Analytics 访问统计（标识 G-01QV0Z58V8）。`,
        },
        {
          title: "用途",
          text: "回复联系与帮助请求、评估项目、保障网站运行与安全；若您同意，则统计访问情况以了解网站使用方式。",
        },
        {
          title: "法律依据",
          text: "联系或帮助请求：基于您的请求，以及我们予以回复的正当利益。访问统计：基于您的同意，您可以拒绝。",
        },
        {
          title: "接收方",
          text: "数据用于 Genesis Connect。网站由 Vercel Inc. 托管。仅在您接受访问统计后才会加载 Google Analytics。",
        },
        {
          title: "保存期限",
          text: "与请求相关的数据在处理该请求所需期间保存；如有法定义务，再作有限归档。您对访问统计的选择会保存在浏览器中，直至您更改或删除。",
        },
        {
          title: "您的权利",
          text: `您可以通过 ${businessEmail} 申请访问、更正、删除、反对、限制处理及数据可携带。您也可以向法国国家信息与自由委员会 CNIL（www.cnil.fr）提出投诉。`,
        },
        {
          title: "Cookies",
          text: "必要 cookies、访问统计与您的选择详见 Cookie 政策。",
          href: "/cookies",
          linkLabel: "查看 Cookie 政策",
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

        <div className="mx-auto mt-10 grid w-full max-w-4xl gap-5 sm:mt-14 sm:gap-6 lg:max-w-5xl lg:grid-cols-2">
          {page.sections.map((section, index) => (
            <Reveal
              key={section.title}
              delay={index * 80}
              className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8"
            >
              <h2 className="break-words font-serif text-2xl">{section.title}</h2>
              <p className="mt-5 break-words text-sm leading-7 text-[#FAF9F6]/72 md:text-base">{section.text}</p>
              {section.href && section.linkLabel ? (
                <Link
                  href={section.href}
                  className="mt-5 inline-flex max-w-full items-center text-sm text-[#FAF9F6]/85 underline decoration-[#FAF9F6]/30 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
                >
                  {section.linkLabel}
                </Link>
              ) : null}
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

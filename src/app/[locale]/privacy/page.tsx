type Locale = "fr" | "en" | "zh";

import Reveal from "@/components/ui/Reveal";
import { businessEmail, businessPhone, siteName, studioAddress } from "@/lib/seo";
import { Link } from "@/i18n/routing";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = ["fr", "en", "zh"].includes(locale as Locale) ? (locale as Locale) : "fr";
  const address = `${studioAddress.streetAddress}, ${studioAddress.postalCode} ${studioAddress.addressLocality}`;

  const page = {
    fr: {
      eyebrow: "Confidentialité",
      title: "Politique de confidentialité",
      updated: "Dernière mise à jour : 21 août 2026",
      intro:
        "Cette politique décrit comment Genesis Connect Studio collecte, utilise et protège vos données personnelles, conformément au RGPD et à la loi Informatique et Libertés. Elle couvre le site, le formulaire de contact, Google Analytics, Google Ads et l’hébergement.",
      sections: [
        {
          title: "Responsable du traitement",
          text: `${siteName} Studio, ${address}. Contact : ${businessEmail} / ${businessPhone}. Le responsable du traitement est le directeur de la publication, Niaty Junior Tamba.`,
        },
        {
          title: "Données collectées",
          text: "Via le formulaire : nom, email, entreprise, budget indicatif, type de projet, message. Techniques : adresse IP, logs serveur, type de navigateur, pages consultées. Si vous acceptez les cookies de mesure et publicité : identifiants Google Analytics et Google Ads. Aucun paiement n’est traité sur ce site.",
        },
        {
          title: "Finalités et bases légales",
          text: "Répondre à vos demandes (exécution de mesures précontractuelles). Sécuriser le site et prévenir les abus (intérêt légitime). Mesure d’audience et amélioration du site (consentement). Publicité Google Ads, conversion et remarketing éventuel (consentement). Obligations légales (conservation des échanges si nécessaire).",
        },
        {
          id: "cookies",
          title: "Cookies, Analytics et Google Ads",
          text: "Cookies essentiels : fonctionnement du site, mémorisation de votre choix de consentement. Cookies de mesure (Google Analytics 4) et publicitaires (Google Ads) uniquement si vous cliquez sur « Tout accepter ». Vous pouvez limiter le traitement aux cookies essentiels. Le bandeau de consentement permet de changer d’avis en vidant le stockage local du navigateur, ou en nous écrivant.",
        },
        {
          title: "Destinataires et sous-traitants",
          text: "Vercel Inc. (hébergement, États-Unis). FormSubmit (acheminement des messages du formulaire). Google Ireland / Google LLC (Analytics et, le cas échéant, Ads). Ces prestataires n’utilisent les données que pour fournir leur service. Transferts hors UE : clauses contractuelles types et mesures complémentaires lorsque applicable.",
        },
        {
          title: "Durées de conservation",
          text: "Demandes de contact : 24 mois après le dernier échange, sauf relation commerciale en cours. Logs techniques : 12 mois. Consentement cookies : 13 mois. Données Analytics / Ads : selon la configuration Google, dans la limite de 14 mois pour Analytics.",
        },
        {
          title: "Vos droits",
          text: "Accès, rectification, effacement, limitation, opposition, portabilité, et retrait du consentement à tout moment. Vous pouvez aussi définir des directives post-mortem. Pour exercer ces droits : écrivez à hello@genesisconnectstudio.com ou contact@genesisconnectstudio.com. Une pièce d’identité peut être demandée en cas de doute. Réponse sous un mois.",
        },
        {
          title: "Réclamation",
          text: "Si vous estimez que vos droits ne sont pas respectés, vous pouvez saisir la CNIL (Commission Nationale de l’Informatique et des Libertés), 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, https://www.cnil.fr.",
        },
      ],
      legalLink: "Voir aussi les mentions légales",
      contact: "Contacter Genesis Connect",
    },
    en: {
      eyebrow: "Privacy",
      title: "Privacy policy",
      updated: "Last updated: 21 August 2026",
      intro:
        "This policy explains how Genesis Connect Studio collects, uses and protects personal data under the GDPR. It covers the website, the contact form, Google Analytics, Google Ads and hosting.",
      sections: [
        {
          title: "Data controller",
          text: `${siteName} Studio, ${address}. Contact: ${businessEmail} / ${businessPhone}. The controller is the publication director, Niaty Junior Tamba.`,
        },
        {
          title: "Data collected",
          text: "Through the form: name, email, company, indicative budget, project type, message. Technical data: IP address, server logs, browser type, pages viewed. If you accept measurement and advertising cookies: Google Analytics and Google Ads identifiers. No payment is processed on this website.",
        },
        {
          title: "Purposes and legal bases",
          text: "Responding to enquiries (pre-contractual steps). Securing the site and preventing abuse (legitimate interest). Audience measurement and site improvement (consent). Google Ads, conversion tracking and possible remarketing (consent). Legal obligations when exchanges must be kept.",
        },
        {
          id: "cookies",
          title: "Cookies, Analytics and Google Ads",
          text: "Essential cookies: site operation and remembering your consent choice. Measurement cookies (Google Analytics 4) and advertising cookies (Google Ads) only if you choose “Accept all”. You can limit processing to essential cookies. Clear local storage or write to us to change your choice.",
        },
        {
          title: "Recipients and processors",
          text: "Vercel Inc. (hosting, United States). FormSubmit (contact form delivery). Google Ireland / Google LLC (Analytics and, where used, Ads). These providers process data only to deliver their service. Transfers outside the EU use standard contractual clauses where applicable.",
        },
        {
          title: "Retention",
          text: "Contact requests: 24 months after the last exchange, unless a project is ongoing. Technical logs: 12 months. Cookie consent: 13 months. Analytics / Ads data: according to Google settings, up to 14 months for Analytics.",
        },
        {
          title: "Your rights",
          text: "Access, rectification, erasure, restriction, objection, portability, and withdrawal of consent at any time. To exercise these rights, email hello@genesisconnectstudio.com or contact@genesisconnectstudio.com. ID may be requested if needed. We reply within one month.",
        },
        {
          title: "Complaints",
          text: "You may lodge a complaint with the CNIL (French data protection authority), 3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, https://www.cnil.fr.",
        },
      ],
      legalLink: "See also the legal notice",
      contact: "Contact Genesis Connect",
    },
    zh: {
      eyebrow: "隐私",
      title: "隐私政策",
      updated: "最近更新：2026 年 8 月 21 日",
      intro:
        "本政策说明 Genesis Connect Studio 如何依据 GDPR 收集、使用与保护个人数据，涵盖网站、联系表单、Google Analytics、Google Ads 与托管服务。",
      sections: [
        {
          title: "数据控制者",
          text: `${siteName} Studio，${address}。联系方式：${businessEmail} / ${businessPhone}。数据控制者为出版负责人 Niaty Junior Tamba。`,
        },
        {
          title: "收集的数据",
          text: "通过表单：姓名、邮箱、公司、预算区间、项目类型、留言。技术数据：IP、服务器日志、浏览器类型、浏览页面。若你同意统计与广告 Cookie：Google Analytics 与 Google Ads 标识。本站不处理付款。",
        },
        {
          title: "用途与法律依据",
          text: "回复咨询（合同前措施）。保障网站安全、防止滥用（合法利益）。受众统计与网站改进（同意）。Google Ads、转化跟踪与可能的再营销（同意）。必要时履行法定义务。",
        },
        {
          id: "cookies",
          title: "Cookie、Analytics 与 Google Ads",
          text: "必要 Cookie：网站运行与记住你的同意选择。统计 Cookie（Google Analytics 4）与广告 Cookie（Google Ads）仅在你选择“全部接受”后启用。你可以仅保留必要 Cookie。",
        },
        {
          title: "接收方与处理者",
          text: "Vercel Inc.（托管，美国）。FormSubmit（表单转发）。Google Ireland / Google LLC（Analytics，以及在启用时的 Ads）。欧盟以外的传输在适用时使用标准合同条款。",
        },
        {
          title: "保存期限",
          text: "联系请求：最后一次沟通后 24 个月（项目进行中除外）。技术日志：12 个月。Cookie 同意：13 个月。Analytics / Ads：按 Google 配置，Analytics 最长 14 个月。",
        },
        {
          title: "你的权利",
          text: "访问、更正、删除、限制、反对、可携带，以及随时撤回同意。请发送邮件至 hello@genesisconnectstudio.com 或 contact@genesisconnectstudio.com。必要时可要求身份证明。我们在一个月内回复。",
        },
        {
          title: "投诉",
          text: "你可向法国数据保护机构 CNIL 投诉：3 Place de Fontenoy, TSA 80715, 75334 Paris Cedex 07，https://www.cnil.fr。",
        },
      ],
      legalLink: "同时查看法律信息",
      contact: "联系 Genesis Connect",
    },
  }[safeLocale];

  return (
    <main className="min-h-screen bg-[#2A1C15] px-6 pb-20 pt-36 text-[#FAF9F6] md:px-12">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/45">{page.eyebrow}</p>
          <h1 className="mt-6 font-serif text-4xl leading-tight md:text-6xl">{page.title}</h1>
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/40">{page.updated}</p>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/70 md:text-lg">{page.intro}</p>
        </Reveal>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {page.sections.map((section, index) => (
            <Reveal
              key={section.title}
              delay={index * 80}
              className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710] p-8"
            >
              <h2
                id={"id" in section ? section.id : undefined}
                className="scroll-mt-28 font-serif text-2xl"
              >
                {section.title}
              </h2>
              <p className="mt-5 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">{section.text}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-12 flex flex-wrap gap-4">
          <a
            href={`mailto:${businessEmail}`}
            className="inline-flex items-center rounded-full border border-[#FAF9F6]/20 px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6]"
          >
            {page.contact}
          </a>
          <Link
            href="/legal"
            className="inline-flex items-center rounded-full border border-[#FAF9F6]/20 px-7 py-3 text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6]"
          >
            {page.legalLink}
          </Link>
        </Reveal>
      </div>
    </main>
  );
}

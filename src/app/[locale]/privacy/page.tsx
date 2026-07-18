type Locale = "fr" | "en" | "zh";

import Reveal from "@/components/ui/Reveal";
import { businessEmail } from "@/lib/seo";

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = ["fr", "en", "zh"].includes(locale as Locale)
    ? (locale as Locale)
    : "fr";

  const page = {
    fr: {
      eyebrow: "Confidentialité",
      title: "Politique de confidentialité",
      intro:
        "Genesis Connect est une vitrine. Nous ne collectons pas de données personnelles via des formulaires, cookies analytics ou outils de tracking.",
      sections: [
        {
          title: "Données collectées",
          text: "Aucune donnée personnelle n’est collectée automatiquement. Si vous nous écrivez par email, seules les informations que vous choisissez d’envoyer sont reçues.",
        },
        {
          title: "Cookies & mesure d’audience",
          text: "Ce site n’utilise pas Google Analytics ni cookies de tracking. Aucune bannière de consentement n’est nécessaire.",
        },
        {
          title: "Finalités",
          text: "Le site sert uniquement à présenter le studio et à permettre une prise de contact par email.",
        },
        {
          title: "Vos droits",
          text: "Pour toute question relative à un email que vous nous avez envoyé, contactez-nous à l’adresse ci-dessous.",
        },
      ],
      contact: "Contacter Genesis Connect",
    },
    en: {
      eyebrow: "Privacy",
      title: "Privacy policy",
      intro:
        "Genesis Connect is a showcase site. We do not collect personal data through forms, analytics cookies or tracking tools.",
      sections: [
        {
          title: "Collected data",
          text: "No personal data is collected automatically. If you email us, we only receive the information you choose to send.",
        },
        {
          title: "Cookies & analytics",
          text: "This site does not use Google Analytics or tracking cookies. No consent banner is required.",
        },
        {
          title: "Purposes",
          text: "The site exists only to present the studio and enable contact by email.",
        },
        {
          title: "Your rights",
          text: "For any question about an email you sent us, contact us at the address below.",
        },
      ],
      contact: "Contact Genesis Connect",
    },
    zh: {
      eyebrow: "隐私",
      title: "隐私政策",
      intro:
        "Genesis Connect 是展示型网站。我们不会通过表单、统计 cookie 或追踪工具收集个人数据。",
      sections: [
        {
          title: "收集的数据",
          text: "不会自动收集个人数据。若你通过邮件联系我们，我们只会收到你主动发送的信息。",
        },
        {
          title: "Cookies 与统计",
          text: "本站不使用 Google Analytics 或追踪 cookie，因此无需同意横幅。",
        },
        {
          title: "用途",
          text: "网站仅用于展示工作室，并通过邮件进行联系。",
        },
        {
          title: "你的权利",
          text: "如对你发送的邮件有任何疑问，请通过下方邮箱联系我们。",
        },
      ],
      contact: "联系 Genesis Connect",
    },
  } as const;

  const content = page[safeLocale];

  return (
    <section className="min-h-screen bg-[#2A1C15] px-5 pb-20 pt-28 text-[#FAF9F6] sm:px-6 md:px-12 md:pb-24 md:pt-36">
      <div className="mx-auto flex max-w-4xl flex-col gap-12">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FAF9F6]/45">
            {content.eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-[2.4rem] leading-[1.02] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            {content.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/70 md:text-lg">
            {content.intro}
          </p>
        </Reveal>

        <div className="space-y-5">
          {content.sections.map((section, index) => (
            <Reveal key={section.title} delay={index * 60}>
              <div className="rounded-[24px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8">
                <h2 className="font-serif text-2xl text-[#FAF9F6]">{section.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/68 md:text-base">
                  {section.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <a
            href={`mailto:${businessEmail}`}
            data-allow-copy
            className="inline-flex items-center rounded-full border border-[#FAF9F6]/25 px-7 py-3 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
          >
            {content.contact}
          </a>
        </Reveal>
      </div>
    </section>
  );
}

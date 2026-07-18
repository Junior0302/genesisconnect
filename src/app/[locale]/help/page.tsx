"use client";

import { useLocale } from "next-intl";
import TransitionLink from "@/components/ui/TransitionLink";
import { businessEmail } from "@/lib/seo";

type Locale = "fr" | "en" | "zh";

export default function HelpPage() {
  const locale = useLocale() as Locale;
  const safeLocale: Locale = ["fr", "en", "zh"].includes(locale) ? locale : "fr";

  const content = {
    fr: {
      eyebrow: "Help",
      title: "Un coup de main pour les projets qui comptent.",
      description:
        "Pour les fondateurs et petites structures avec un budget limité, nous pouvons accompagner la création d’un site clair ou d’une première expérience digitale soignée.",
      whyTitle: "Ce que l’on peut soutenir",
      whyText:
        "Help reste dans le périmètre du studio : sites internet et expériences 3D uniquement.",
      supportProjects: [
        "Site vitrine simple et professionnel",
        "Refonte légère d’un site existant",
        "Première présence visuelle soignée",
        "Cadrage d’une intention 3D / immersive (selon faisabilité)",
      ],
      eligibilityTitle: "Qui peut candidater",
      eligibility: [
        "Nouveaux entrepreneurs",
        "Petites structures à budget limité",
        "Associations locales",
        "Projets utiles, clairs et sérieux",
      ],
      applyTitle: "Comment candidater",
      applySteps: [
        "Préparez un email court et structuré.",
        "Indiquez le besoin (site ou 3D), le budget et le délai.",
        "Envoyez via le bouton ci-dessous.",
      ],
      criteriaTitle: "Critères",
      conditions: [
        "Besoin réel et explicable",
        "Budget annoncé honnêtement",
        "Délais réalistes",
        "Fit avec sites web ou 3D uniquement",
      ],
      formTitle: "Informations utiles",
      formLead: "Plus le message est clair, plus la réponse est utile.",
      formItems: [
        "Nom",
        "Structure",
        "Projet (site / 3D)",
        "Objectif",
        "Budget",
        "Délais",
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        {
          question: "Est-ce réservé aux gros budgets ?",
          answer:
            "Non. Help existe pour les budgets encadrés, à condition que le besoin soit clair et faisable.",
        },
        {
          question: "Quels besoins sont acceptés ?",
          answer:
            "Uniquement site internet et, selon le cas, une intention 3D / immersive.",
        },
        {
          question: "Comment postuler ?",
          answer:
            "Envoyez un email structuré avec les informations demandées. Nous répondons avec un cadrage simple.",
        },
      ],
      ctaTitle: "Prêt à écrire ?",
      ctaText: "Décrivez votre situation. Nous revenons avec une réponse claire.",
      ctaButton: "Demander de l’aide",
      sendEmail: "Envoyer un email",
    },
    en: {
      eyebrow: "Help",
      title: "Support for projects that matter.",
      description:
        "For founders and small teams with limited budgets, we can help shape a clear website or a carefully framed first digital experience.",
      whyTitle: "What we can support",
      whyText:
        "Help stays within the studio scope: websites and 3D experiences only.",
      supportProjects: [
        "Simple professional brochure website",
        "Light redesign of an existing site",
        "A clean first visual presence",
        "Framing a 3D / immersive intent (when feasible)",
      ],
      eligibilityTitle: "Who can apply",
      eligibility: [
        "New founders",
        "Small teams with limited budgets",
        "Local associations",
        "Useful, clear and serious projects",
      ],
      applyTitle: "How to apply",
      applySteps: [
        "Prepare a short structured email.",
        "State the need (website or 3D), budget and timeline.",
        "Send it with the button below.",
      ],
      criteriaTitle: "Criteria",
      conditions: [
        "A real, explainable need",
        "An honest budget",
        "Realistic timelines",
        "Fit with websites or 3D only",
      ],
      formTitle: "Useful information",
      formLead: "The clearer the message, the more useful the reply.",
      formItems: [
        "Name",
        "Organization",
        "Project (website / 3D)",
        "Goal",
        "Budget",
        "Timeline",
      ],
      faqTitle: "FAQ",
      faq: [
        {
          question: "Is this only for large budgets?",
          answer:
            "No. Help exists for constrained budgets, as long as the need is clear and feasible.",
        },
        {
          question: "What needs are accepted?",
          answer:
            "Websites only, and sometimes a 3D / immersive intent.",
        },
        {
          question: "How do I apply?",
          answer:
            "Send a structured email with the requested information. We’ll reply with a simple frame.",
        },
      ],
      ctaTitle: "Ready to write?",
      ctaText: "Describe your situation. We’ll come back with a clear answer.",
      ctaButton: "Ask for help",
      sendEmail: "Send an email",
    },
    zh: {
      eyebrow: "帮助",
      title: "支持值得认真做的项目。",
      description:
        "面向预算有限的创始人与小团队，我们可以协助打造清晰网站或第一版精心数字形象。",
      whyTitle: "我们可以支持什么",
      whyText:
        "Help 只覆盖工作室范围：网站与 3D 体验。",
      supportProjects: [
        "简洁专业的展示型网站",
        "现有网站的轻度改版",
        "清晰的第一版视觉形象",
        "3D / 沉浸式意向梳理（视可行性）",
      ],
      eligibilityTitle: "谁可以申请",
      eligibility: [
        "新创业者",
        "预算有限的小团队",
        "本地协会",
        "目标清晰、态度认真的项目",
      ],
      applyTitle: "如何申请",
      applySteps: [
        "准备一封简短结构化邮件。",
        "说明需求（网站或 3D）、预算与时间。",
        "通过下方按钮发送。",
      ],
      criteriaTitle: "标准",
      conditions: [
        "需求真实可解释",
        "预算如实说明",
        "时间现实",
        "仅限网站或 3D",
      ],
      formTitle: "有用信息",
      formLead: "信息越清楚，回复越有用。",
      formItems: ["姓名", "组织", "项目（网站 / 3D）", "目标", "预算", "时间"],
      faqTitle: "常见问题",
      faq: [
        {
          question: "只适合大预算吗？",
          answer: "不是。Help 面向预算有限但需求清晰、可落地的项目。",
        },
        {
          question: "可以申请哪些支持？",
          answer: "仅网站，以及部分 3D / 沉浸式意向。",
        },
        {
          question: "如何提交？",
          answer: "发送结构化邮件并写清所需信息，我们会给出清晰框架。",
        },
      ],
      ctaTitle: "准备好写信了吗？",
      ctaText: "描述你的情况，我们会给出清晰回复。",
      ctaButton: "申请帮助",
      sendEmail: "发送邮件",
    },
  } as const;

  const page = content[safeLocale];
  const mailSubject =
    safeLocale === "fr"
      ? "Demande Help - Genesis Connect"
      : safeLocale === "en"
        ? "Help request - Genesis Connect"
        : "Help 申请 - Genesis Connect";
  const mailBody =
    safeLocale === "fr"
      ? `Nom :\nStructure :\nProjet (site / 3D) :\nObjectif :\nBudget :\nDelais :\nNotes :`
      : safeLocale === "en"
        ? `Name:\nOrganization:\nProject (website / 3D):\nGoal:\nBudget:\nTimeline:\nNotes:`
        : `姓名：\n组织：\n项目（网站 / 3D）：\n目标：\n预算：\n时间：\n备注：`;
  const mailtoHref = `mailto:${businessEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  return (
    <div className="min-h-screen bg-[#2A1C15] px-5 pb-20 pt-28 text-[#FAF9F6] sm:px-6 md:px-12 md:pt-36">
      <div className="mx-auto max-w-5xl">
        <div className="max-w-3xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FAF9F6]/45">
            {page.eyebrow}
          </p>
          <h1 className="mt-5 font-serif text-[2.4rem] leading-[1.02] tracking-[-0.03em] sm:text-5xl md:text-6xl">
            {page.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/70 md:text-lg">
            {page.description}
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2">
          <section className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/45">
              {page.whyTitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF9F6]/72 md:text-base">
              {page.whyText}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm leading-relaxed text-[#FAF9F6]/68">
              {page.supportProjects.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/45">
              {page.eligibilityTitle}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#FAF9F6]/68">
              {page.eligibility.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/45">
              {page.criteriaTitle}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#FAF9F6]/68">
              {page.conditions.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <section className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/45">
              {page.applyTitle}
            </p>
            <ol className="mt-5 space-y-3 text-sm leading-relaxed text-[#FAF9F6]/68">
              {page.applySteps.map((item, index) => (
                <li key={item} className="flex gap-3">
                  <span className="text-[#D4AF37]">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
            <a
              href={mailtoHref}
              className="mt-8 inline-flex items-center rounded-full border border-[#FAF9F6]/25 px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
            >
              {page.sendEmail}
            </a>
          </section>

          <section className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/45">
              {page.formTitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#FAF9F6]/68">
              {page.formLead}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {page.formItems.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[#FAF9F6]/10 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#FAF9F6]/65"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>
        </div>

        <section className="mt-5 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/45">
            {page.faqTitle}
          </p>
          <div className="mt-6 space-y-6">
            {page.faq.map((item) => (
              <div
                key={item.question}
                className="border-b border-[#FAF9F6]/8 pb-6 last:border-b-0 last:pb-0"
              >
                <h2 className="font-serif text-xl text-[#FAF9F6] md:text-2xl">
                  {item.question}
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#FAF9F6]/68 md:text-base">
                  {item.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        <div className="mt-5 rounded-[28px] border border-[#D4AF37]/25 bg-[#D4AF37]/8 p-6 md:p-8">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
            {page.ctaTitle}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/75">
            {page.ctaText}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={mailtoHref}
              className="inline-flex items-center justify-center rounded-full border border-[#FAF9F6]/25 px-7 py-3 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
            >
              {page.ctaButton}
            </a>
            <TransitionLink
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-[#FAF9F6]/12 px-7 py-3 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6]/70 transition-colors hover:border-[#FAF9F6]/30 hover:text-[#FAF9F6]"
            >
              Contact
            </TransitionLink>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useLocale } from "next-intl";
import TransitionLink from "@/components/ui/TransitionLink";
import { helpEmail } from "@/lib/seo";

type Locale = "fr" | "en" | "zh";

export default function HelpPage() {
  const locale = useLocale() as Locale;
  const safeLocale: Locale = ["fr", "en", "zh"].includes(locale) ? locale : "fr";

  const content = {
    fr: {
      eyebrow: "Aide",
      title: "Soutenir les projets qui méritent d'exister.",
      description:
        "Genesis Connect souhaite aider les nouveaux entrepreneurs, petites entreprises, associations et structures à faible budget avec un accompagnement numérique clair, humain et réaliste.",
      whyTitle: "Pourquoi Genesis Connect aide certains projets",
      whyText:
        "Chez Genesis Connect, nous savons que certaines idées ont du potentiel mais peu de moyens. Le programme Aide est né de cette conviction : rendre la technologie accessible, utile et durable pour les petites structures.",
      engagementTitle: "Notre engagement",
      engagementText:
        "Nous cherchons à proposer un accompagnement proportionné au contexte du projet : diagnostic, priorisation, cadre simple, solutions pragmatiques, et niveau d'exigence professionnel.",
      eligibilityTitle: "Qui peut candidater",
      eligibility: [
        "Nouveaux entrepreneurs en phase de lancement",
        "Petites entreprises avec besoin de structuration numérique",
        "Associations et structures d'intérêt local",
        "Projets utiles avec budget limité mais ambition sérieuse",
      ],
      supportTitle: "Projets que nous souhaitons soutenir",
      supportProjects: [
        "Mise en place d'une présence web professionnelle",
        "Création d'un site vitrine clair et crédible",
        "Refonte digitale d'une présence existante",
        "Accompagnement à la conception d'une expérience web premium",
      ],
      applyTitle: "Comment candidater",
      applySteps: [
        "Préparez un email structuré avec les informations ci-dessous.",
        "Expliquez votre besoin principal et votre contexte (budget / délais / contraintes).",
        "Envoyez votre demande via le bouton email ci-dessous.",
      ],
      criteriaTitle: "Critères de sélection",
      conditions: [
        "Le besoin doit être réel, concret et explicable.",
        "Le projet doit avoir une utilité claire ou un potentiel de structuration durable.",
        "Le budget n'a pas besoin d'être élevé, mais il doit être annoncé honnêtement.",
        "Les délais, les contraintes et les attentes doivent être précisés.",
      ],
      formTitle: "Informations à fournir",
      formLead:
        "Pour étudier une demande d'accompagnement, nous avons besoin d'un minimum de contexte afin de vous répondre utilement.",
      formItems: [
        "Nom",
        "Prénom",
        "Entreprise",
        "Secteur d'activité",
        "Présentation du projet",
        "Histoire du projet",
        "Besoins",
        "Objectifs",
        "Budget disponible",
        "Délais souhaités",
      ],
      faqTitle: "Questions fréquentes",
      faq: [
        {
          question: "Le programme est-il réservé aux structures avec un gros budget ?",
          answer:
            "Non. Cette page existe justement pour les structures qui ont un besoin réel mais un budget encadré. L'important est la clarté du besoin, la cohérence du projet et la faisabilité.",
        },
        {
          question: "Quels types de besoins peuvent être traités ?",
          answer:
            "Création de site internet, refonte digitale, plateforme web sur mesure et cadrage d'une présence premium.",
        },
        {
          question: "Comment faire une demande ?",
          answer:
            "Le plus simple est d'envoyer un email structuré avec les informations demandées. Cela nous permet d'analyser rapidement la situation et de répondre proprement.",
        },
      ],
      ctaTitle: "Vous souhaitez clarifier la suite ?",
      ctaText: "Parlez-nous de votre situation. Nous vous répondons avec une proposition claire, un niveau de priorité et les prochaines étapes.",
      ctaButton: "Demander de l'aide",
    },
    en: {
      eyebrow: "Help",
      title: "Supporting projects that deserve to exist.",
      description:
        "Genesis Connect wants to support new founders, small businesses, associations and low-budget structures with clear, human and realistic digital guidance.",
      whyTitle: "Why Genesis Connect supports some projects",
      whyText:
        "Some ideas have real potential but limited means. The Help program exists to make technology accessible, useful and sustainable for small organizations.",
      engagementTitle: "Our commitment",
      engagementText:
        "We aim to provide support that matches the real context of the project: diagnosis, prioritization, pragmatic solutions and professional standards.",
      eligibilityTitle: "Who can apply",
      eligibility: [
        "New entrepreneurs launching a project",
        "Small businesses needing digital structure",
        "Associations and local-impact organizations",
        "Useful projects with limited but honest budgets",
      ],
      supportTitle: "Projects we want to support",
      supportProjects: [
        "Professional web presence and launch support",
        "A clear, credible showcase website",
        "Digital redesign of an existing presence",
        "Guidance to design a premium web experience",
      ],
      applyTitle: "How to apply",
      applySteps: [
        "Prepare a structured email with the information below.",
        "Explain your main need and constraints (budget / timeline / context).",
        "Send your request using the email button below.",
      ],
      criteriaTitle: "Selection criteria",
      conditions: [
        "The need must be real, concrete and explainable.",
        "The project should have clear usefulness or long-term structuring value.",
        "The budget does not have to be high, but it must be stated honestly.",
        "Timelines, constraints and expectations should be clearly defined.",
      ],
      formTitle: "Information to provide",
      formLead:
        "To review a support request, we need enough context to understand the project and reply usefully.",
      formItems: [
        "First name",
        "Last name",
        "Company",
        "Business sector",
        "Project overview",
        "Project story",
        "Needs",
        "Objectives",
        "Available budget",
        "Desired timeline",
      ],
      faqTitle: "Frequently asked questions",
      faq: [
        {
          question: "Is this only for large budgets?",
          answer:
            "No. This page exists precisely for structures with a genuine need and a limited budget. What matters most is clarity, seriousness and feasibility.",
        },
        {
          question: "What kind of support can be requested?",
          answer:
            "Website creation, digital redesign, custom web platform and framing of a premium presence.",
        },
        {
          question: "How should I apply?",
          answer:
            "The best option is to send a structured email with the requested information so we can quickly understand the context and respond properly.",
        },
      ],
      ctaTitle: "Ready to move forward?",
      ctaText: "Tell us about your situation. We will respond with a clear proposal, priorities and next steps.",
      ctaButton: "Get help",
    },
    zh: {
      eyebrow: "帮助",
      title: "支持值得存在的项目。",
      description:
        "Genesis Connect 希望为创业者、小企业、协会与预算有限的组织提供清晰、务实且有人情味的数字支持。",
      whyTitle: "为什么 Genesis Connect 会支持部分项目",
      whyText:
        "有些想法很有潜力，但资源有限。Help 计划的目标是让技术更可及、更有用、更可持续，帮助小组织建立真正有效的数字基础。",
      engagementTitle: "我们的承诺",
      engagementText:
        "我们会根据项目真实情况提供相称的支持：诊断、优先级判断、务实方案与专业执行标准。",
      eligibilityTitle: "谁可以申请",
      eligibility: [
        "处于启动阶段的新创业者",
        "需要数字化结构梳理的小企业",
        "协会与本地公益型组织",
        "预算有限但项目明确、认真推进的团队",
      ],
      supportTitle: "我们希望支持的项目",
      supportProjects: [
        "建立专业网站与基础线上形象",
        "清晰可信的展示网站",
        "现有数字形象的改版",
        "高端网站体验的构思与陪同",
      ],
      applyTitle: "如何申请",
      applySteps: ["按下方信息准备一封结构化邮件。", "说明你的主要需求与限制（预算/时间/背景）。", "使用下方按钮发送申请。"],
      criteriaTitle: "筛选标准",
      conditions: [
        "需求必须真实、具体、可解释。",
        "项目应具备明确价值或长期结构化意义。",
        "预算不必很高，但必须真实透明。",
        "时间、限制与期望应尽量明确。",
      ],
      formTitle: "需要提供的信息",
      formLead:
        "为了更有效地评估你的申请，我们需要足够的背景信息来理解项目与需求。",
      formItems: [
        "姓名",
        "公司/组织",
        "行业",
        "项目介绍",
        "项目故事",
        "需求",
        "目标",
        "可用预算",
        "期望时间",
        "补充信息",
      ],
      faqTitle: "常见问题",
      faq: [
        {
          question: "这个支持计划只适合高预算项目吗？",
          answer:
            "不是。这一页正是为预算有限但需求真实、项目明确的结构准备的。最重要的是清晰度、认真程度与可行性。",
        },
        {
          question: "可以申请哪些类型的支持？",
          answer:
            "包括网站建设、数字改版、定制平台以及高端数字形象的方向梳理。",
        },
        {
          question: "应该如何提交申请？",
          answer:
            "最简单的方式是发送一封结构化邮件，写清所需信息，这样我们可以更快理解并给出清晰回复。",
        },
      ],
      ctaTitle: "准备好推进了吗？",
      ctaText: "告诉我们你的情况。我们会给出清晰方案、优先级判断与下一步动作。",
      ctaButton: "获取帮助",
    },
  } as const;

  const page = content[safeLocale];
  const mailSubject =
    safeLocale === "fr"
      ? "Demande de soutien - Programme Help"
      : safeLocale === "en"
        ? "Genesis Connect support request"
        : "Genesis Connect 支持申请";
  const mailBody =
    safeLocale === "fr"
      ? `Nom :\nPrénom :\nEntreprise :\nSecteur :\nPrésentation :\nObjectifs :\nBesoins :\nBudget :\nDélais :\nInformations complémentaires :`
      : safeLocale === "en"
        ? `Last name :\nFirst name :\nCompany :\nIndustry :\nOverview :\nObjectives :\nNeeds :\nBudget :\nTimeline :\nAdditional information :`
        : `姓名：\n公司：\n行业：\n项目介绍：\n需求：\n目标：\n预算：\n时间安排：\n补充信息：`;
  const mailtoHref = `mailto:${helpEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`;

  return (
    <div className="relative z-10 min-h-screen overflow-x-clip bg-[#2A1C15] pb-16 pt-28 text-[#FAF9F6] sm:pb-20 md:pt-32">
      <div className="page-shell relative z-10">
        <div className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/45">{page.eyebrow}</p>
          <h1 className="mt-6 break-words font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">{page.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#FAF9F6]/70 md:text-lg">
            {page.description}
          </p>
        </div>

        <div className="mx-auto w-full max-w-6xl">
          <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2">
            <section className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.whyTitle}</p>
              <p className="mt-5 text-base leading-8 text-[#FAF9F6]/75">{page.whyText}</p>
              <ul className="mt-6 space-y-3 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {page.supportProjects.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </section>
            <section className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.engagementTitle}</p>
              <p className="mt-5 text-base leading-8 text-[#FAF9F6]/75">{page.engagementText}</p>
            </section>
          </div>

          <div className="mt-10 grid gap-5 sm:mt-14 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
            <section className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.eligibilityTitle}</p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {page.eligibility.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </section>
            <section className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.applyTitle}</p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {page.applySteps.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
              <div className="mt-8">
                <a
                  href={mailtoHref}
                  className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/18 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/78 transition-colors hover:border-[#FAF9F6]/30 hover:text-[#FAF9F6] sm:px-6 sm:tracking-[0.24em]"
                >
                  {safeLocale === "fr" ? "Envoyer un email" : safeLocale === "en" ? "Send an email" : "发送邮件"}
                </a>
              </div>
            </section>
            <section className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8">
              <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.criteriaTitle}</p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {page.conditions.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </section>
          </div>

          <section className="mt-10 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:mt-14 sm:rounded-[32px] sm:p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.formTitle}</p>
            <p className="mt-4 max-w-3xl text-base leading-8 text-[#FAF9F6]/70 md:text-lg">
              {page.formLead}
            </p>
            <div className="mt-8 grid gap-3 md:grid-cols-2">
              {page.formItems.map((item) => (
                <div
                  key={item}
                  className="min-w-0 break-words rounded-2xl border border-[#FAF9F6]/8 bg-[#2A1C15]/50 px-4 py-4 text-sm text-[#FAF9F6]/76 sm:px-5"
                >
                  {item}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-10 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:mt-14 sm:rounded-[32px] sm:p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.faqTitle}</p>
            <div className="mt-8 space-y-6">
              {page.faq.map((item) => (
                <div key={item.question} className="border-b border-[#FAF9F6]/10 pb-6 last:border-b-0">
                  <h2 className="break-words font-serif text-xl text-[#FAF9F6] sm:text-2xl">{item.question}</h2>
                  <p className="mt-3 max-w-4xl text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <div className="mt-10 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:mt-14 sm:rounded-[32px] sm:p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/55">{page.ctaTitle}</p>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[#FAF9F6]/70 md:text-lg">
              {page.ctaText}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <TransitionLink
                href="/contact"
                className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/20 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
              >
                {page.ctaButton}
              </TransitionLink>
              <a
                href={mailtoHref}
                className="inline-flex min-h-11 max-w-full items-center break-all rounded-full border border-[#FAF9F6]/12 px-4 py-3 text-xs normal-case tracking-normal text-[#FAF9F6]/70 transition-colors hover:border-[#FAF9F6]/25 hover:text-[#FAF9F6] sm:px-7 sm:uppercase sm:tracking-[0.18em]"
              >
                {helpEmail}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

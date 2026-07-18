import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { siteUrl } from "@/lib/seo";

type SupportedLocale = "fr" | "en" | "zh";

const content = {
  fr: {
    title: "Journal | Genesis Connect",
    description:
      "Notes et articles à venir sur les sites premium, le design digital et les expériences 3D.",
    eyebrow: "Journal",
    heading: "Un espace éditorial pour le craft, pas le bruit.",
    intro:
      "Le journal Genesis Connect accueillera bientôt des notes sur les sites haut de gamme, l’UX, la performance web et les expériences immersives.",
    categoriesLabel: "Thèmes",
    categories: ["Sites premium", "Design", "UX", "3D", "Performance"],
    recommendedLabel: "À venir",
    recommended: [
      "Ce qui fait un site premium",
      "Clarté, typographie et conversion",
      "Quand la 3D sert vraiment une marque",
      "Performance web sans compromis design",
    ],
    cards: [
      "Sites internet : image, clarté et conversion",
      "Expériences 3D : immersion utile, pas gadget",
      "Design digital : moins de bruit, plus d’intention",
    ],
  },
  en: {
    title: "Journal | Genesis Connect",
    description:
      "Upcoming notes on premium websites, digital design and 3D experiences.",
    eyebrow: "Journal",
    heading: "An editorial space for craft, not noise.",
    intro:
      "The Genesis Connect journal will soon host notes on high-end websites, UX, web performance and immersive experiences.",
    categoriesLabel: "Themes",
    categories: ["Premium websites", "Design", "UX", "3D", "Performance"],
    recommendedLabel: "Coming soon",
    recommended: [
      "What makes a website feel premium",
      "Clarity, typography and conversion",
      "When 3D truly serves a brand",
      "Web performance without design compromise",
    ],
    cards: [
      "Websites: image, clarity and conversion",
      "3D experiences: useful immersion, not gimmicks",
      "Digital design: less noise, more intention",
    ],
  },
  zh: {
    title: "Journal | Genesis Connect",
    description: "即将发布关于高端网站、数字设计与 3D 体验的笔记。",
    eyebrow: "日志",
    heading: "为工艺而写，不为噪音。",
    intro:
      "Genesis Connect 日志将陆续发布关于高端网站、体验设计、网页性能与沉浸式体验的内容。",
    categoriesLabel: "主题",
    categories: ["高端网站", "设计", "体验", "3D", "性能"],
    recommendedLabel: "即将推出",
    recommended: [
      "什么让网站显得高端",
      "清晰、字体与转化",
      "3D 何时真正服务品牌",
      "不牺牲设计的网页性能",
    ],
    cards: [
      "网站：形象、清晰与转化",
      "3D 体验：有用的沉浸，而非噱头",
      "数字设计：少噪音，多意图",
    ],
  },
} as const;

function getContent(locale: string) {
  return content[(locale as SupportedLocale) ?? "fr"] ?? content.fr;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const page = getContent(locale);

  return {
    metadataBase: new URL(siteUrl),
    title: page.title,
    description: page.description,
    robots: {
      index: false,
      follow: false,
    },
    keywords: [
      "sites premium",
      "experiences 3D",
      "design digital",
      "Genesis Connect",
    ],
  };
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const page = getContent(locale);

  return (
    <section className="min-h-screen bg-[#2A1C15] px-5 pb-20 pt-28 text-[#FAF9F6] sm:px-6 md:px-12 md:pb-24 md:pt-36">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 md:gap-16">
        <Reveal className="max-w-4xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#FAF9F6]/42">
            {page.eyebrow}
          </p>
          <h1 className="mt-5 max-w-4xl font-serif text-[2.4rem] leading-[0.98] tracking-[-0.03em] sm:text-5xl md:text-6xl lg:text-7xl">
            {page.heading}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#FAF9F6]/70 md:text-lg">
            {page.intro}
          </p>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {page.cards.map((card, index) => (
            <Reveal
              key={card}
              delay={index * 80}
              className="rounded-[24px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                Genesis Journal
              </p>
              <h2 className="mt-5 font-serif text-xl leading-tight text-[#FAF9F6] md:text-2xl">
                {card}
              </h2>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <Reveal className="rounded-[24px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
              {page.categoriesLabel}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {page.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[#FAF9F6]/12 px-3 py-1.5 text-[11px] uppercase tracking-[0.14em] text-[#FAF9F6]/70"
                >
                  {category}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal
            delay={100}
            className="rounded-[24px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-6 md:p-8"
          >
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
              {page.recommendedLabel}
            </p>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#FAF9F6]/70 md:text-base">
              {page.recommended.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#D4AF37]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

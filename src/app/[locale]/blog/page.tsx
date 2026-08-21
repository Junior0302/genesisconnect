import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { siteUrl } from "@/lib/seo";

type SupportedLocale = "fr" | "en" | "zh";

const content = {
  fr: {
    title: "Blog sites web premium et expériences 3D | Genesis Connect",
    description:
      "Notes du studio sur la création de sites internet haut de gamme, le développement web sur mesure et les expériences 3D immersives.",
    eyebrow: "Blog",
    heading: "Un espace editorial pour le fond, pas juste pour la forme.",
    intro:
      "Le blog Genesis Connect rassemble des contenus sur la création de sites web premium, les plateformes digitales et les univers 3D — clarté, design et performance.",
    categoriesLabel: "Catégories",
    categories: [
      "Sites internet",
      "Design premium",
      "Développement web",
      "Expériences 3D",
      "Performance",
      "Marque",
    ],
    recommendedLabel: "Articles recommandés",
    recommended: [
      "Pourquoi une marque a besoin d'un site internet premium ?",
      "Site vitrine sur mesure : image, clarté et conversion",
      "Comment intégrer une expérience 3D sans ralentir le site ?",
      "Refonte digitale : ce qui change vraiment une présence web",
      "Structure, contenu et visibilité d'un site haut de gamme",
      "Du brief à la mise en ligne : le rythme d'un projet studio",
    ],
    cards: [
      "Création de site internet premium : image, UX et conversion",
      "Développement web sur mesure pour les marques exigeantes",
      "Expériences 3D immersives intégrées au web",
    ],
  },
  en: {
    title: "Premium websites and 3D experiences blog | Genesis Connect",
    description:
      "Studio notes on high-end website creation, custom web development and immersive 3D experiences.",
    eyebrow: "Blog",
    heading: "An editorial space built for depth, not noise.",
    intro:
      "The Genesis Connect blog covers premium website creation, digital platforms and 3D worlds — clarity, design and performance.",
    categoriesLabel: "Categories",
    categories: ["Websites", "Premium design", "Web development", "3D experiences", "Performance", "Brand"],
    recommendedLabel: "Recommended articles",
    recommended: [
      "Why a brand needs a premium website",
      "Custom showcase sites: image, clarity and conversion",
      "How to add 3D without slowing the site",
      "Digital redesign: what actually changes a web presence",
      "Structure, content and visibility for a high-end site",
      "From brief to launch: a studio project rhythm",
    ],
    cards: [
      "Premium website creation: image, UX and conversion",
      "Custom web development for demanding brands",
      "Immersive 3D experiences on the web",
    ],
  },
  zh: {
    title: "高端网站与 3D 体验博客 | Genesis Connect",
    description:
      "关于高端网站建设、定制 Web 开发与沉浸式 3D 体验的工作室笔记。",
    eyebrow: "博客",
    heading: "这是一个注重深度而非噪音的内容空间。",
    intro:
      "Genesis Connect 博客关注高端网站、数字平台与 3D 世界——清晰度、设计与性能。",
    categoriesLabel: "分类",
    categories: ["网站建设", "高端设计", "Web 开发", "3D 体验", "性能", "品牌"],
    recommendedLabel: "推荐文章",
    recommended: [
      "品牌为什么需要高端网站？",
      "定制展示站：形象、清晰度与转化",
      "如何加入 3D 而不拖慢网站？",
      "数字改版真正改变什么",
      "高端网站的结构、内容与可见度",
      "从简报到上线：工作室项目节奏",
    ],
    cards: [
      "高端网站建设：形象、体验与转化",
      "面向高要求品牌的定制 Web 开发",
      "融入网页的沉浸式 3D 体验",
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
    keywords: [
      "blog création site internet",
      "site web premium",
      "expérience 3D",
      "développement web",
      "studio digital Paris",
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
    <section className="min-h-screen bg-[#2A1C15] px-6 pb-24 pt-32 text-[#FAF9F6] md:px-12 md:pt-40">
      <div className="mx-auto flex max-w-7xl flex-col gap-16">
        <Reveal className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.32em] text-[#FAF9F6]/42">
            {page.eyebrow}
          </p>
          <h1 className="mt-6 max-w-5xl font-serif text-5xl leading-[0.95] tracking-tight md:text-7xl">
            {page.heading}
          </h1>
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-[#FAF9F6]/72 md:text-lg">
            {page.intro}
          </p>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {page.cards.map((card, index) => (
            <Reveal
              key={card}
              delay={index * 80}
              className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/80 p-8 shadow-[0_20px_70px_rgba(0,0,0,0.16)]"
            >
              <p className="text-sm uppercase tracking-[0.24em] text-[#D4AF37]">
                Genesis Journal
              </p>
              <h2 className="mt-6 font-serif text-2xl leading-tight text-[#FAF9F6]">
                {card}
              </h2>
            </Reveal>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/80 p-8 shadow-[0_20px_70px_rgba(0,0,0,0.16)]">
            <p className="text-sm uppercase tracking-[0.24em] text-[#D4AF37]">{page.categoriesLabel}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              {page.categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[#FAF9F6]/12 bg-[#2A1C15]/40 px-4 py-2 text-xs uppercase tracking-[0.24em] text-[#FAF9F6]/70"
                >
                  {category}
                </span>
              ))}
            </div>
          </Reveal>
          <Reveal
            delay={100}
            className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/80 p-8 shadow-[0_20px_70px_rgba(0,0,0,0.16)]"
          >
            <p className="text-sm uppercase tracking-[0.24em] text-[#D4AF37]">{page.recommendedLabel}</p>
            <ul className="mt-6 space-y-3 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
              {page.recommended.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { cityPages, getCityCopy } from "@/lib/cityPages";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { businessPhone, businessPhoneHref } from "@/lib/seo";
import { whatsappUrl } from "@/lib/socialLinks";

const hubCopy = {
  fr: {
    title: "Villes d’intervention | Genesis Connect Studio",
    description:
      "Pages locales Genesis Connect Studio : Aubervilliers, Paris, 93, Vincennes, Boulogne, Nanterre, Créteil, Strasbourg, Colmar, Mulhouse et Lille.",
    eyebrow: "Zones",
    heading: "Villes où nous intervenons",
    lead: "Chaque page décrit une zone réelle, depuis le bureau d’Aubervilliers publié sur Google. D’autres bureaux sont prévus, notamment à Strasbourg et à Lille. Aucune adresse de rue n’est inventée pour ces villes.",
  },
  en: {
    title: "Service cities | Genesis Connect Studio",
    description:
      "Local Genesis Connect Studio pages: Aubervilliers, Paris, Seine-Saint-Denis, Vincennes, Boulogne, Nanterre, Créteil, Strasbourg, Colmar, Mulhouse and Lille.",
    eyebrow: "Areas",
    heading: "Cities we serve",
    lead: "Each page describes a real service area from the Aubervilliers office published on Google. More offices are planned, including Strasbourg and Lille. No street address is invented for those cities.",
  },
  zh: {
    title: "服务城市 | Genesis Connect Studio",
    description:
      "Genesis Connect Studio本地页面：欧贝维利耶、巴黎、93省、万塞讷、布洛涅、楠泰尔、克雷泰伊、斯特拉斯堡、科尔马、米卢斯与里尔。",
    eyebrow: "区域",
    heading: "我们服务的城市",
    lead: "每个页面说明从 Google 公布的欧贝维利耶办公室出发的真实服务范围。更多办公室即将设立，包括斯特拉斯堡与里尔。这些城市不会虚构街道地址。",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = locale === "en" || locale === "zh" ? hubCopy[locale] : hubCopy.fr;
  return buildPageMetadata(locale, "/villes", copy.title, copy.description);
}

export default async function CitiesHubPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const copy = locale === "en" || locale === "zh" ? hubCopy[locale] : hubCopy.fr;

  return (
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <div className="page-shell py-12 sm:py-16 md:py-20">
        <Reveal className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A] sm:tracking-[0.24em]">
            {copy.eyebrow}
          </p>
          <h1 className="mt-6 break-words font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl md:text-7xl">
            {copy.heading}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/72 md:text-lg">
            {copy.lead}
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={businessPhoneHref}
              className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/20 px-5 text-xs uppercase tracking-[0.18em]"
            >
              {businessPhone}
            </a>
            <a
              href={whatsappUrl}
              className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/20 px-5 text-xs uppercase tracking-[0.18em]"
            >
              WhatsApp
            </a>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 md:grid-cols-2 xl:grid-cols-3">
          {cityPages.map((city, index) => {
            const cityCopy = getCityCopy(city, locale);
            return (
              <Reveal
                key={city.slug}
                delay={index * 40}
                className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:p-7"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A]">
                  {city.department}
                </p>
                <h2 className="mt-4 break-words font-serif text-2xl sm:text-3xl">
                  {city.name}
                </h2>
                <p className="mt-4 text-sm leading-7 text-[#FAF9F6]/72">
                  {cityCopy.description}
                </p>
                <Link
                  href={`/villes/${city.slug}`}
                  className="mt-6 inline-flex min-h-11 items-center text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/80 transition-colors hover:text-[#FAF9F6]"
                >
                  {locale === "en" ? "Open page" : locale === "zh" ? "查看页面" : "Voir la page"}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

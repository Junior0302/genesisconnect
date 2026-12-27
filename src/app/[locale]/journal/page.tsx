import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { getCityPage } from "@/lib/cityPages";
import { getJournalCopy, journalPosts } from "@/lib/journalPosts";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { businessPhone, businessPhoneHref } from "@/lib/seo";
import { whatsappUrl } from "@/lib/socialLinks";

const hubCopy = {
  fr: {
    title: "Journal | Sites, SEO local et informatique",
    description:
      "Notes Genesis Connect Studio sur la création de site, la refonte, le SEO local et la maintenance informatique.",
    heading: "Journal",
    lead: "Notes sur la création de site, la refonte, le SEO local et l’informatique, reliées aux pages villes.",
  },
  en: {
    title: "Journal | Websites, local SEO and IT",
    description:
      "Genesis Connect Studio notes on website creation, redesigns, local SEO and IT maintenance.",
    heading: "Journal",
    lead: "Notes on website creation, redesigns, local SEO and IT, linked to the city pages.",
  },
  zh: {
    title: "日志 | 网站、本地SEO与IT",
    description: "Genesis Connect Studio关于建站、改版、本地SEO与IT维护的文章。",
    heading: "日志",
    lead: "关于建站、改版、本地SEO与IT的文章，并连接到城市页。",
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const copy = locale === "en" || locale === "zh" ? hubCopy[locale] : hubCopy.fr;
  return buildPageMetadata(locale, "/journal", copy.title, copy.description);
}

export default async function JournalHubPage({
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
          <h1 className="break-words font-serif text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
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
            <Link
              href="/villes"
              className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/20 px-5 text-xs uppercase tracking-[0.18em]"
            >
              {locale === "en" ? "Cities" : locale === "zh" ? "城市" : "Villes"}
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {journalPosts.map((post, index) => {
            const postCopy = getJournalCopy(post, locale);
            return (
              <Reveal
                key={post.slug}
                delay={index * 40}
                className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:p-7"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A]">{post.date}</p>
                <h2 className="mt-4 break-words font-serif text-2xl sm:text-3xl">{postCopy.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[#FAF9F6]/72">{postCopy.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {post.citySlugs.map((citySlug) => {
                    const city = getCityPage(citySlug);
                    if (!city) return null;
                    return (
                      <Link
                        key={city.slug}
                        href={`/villes/${city.slug}`}
                        className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-3 text-xs"
                      >
                        {city.name}
                      </Link>
                    );
                  })}
                </div>
                <Link
                  href={`/journal/${post.slug}`}
                  className="mt-6 inline-flex min-h-11 items-center text-xs uppercase tracking-[0.18em]"
                >
                  {locale === "en" ? "Read" : locale === "zh" ? "阅读" : "Lire"}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}

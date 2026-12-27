import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { getCityPage } from "@/lib/cityPages";
import { getJournalCopy, getJournalPost, journalSlugs } from "@/lib/journalPosts";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { absoluteUrl, businessPhone, businessPhoneHref, siteName, siteUrl } from "@/lib/seo";
import { whatsappUrl } from "@/lib/socialLinks";

export function generateStaticParams() {
  return journalSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();
  const copy = getJournalCopy(post, locale);
  return buildPageMetadata(locale, `/journal/${slug}`, copy.title, copy.description);
}

export default async function JournalPostPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getJournalPost(slug);
  if (!post) notFound();
  const copy = getJournalCopy(post, locale);
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${absoluteUrl(`/${locale}/journal/${post.slug}`)}#article`,
    url: absoluteUrl(`/${locale}/journal/${post.slug}`),
    headline: copy.title,
    description: copy.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: locale === "en" ? "en-US" : locale === "zh" ? "zh-CN" : "fr-FR",
    image: absoluteUrl("/opengraph-image"),
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${absoluteUrl(`/${locale}/journal/${post.slug}`)}#webpage`,
    },
    author: { "@id": `${siteUrl.replace(/\/+$/, "")}#organization` },
    publisher: {
      "@id": `${siteUrl.replace(/\/+$/, "")}#organization`,
      name: siteName,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/images/favicon/10.png"),
      },
    },
  };

  return (
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article className="page-shell py-12 sm:py-16 md:py-20">
        <nav aria-label={locale === "en" ? "Breadcrumb" : locale === "zh" ? "面包屑" : "Fil d’Ariane"} className="mb-6 text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/55">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#FAF9F6]">
                {locale === "en" ? "Home" : locale === "zh" ? "首页" : "Accueil"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/journal" className="hover:text-[#FAF9F6]">
                Journal
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="max-w-full truncate text-[#FAF9F6]/80">{copy.title}</li>
          </ol>
        </nav>
        <Reveal className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A]">{post.date}</p>
          <h1 className="mt-6 break-words font-serif text-4xl leading-[1.05] sm:text-5xl md:text-6xl">
            {copy.title}
          </h1>
          <p className="mt-6 text-base leading-8 text-[#FAF9F6]/72 md:text-lg">{copy.description}</p>
        </Reveal>
        <div className="mt-10 max-w-3xl space-y-6">
          {copy.body.map((paragraph) => (
            <p key={paragraph} className="text-base leading-8 text-[#FAF9F6]/78 md:text-lg">
              {paragraph}
            </p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          {post.citySlugs.map((citySlug) => {
            const city = getCityPage(citySlug);
            if (!city) return null;
            return (
              <Link
                key={city.slug}
                href={`/villes/${city.slug}`}
                className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-4 text-sm"
              >
                {city.name}
              </Link>
            );
          })}
          <Link
            href="/journal"
            className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-4 text-sm"
          >
            {locale === "en" ? "Journal" : locale === "zh" ? "日志" : "Journal"}
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-4 text-sm"
          >
            {locale === "en" ? "Contact" : locale === "zh" ? "联系" : "Contact"}
          </Link>
          <a
            href={businessPhoneHref}
            className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-4 text-sm"
          >
            {businessPhone}
          </a>
          <a
            href={whatsappUrl}
            className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-4 text-sm"
          >
            WhatsApp
          </a>
        </div>
      </article>
    </div>
  );
}

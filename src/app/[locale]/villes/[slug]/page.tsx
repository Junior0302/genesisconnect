import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { cityPages, citySlugs, getCityCopy, getCityPage } from "@/lib/cityPages";
import { getCityLocalFaq } from "@/lib/cityLocalFaqs";
import { journalPosts, getJournalCopy } from "@/lib/journalPosts";
import { buildPageMetadata } from "@/lib/pageMetadata";
import {
  businessEmail,
  businessNap,
  businessPhone,
  businessPhoneHref,
  siteUrl,
  studioAddress,
} from "@/lib/seo";
import { socialLinks, socialSameAsUrls, whatsappUrl } from "@/lib/socialLinks";

export function generateStaticParams() {
  return citySlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const city = getCityPage(slug);
  if (!city) notFound();
  const copy = getCityCopy(city, locale);
  return buildPageMetadata(locale, `/villes/${slug}`, copy.title, copy.description);
}

export default async function CityDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const city = getCityPage(slug);
  if (!city) notFound();
  const copy = getCityCopy(city, locale);
  const relatedPosts = journalPosts.filter((post) => post.citySlugs.includes(city.slug));
  const instagramUrl = socialLinks.find((link) => link.label === "Instagram")?.href;
  const pageUrl = `${siteUrl.replace(/\/+$/, "")}/${locale}/villes/${city.slug}`;
  const cityJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${pageUrl}#service`,
    name: copy.title.split(" | ")[0],
    url: pageUrl,
    provider: {
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": `${siteUrl.replace(/\/+$/, "")}#local-business`,
      name: businessNap.name,
      telephone: businessPhone,
      email: businessEmail,
      address: {
        "@type": "PostalAddress",
        addressLocality: studioAddress.addressLocality,
        postalCode: studioAddress.postalCode,
        addressRegion: studioAddress.addressRegion,
        addressCountry: studioAddress.addressCountry,
      },
      openingHoursSpecification: businessNap.openingHours.map((slot) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: slot.days,
        opens: slot.opens,
        closes: slot.closes,
      })),
      sameAs: socialSameAsUrls,
    },
    areaServed: {
      "@type": "City",
      name: city.name,
    },
  };
  const studioLocation = `${studioAddress.postalCode} ${studioAddress.addressLocality}`;
  const hoursLabel =
    locale === "en"
      ? "Monday – Friday: 09:00–17:00"
      : locale === "zh"
        ? "周一至周五：09:00–17:00"
        : "Lundi – vendredi : 09:00–17:00";
  const labels =
    locale === "en"
      ? {
          nearby: "Nearby cities",
          searches: "Searches this page answers",
          contact: "Contact",
          journal: "Related notes",
          call: "Call",
          write: "WhatsApp",
          faq: "Questions",
          services: "What we do here",
          servicesText:
            "Website creation or redesign, local SEO, and IT follow-up. The studio stays in Aubervilliers.",
          servicesCta: "See services",
        }
      : locale === "zh"
        ? {
            nearby: "周边城市",
            searches: "本页对应的搜索",
            contact: "联系",
            journal: "相关文章",
            call: "电话",
            write: "WhatsApp",
            faq: "常见问题",
            services: "我们在这里做什么",
            servicesText: "网站建设或改版、本地SEO与IT跟进。工作室仍在欧贝维利耶。",
            servicesCta: "查看服务",
          }
        : {
            nearby: "Villes proches",
            searches: "Recherches auxquelles cette page répond",
            contact: "Contact",
            journal: "Notes liées",
            call: "Appeler",
            write: "WhatsApp",
            faq: "Questions fréquentes",
            services: "Ce que nous faisons ici",
            servicesText:
              "Création ou refonte de site, SEO local et suivi informatique. Le studio reste à Aubervilliers.",
            servicesCta: "Voir les services",
          };
  const localFaq = getCityLocalFaq(city.slug, locale);
  const officeAnswer =
    city.slug === "aubervilliers"
      ? locale === "en"
        ? `Yes. The studio is at ${studioLocation}. This is the only published address.`
        : locale === "zh"
          ? `是。工作室位于${studioLocation}。这是唯一对外公布的地址。`
          : `Oui. Le studio est au ${studioLocation}. C’est la seule adresse publiée.`
      : city.slug === "strasbourg" || city.slug === "lille"
        ? locale === "en"
          ? `A ${city.name} office is planned, with no street address published until it opens. Until then, the studio stays at ${studioLocation}. We serve ${city.name} from Aubervilliers, without inventing a local street address.`
          : locale === "zh"
            ? `${city.name}办公室即将设立，开业前不公布街道地址。在此之前，工作室位于${studioLocation}。我们从欧贝维利耶服务${city.name}，不虚构当地街道地址。`
            : `Un bureau à ${city.name} est prévu, sans adresse publiée tant qu’il n’est pas ouvert. En attendant, le studio est au ${studioLocation}. Nous intervenons à ${city.name} depuis Aubervilliers, sans inventer une adresse locale.`
        : locale === "en"
          ? `The studio is at ${studioLocation}. We serve ${city.name} from Aubervilliers, without inventing a local street address.`
          : locale === "zh"
            ? `工作室位于${studioLocation}。我们从欧贝维利耶服务${city.name}，不虚构当地街道地址。`
            : `Le studio est au ${studioLocation}. Nous intervenons à ${city.name} depuis Aubervilliers, sans inventer une adresse locale.`;
  const faqs = [
    {
      q:
        locale === "en"
          ? `Do you have an office in ${city.name}?`
          : locale === "zh"
            ? `你们在${city.name}有办公室吗？`
            : `Avez-vous un bureau à ${city.name} ?`,
      a: officeAnswer,
    },
    localFaq ?? {
      q:
        locale === "en"
          ? `Can you create a website for a business in ${city.name}?`
          : locale === "zh"
            ? `可以为${city.name}的企业建站吗？`
            : `Pouvez-vous créer un site internet pour une entreprise à ${city.name} ?`,
      a:
        locale === "en"
          ? "Yes. We create or redesign showcase sites, then keep contact, hours and the Google listing aligned."
          : locale === "zh"
            ? "可以。我们创建或改版展示网站，并保持联系方式、营业时间与Google商家一致。"
            : "Oui. Nous créons ou reprenons un site vitrine, puis nous alignons le contact, les horaires et la fiche Google.",
    },
    {
      q: locale === "en" ? "How can I reach you?" : locale === "zh" ? "如何联系你们？" : "Comment vous joindre ?",
      a:
        locale === "en"
          ? `Call ${businessPhone}, write on WhatsApp, email ${businessEmail}, or use the contact form. Hours: ${hoursLabel}.`
          : locale === "zh"
            ? `电话 ${businessPhone}，WhatsApp，邮箱 ${businessEmail}，或使用联系表单。营业时间：${hoursLabel}。`
            : `Par téléphone au ${businessPhone}, WhatsApp, e-mail ${businessEmail} ou formulaire. Horaires : ${hoursLabel}.`,
    },
  ];
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(cityJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="page-shell py-12 sm:py-16 md:py-20">
        <nav aria-label={locale === "en" ? "Breadcrumb" : locale === "zh" ? "面包屑" : "Fil d’Ariane"} className="mb-6 text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/55">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#FAF9F6]">
                {locale === "en" ? "Home" : locale === "zh" ? "首页" : "Accueil"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/villes" className="hover:text-[#FAF9F6]">
                {locale === "en" ? "Cities" : locale === "zh" ? "城市" : "Villes"}
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="text-[#FAF9F6]/80">{city.name}</li>
          </ol>
        </nav>
        <Reveal className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-5 sm:rounded-[40px] sm:p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A]">
            {city.department}
          </p>
          <h1 className="mt-6 max-w-5xl break-words font-serif text-4xl leading-[1.05] sm:text-5xl md:text-7xl">
            {copy.title.split(" | ")[0]}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/74 sm:text-lg">
            {copy.intro}
          </p>
          <p className="mt-6 max-w-4xl text-base leading-8 text-[#FAF9F6]/68 md:text-lg">
            {copy.localFocus}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          <Reveal className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:p-8">
            <h2 className="font-serif text-2xl">{labels.services}</h2>
            <p className="mt-6 text-sm leading-7 text-[#FAF9F6]/74 md:text-base">{labels.servicesText}</p>
            <Link
              href="/services"
              className="mt-6 inline-flex min-h-11 items-center text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/80"
            >
              {labels.servicesCta}
            </Link>
          </Reveal>
          <Reveal delay={80} className="rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:p-8">
            <h2 className="font-serif text-2xl">{labels.contact}</h2>
            <p className="mt-4 text-sm leading-7 text-[#FAF9F6]/74">{studioLocation}</p>
            <a href={businessPhoneHref} className="mt-3 flex min-h-11 items-center font-serif text-xl">
              {businessPhone}
            </a>
            <a href={`mailto:${businessEmail}`} className="flex min-h-11 items-center break-all">
              {businessEmail}
            </a>
            <p className="mt-4 text-sm leading-6 text-[#FAF9F6]/65">{hoursLabel}</p>
            {instagramUrl ? (
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center text-sm text-[#FAF9F6]/74"
              >
                Instagram @genesisconnect_studio
              </a>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={businessPhoneHref}
                className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/20 px-5 text-xs uppercase tracking-[0.18em]"
              >
                {labels.call}
              </a>
              <a
                href={whatsappUrl}
                className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/20 px-5 text-xs uppercase tracking-[0.18em]"
              >
                {labels.write}
              </a>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/20 px-5 text-xs uppercase tracking-[0.18em]"
              >
                {locale === "en" ? "Contact" : locale === "zh" ? "联系" : "Contact"}
              </Link>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-8 rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:p-8">
          <h2 className="font-serif text-2xl">{labels.faq}</h2>
          <div className="mt-6 space-y-5">
            {faqs.map((item) => (
              <div key={item.q}>
                <h3 className="font-serif text-xl">{item.q}</h3>
                <p className="mt-2 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">{item.a}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="mt-8 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:p-8">
          <h2 className="font-serif text-2xl">{labels.nearby}</h2>
          <div className="mt-6 flex flex-wrap gap-3">
            {city.nearby.map((nearbySlug) => {
              const nearby = cityPages.find((item) => item.slug === nearbySlug);
              if (!nearby) return null;
              return (
                <Link
                  key={nearby.slug}
                  href={`/villes/${nearby.slug}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-4 text-sm"
                >
                  {nearby.name}
                </Link>
              );
            })}
            <Link
              href="/villes"
              className="inline-flex min-h-11 items-center rounded-full border border-[#FAF9F6]/15 px-4 text-sm"
            >
              {locale === "en" ? "All cities" : locale === "zh" ? "全部城市" : "Toutes les villes"}
            </Link>
          </div>
        </Reveal>

        {relatedPosts.length > 0 ? (
          <Reveal className="mt-8 rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:p-8">
            <h2 className="font-serif text-2xl">{labels.journal}</h2>
            <ul className="mt-6 space-y-4">
              {relatedPosts.map((post) => {
                const postCopy = getJournalCopy(post, locale);
                return (
                  <li key={post.slug}>
                    <Link href={`/journal/${post.slug}`} className="inline-flex min-h-11 items-center font-serif text-xl hover:text-[#D7B07A]">
                      {postCopy.title}
                    </Link>
                    <p className="mt-2 text-sm leading-7 text-[#FAF9F6]/68">{postCopy.description}</p>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}

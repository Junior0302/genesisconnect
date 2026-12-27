import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { siteName } from "@/lib/seo";
import {
  getServicesSiteContent,
  getServicesSiteService,
  serviceSlugs,
} from "@/lib/servicesSiteContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const service = getServicesSiteService(locale, slug);
  const path = `/services/domaines/${slug}`;

  if (!service) {
    notFound();
  }

  return buildPageMetadata(locale, path, `${service.title} | ${siteName}`, service.summary);
}

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export default async function ServicesDomainDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const site = getServicesSiteContent(locale);
  const service = getServicesSiteService(locale, slug);

  if (!service) {
    notFound();
  }

  return (
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <div className="page-shell py-12 sm:py-16 md:py-20">
        <Reveal className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-5 sm:rounded-[40px] sm:p-8 md:p-12">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A] sm:tracking-[0.24em]">
            Genesis Connect
          </p>
          <h1 className="mt-6 max-w-5xl break-words font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl sm:leading-[0.98] sm:tracking-[-0.04em] md:text-7xl min-[1800px]:text-[5.25rem]">
            {service.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/74 sm:text-lg">
            {service.summary}
          </p>
          <p className="mt-6 max-w-4xl text-base leading-8 text-[#FAF9F6]/68 md:text-lg">
            {service.problem}
          </p>
        </Reveal>

        <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Reveal className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[32px] sm:p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
              {site.common.deliverables}
            </p>
            <ul className="mt-6 space-y-4 break-words text-sm leading-7 text-[#FAF9F6]/74 md:text-base">
              {service.deliverables.map((item) => (
                <li key={item}>- {item}</li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[32px] sm:p-8">
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
              {site.common.audience}
            </p>
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {service.audience.map((item) => (
                <li
                  key={item}
                  className="min-w-0 break-words rounded-2xl border border-[#FAF9F6]/8 bg-[#2A1C15]/50 px-4 py-4 text-sm text-[#FAF9F6]/76 sm:px-5 md:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <section className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[32px] sm:p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
              {site.common.process}
            </p>
            <div className="mt-8 space-y-8">
              {service.process.map((step, index) => (
                <div key={step.title} className="border-b border-[#FAF9F6]/10 pb-6 last:border-b-0">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A] sm:tracking-[0.22em]">
                    0{index + 1}
                  </p>
                  <h2 className="mt-3 break-words font-serif text-2xl sm:text-3xl">{step.title}</h2>
                  <p className="mt-3 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
              {site.common.faq}
            </p>
            <div className="mt-8 space-y-6">
              {service.faq.map((item) => (
                <div key={item.question} className="border-b border-[#FAF9F6]/10 pb-6 last:border-b-0">
                  <h2 className="break-words font-serif text-xl leading-tight sm:text-2xl">{item.question}</h2>
                  <p className="mt-3 text-sm leading-7 text-[#FAF9F6]/70 md:text-base">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <Reveal className="mt-8 rounded-[28px] border border-[#FAF9F6]/10 bg-gradient-to-br from-[#241710] to-[#1a100c] p-5 sm:mt-10 sm:rounded-[36px] sm:p-8 md:p-12">
          <h2 className="max-w-4xl break-words font-serif text-3xl leading-[1.08] sm:text-4xl sm:leading-[1.02] md:text-5xl">
            {site.home.finalTitle}
          </h2>
          <p className="mt-5 max-w-3xl text-base leading-8 text-[#FAF9F6]/72 md:text-lg">
            {site.home.finalText}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Link
              href="/contact"
              className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/20 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/88 transition-colors hover:border-[#FAF9F6]/38 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
            >
              {site.common.contactCta}
            </Link>
            <Link
              href="/services/domaines"
              className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/65 transition-colors hover:border-[#FAF9F6]/28 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
            >
              {site.nav.domaines}
            </Link>
            <Link
              href="/villes"
              className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/65 transition-colors hover:border-[#FAF9F6]/28 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
            >
              {locale === "en" ? "Cities" : locale === "zh" ? "城市" : "Villes"}
            </Link>
            <Link
              href="/journal"
              className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/65 transition-colors hover:border-[#FAF9F6]/28 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
            >
              Journal
            </Link>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

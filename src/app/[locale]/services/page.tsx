import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { pageSeo, type SeoLocale } from "@/lib/seo";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (["fr", "en", "zh"].includes(locale) ? locale : "fr") as SeoLocale;
  const seo = pageSeo["/services"][safeLocale];
  return buildPageMetadata(safeLocale, "/services", seo.title, seo.description);
}

export default async function ServicesHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);

  return (
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <div className="page-shell">
        <section className="grid gap-8 pt-6 pb-10 sm:gap-10 sm:pt-8 sm:pb-12 lg:grid-cols-[1.25fr_0.75fr] lg:pt-8 lg:pb-16">
          <Reveal className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710]/70 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.18)] sm:rounded-[40px] sm:p-8 md:p-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A] sm:tracking-[0.24em]">
              {site.home.eyebrow}
            </p>
            <h1 className="mt-6 max-w-4xl break-words font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl sm:leading-[0.96] sm:tracking-[-0.04em] md:text-7xl min-[1800px]:text-[5.25rem]">
              {site.home.title}
            </h1>
            <p className="mt-6 font-serif text-xl text-[#FAF9F6]/92 sm:text-2xl">
              {site.home.subtitle}
            </p>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/72 sm:text-lg md:text-[1.15rem]">
              {site.home.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/20 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/88 transition-colors hover:border-[#FAF9F6]/38 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
              >
                {site.home.primaryCta}
              </Link>
              <Link
                href="/services/domaines"
                className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/65 transition-colors hover:border-[#FAF9F6]/28 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
              >
                {site.home.secondaryCta}
              </Link>
            </div>
          </Reveal>

          <Reveal delay={80} className="grid min-w-0 gap-4">
            {site.home.needs.map((need, index) => (
              <div
                key={need.title}
                className="rounded-[24px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[30px] sm:p-6"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A] sm:tracking-[0.22em]">
                  0{index + 1}
                </p>
                <h2 className="mt-4 break-words font-serif text-2xl">{need.title}</h2>
                <p className="mt-4 text-sm leading-7 text-[#FAF9F6]/70 md:text-base">
                  {need.text}
                </p>
              </div>
            ))}
          </Reveal>
        </section>

        <section className="py-10 sm:py-12 md:py-20">
          <Reveal className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
              {site.home.servicesTitle}
            </p>
            <h2 className="mt-6 break-words font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">
              {site.home.servicesLead}
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-5 sm:mt-10 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
            {site.services.map((service, index) => (
              <Reveal
                key={service.slug}
                delay={index * 60}
                className="min-w-0 rounded-[24px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[30px] sm:p-7"
              >
                <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A] sm:tracking-[0.22em]">
                  Genesis Connect
                </p>
                <h3 className="mt-5 break-words font-serif text-2xl leading-[1.08] tracking-[-0.03em] sm:text-3xl sm:leading-[1.02]">
                  {service.title}
                </h3>
                <p className="mt-5 max-w-prose text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                  {service.summary}
                </p>
                <Link
                  href={`/services/domaines/${service.slug}`}
                  className="mt-8 inline-flex items-center text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/82 transition-colors hover:text-[#FAF9F6] sm:tracking-[0.22em]"
                >
                  {site.common.discover}
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="grid gap-5 py-10 sm:gap-6 sm:py-12 md:grid-cols-2 md:py-20">
          <Reveal className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[32px] sm:p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
              {site.home.methodTitle}
            </p>
            <div className="mt-8 space-y-8">
              {site.home.method.map((step, index) => (
                <div key={step.title} className="border-b border-[#FAF9F6]/10 pb-6 last:border-b-0">
                  <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A] sm:tracking-[0.22em]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 break-words font-serif text-2xl sm:text-3xl">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#FAF9F6]/70 md:text-base">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
              {site.home.faqTitle}
            </p>
            <div className="mt-8 space-y-6">
              {site.home.faq.map((item) => (
                <div key={item.question} className="border-b border-[#FAF9F6]/10 pb-6 last:border-b-0">
                  <h3 className="break-words font-serif text-xl leading-tight sm:text-2xl">{item.question}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#FAF9F6]/70 md:text-base">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        <section className="py-10 sm:py-12 md:py-20">
          <Reveal className="rounded-[28px] border border-[#FAF9F6]/10 bg-gradient-to-br from-[#241710] to-[#1a100c] p-5 sm:rounded-[38px] sm:p-8 md:p-12">
            <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A] sm:tracking-[0.24em]">
              Genesis Connect
            </p>
            <h2 className="mt-6 max-w-4xl break-words font-serif text-3xl leading-[1.08] sm:text-4xl sm:leading-[1.02] md:text-6xl">
              {site.home.finalTitle}
            </h2>
            <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/72 md:text-lg">
              {site.home.finalText}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
              <Link
                href="/contact"
                className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/20 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/88 transition-colors hover:border-[#FAF9F6]/38 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
              >
                {site.home.primaryCta}
              </Link>
              <Link
                href="/services/a-propos"
                className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/10 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/65 transition-colors hover:border-[#FAF9F6]/28 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
              >
                {site.nav.about}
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
        </section>
      </div>
    </div>
  );
}

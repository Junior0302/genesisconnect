import Reveal from "@/components/ui/Reveal";
import ServicesSubnav from "@/components/services/ServicesSubnav";
import { Link } from "@/i18n/routing";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export default async function ServicesHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);

  return (
    <div className="w-full min-h-screen overflow-hidden bg-[#2A1C15] text-[#FAF9F6]">
      <section className="px-6 pb-8 pt-28 md:px-12 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/45">
            {site.home.eyebrow}
          </p>
          <h1 className="mt-6 max-w-5xl font-serif text-4xl leading-[0.95] tracking-tight mix-blend-difference md:text-6xl lg:text-7xl">
            {site.home.title}
          </h1>
          <p className="mt-6 max-w-2xl font-serif text-xl leading-tight text-[#FAF9F6] md:text-2xl">
            {site.home.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-lg">
            {site.home.description}
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services/contact"
              className="inline-flex items-center rounded-full border border-[#FAF9F6]/30 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
            >
              {site.home.primaryCta}
            </Link>
            <Link
              href="/services/domaines"
              className="inline-flex items-center rounded-full border border-[#FAF9F6]/15 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6]/75 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6]"
            >
              {site.home.secondaryCta}
            </Link>
          </div>
          <ServicesSubnav locale={locale} />
        </div>
      </section>

      <section className="w-full px-6 pb-20 md:px-12 md:pb-28">
        <div className="mx-auto max-w-7xl border-t border-[#FAF9F6]/10 pt-16 md:pt-24">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/40">
              {site.home.needsTitle}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {site.home.needs.map((need, index) => (
              <Reveal
                key={need.title}
                delay={index * 70}
                className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  0{index + 1}
                </p>
                <h2 className="mt-5 font-serif text-2xl md:text-3xl">{need.title}</h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                  {need.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-[#251812] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/40">
              {site.home.servicesTitle}
            </p>
            <h2 className="mt-6 font-serif text-3xl leading-tight md:text-5xl">
              {site.home.servicesLead}
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {site.services.map((service, index) => (
              <Reveal
                key={service.slug}
                delay={index * 80}
                className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8 md:p-10"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  0{index + 1}
                </p>
                <h3 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
                  {service.title}
                </h3>
                <p className="mt-5 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                  {service.summary}
                </p>
                <Link
                  href={`/services/domaines/${service.slug}`}
                  className="mt-8 inline-flex items-center text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/80 transition-colors hover:text-[#D4AF37]"
                >
                  {site.common.discover}
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <Reveal className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/40">
              {site.home.methodTitle}
            </p>
            <div className="mt-8 space-y-8">
              {site.home.method.map((step, index) => (
                <div key={step.title} className="border-b border-[#FAF9F6]/10 pb-6 last:border-b-0">
                  <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                    0{index + 1}
                  </p>
                  <h3 className="mt-3 font-serif text-2xl md:text-3xl">{step.title}</h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                    {step.text}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={80} className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8 md:p-10">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/40">
              {site.home.faqTitle}
            </p>
            <div className="mt-8 space-y-6">
              {site.home.faq.map((item) => (
                <div key={item.question} className="border-b border-[#FAF9F6]/10 pb-6 last:border-b-0">
                  <h3 className="font-serif text-xl leading-tight md:text-2xl">{item.question}</h3>
                  <p className="mt-3 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="w-full px-6 pb-28 md:px-12">
        <div className="mx-auto max-w-7xl border-t border-[#FAF9F6]/10 pt-16 md:pt-24">
          <Reveal className="max-w-4xl">
            <h2 className="font-serif text-3xl leading-tight md:text-5xl">
              {site.home.finalTitle}
            </h2>
            <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-lg">
              {site.home.finalText}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/services/contact"
                className="inline-flex items-center rounded-full border border-[#FAF9F6]/30 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
              >
                {site.home.primaryCta}
              </Link>
              <Link
                href="/services/a-propos"
                className="inline-flex items-center rounded-full border border-[#FAF9F6]/15 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6]/75 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6]"
              >
                {site.nav.about}
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

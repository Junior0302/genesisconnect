import Reveal from "@/components/ui/Reveal";
import ServicesSubnav from "@/components/services/ServicesSubnav";
import { Link } from "@/i18n/routing";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export default async function ServicesDomainsPage({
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
            {site.domains.eyebrow}
          </p>
          <h1 className="mt-6 max-w-5xl font-serif text-4xl leading-[0.95] tracking-tight mix-blend-difference md:text-6xl lg:text-7xl">
            {site.domains.title}
          </h1>
          <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-lg">
            {site.domains.description}
          </p>
          <ServicesSubnav locale={locale} />
        </div>
      </section>

      <section className="w-full px-6 pb-28 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 border-t border-[#FAF9F6]/10 pt-16 md:grid-cols-2 md:pt-24">
          {site.services.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={index * 80}
              className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8 md:p-10"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                0{index + 1}
              </p>
              <h2 className="mt-5 font-serif text-3xl leading-tight md:text-4xl">
                {service.title}
              </h2>
              <p className="mt-5 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                {service.summary}
              </p>
              <Link
                href={`/services/domaines/${service.slug}`}
                className="mt-8 inline-flex items-center rounded-full border border-[#FAF9F6]/20 px-6 py-3 text-xs uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
              >
                {site.domains.cta}
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

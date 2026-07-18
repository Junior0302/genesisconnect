import Reveal from "@/components/ui/Reveal";
import ServicesSubnav from "@/components/services/ServicesSubnav";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export default async function ServicesFaqPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);
  const faqItems = [
    ...site.home.faq,
    ...site.services.flatMap((service) => service.faq),
  ];

  return (
    <div className="w-full min-h-screen overflow-hidden bg-[#2A1C15] text-[#FAF9F6]">
      <section className="px-6 pb-8 pt-28 md:px-12 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/45">
            {site.faqPage.eyebrow}
          </p>
          <h1 className="mt-6 max-w-5xl font-serif text-4xl leading-[0.95] tracking-tight mix-blend-difference md:text-6xl lg:text-7xl">
            {site.faqPage.title}
          </h1>
          <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-lg">
            {site.faqPage.description}
          </p>
          <ServicesSubnav locale={locale} />
        </div>
      </section>

      <section className="w-full px-6 pb-28 md:px-12">
        <div className="mx-auto flex max-w-4xl flex-col gap-10 border-t border-[#FAF9F6]/10 pt-16 md:pt-24">
          {faqItems.map((item, index) => (
            <Reveal key={`${item.question}-${index}`} delay={index * 40}>
              <h2 className="border-b border-[#FAF9F6]/10 pb-3 text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/40 inline-block">
                0{index + 1}
              </h2>
              <p className="mt-5 font-serif text-2xl leading-tight md:text-3xl">
                {item.question}
              </p>
              <p className="mt-4 max-w-3xl text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                {item.answer}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

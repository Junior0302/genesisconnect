import Reveal from "@/components/ui/Reveal";
import ServicesSubnav from "@/components/services/ServicesSubnav";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export default async function ServicesAboutPage({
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
            {site.about.eyebrow}
          </p>
          <h1 className="mt-6 max-w-5xl font-serif text-4xl leading-[0.95] tracking-tight mix-blend-difference md:text-6xl lg:text-7xl">
            {site.about.title}
          </h1>
          <p className="mt-6 max-w-2xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-lg">
            {site.about.description}
          </p>
          <ServicesSubnav locale={locale} />
        </div>
      </section>

      <section className="w-full bg-[#251812] px-6 py-20 md:px-12 md:py-28">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/40">
              {site.about.valuesTitle}
            </p>
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {site.about.values.map((value, index) => (
              <Reveal
                key={value.title}
                delay={index * 80}
                className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8"
              >
                <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  0{index + 1}
                </p>
                <h2 className="mt-5 font-serif text-2xl md:text-3xl">{value.title}</h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                  {value.text}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full px-6 pb-28 md:px-12">
        <div className="mx-auto max-w-7xl border-t border-[#FAF9F6]/10 pt-16 md:pt-24">
          <Reveal className="max-w-4xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#FAF9F6]/40">
              {site.about.approachTitle}
            </p>
            <div className="mt-10 space-y-6">
              {site.about.approach.map((item) => (
                <p
                  key={item}
                  className="border-b border-[#FAF9F6]/10 pb-6 font-serif text-xl leading-relaxed text-[#FAF9F6]/85 last:border-b-0 md:text-2xl"
                >
                  {item}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

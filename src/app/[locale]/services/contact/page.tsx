import Reveal from "@/components/ui/Reveal";
import ServicesSubnav from "@/components/services/ServicesSubnav";
import { Link } from "@/i18n/routing";
import { businessEmail } from "@/lib/seo";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export default async function ServicesContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);
  const mailtoHref = `mailto:${businessEmail}?subject=${encodeURIComponent(
    site.contact.mailSubject
  )}&body=${encodeURIComponent(site.contact.mailBody)}`;

  return (
    <div className="w-full min-h-screen overflow-hidden bg-[#2A1C15] text-[#FAF9F6]">
      <section className="px-6 pb-8 pt-28 md:px-12 md:pt-36">
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-24">
            <div className="lg:col-span-7">
              <p className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/45">
                {site.contact.eyebrow}
              </p>
              <h1 className="mt-6 font-serif text-4xl leading-[0.95] tracking-tight mix-blend-difference md:text-6xl lg:text-7xl">
                {site.contact.title}
              </h1>
              <p className="mt-6 max-w-xl text-sm font-light leading-relaxed text-[#FAF9F6]/65 md:text-lg">
                {site.contact.description}
              </p>
            </div>

            <div className="lg:col-span-5 lg:mt-16">
              <Reveal className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/60 p-7 backdrop-blur-xl md:p-8">
                <p className="mb-4 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                  {site.contact.mailSubject}
                </p>
                <a
                  href={mailtoHref}
                  className="break-words font-serif text-xl text-[#FAF9F6] transition-colors hover:text-[#D4AF37] md:text-2xl"
                >
                  {businessEmail}
                </a>
                <div className="mt-8 flex flex-col gap-4">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center justify-center rounded-full border border-[#FAF9F6]/30 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6] transition-all duration-500 hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
                  >
                    {site.contact.emailCta}
                  </a>
                  <Link
                    href="/"
                    className="inline-flex items-center justify-center rounded-full border border-[#FAF9F6]/15 px-7 py-3 text-sm uppercase tracking-[0.22em] text-[#FAF9F6]/75 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6]"
                  >
                    {site.contact.backToMain}
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
          <ServicesSubnav locale={locale} />
        </div>
      </section>

      <section className="w-full px-6 pb-28 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 border-t border-[#FAF9F6]/10 pt-16 md:grid-cols-3 md:pt-24">
          {site.contact.cards.map((card, index) => (
            <Reveal
              key={card.title}
              delay={index * 70}
              className="rounded-[32px] border border-[#FAF9F6]/10 bg-[#241710]/55 p-8"
            >
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#D4AF37]">
                0{index + 1}
              </p>
              <h2 className="mt-5 font-serif text-2xl md:text-3xl">{card.title}</h2>
              <p className="mt-4 text-sm font-light leading-relaxed text-[#FAF9F6]/68 md:text-base">
                {card.text}
              </p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

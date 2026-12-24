import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { siteName } from "@/lib/seo";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);
  return buildPageMetadata(
    locale,
    "/services/a-propos",
    `${site.about.title} | ${siteName}`,
    site.about.description
  );
}

export default async function ServicesAboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);

  return (
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <div className="page-shell py-12 sm:py-16 md:py-20">
        <Reveal className="max-w-5xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A] sm:tracking-[0.24em]">
            {site.about.eyebrow}
          </p>
          <h1 className="mt-6 break-words font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl sm:leading-[0.98] sm:tracking-[-0.04em] md:text-7xl min-[1800px]:text-[5.25rem]">
            {site.about.title}
          </h1>
          <p className="mt-6 max-w-4xl text-base leading-8 text-[#FAF9F6]/72 md:text-lg">
            {site.about.description}
          </p>
        </Reveal>

        <section className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {site.about.values.map((value, index) => (
            <Reveal
              key={value.title}
              delay={index * 80}
              className="min-w-0 rounded-[24px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[30px] sm:p-8"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A] sm:tracking-[0.22em]">
                0{index + 1}
              </p>
              <h2 className="mt-5 break-words font-serif text-2xl sm:text-3xl">{value.title}</h2>
              <p className="mt-5 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {value.text}
              </p>
            </Reveal>
          ))}
        </section>

        <Reveal className="mt-10 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:mt-12 sm:rounded-[34px] sm:p-8 md:p-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#FAF9F6]/45 sm:tracking-[0.24em]">
            {site.about.approachTitle}
          </p>
          <div className="mt-8 space-y-5">
            {site.about.approach.map((item) => (
              <p
                key={item}
                className="border-b border-[#FAF9F6]/10 pb-5 text-base leading-8 text-[#FAF9F6]/74 last:border-b-0"
              >
                {item}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </div>
  );
}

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
    "/services/faq",
    `${site.faqPage.title} | ${siteName}`,
    site.faqPage.description
  );
}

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
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <div className="page-shell py-12 sm:py-16 md:py-20">
        <Reveal className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A] sm:tracking-[0.24em]">
            {site.faqPage.eyebrow}
          </p>
          <h1 className="mt-6 break-words font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl sm:leading-[0.98] sm:tracking-[-0.04em] md:text-7xl min-[1800px]:text-[5.25rem]">
            {site.faqPage.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/72 md:text-lg">
            {site.faqPage.description}
          </p>
        </Reveal>

        <div className="mx-auto mt-10 max-w-3xl space-y-5 sm:mt-12 sm:space-y-6 xl:max-w-4xl">
          {faqItems.map((item, index) => (
            <Reveal
              key={`${item.question}-${index}`}
              delay={index * 30}
              className="min-w-0 rounded-[24px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[28px] sm:p-8"
            >
              <h2 className="break-words font-serif text-2xl leading-tight sm:text-3xl">{item.question}</h2>
              <p className="mt-4 text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {item.answer}
              </p>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

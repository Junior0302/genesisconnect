import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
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
    "/services/domaines",
    `${site.domains.title} | ${siteName}`,
    site.domains.description
  );
}

export default async function ServicesDomainsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);

  return (
    <div className="max-w-full overflow-x-clip bg-[#2A1C15] pb-16 text-[#FAF9F6] sm:pb-20">
      <div className="page-shell py-12 sm:py-16 md:py-20">
        <Reveal className="max-w-4xl">
          <p className="text-xs uppercase tracking-[0.2em] text-[#D7B07A] sm:tracking-[0.24em]">
            {site.domains.eyebrow}
          </p>
          <h1 className="mt-6 break-words font-serif text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl sm:leading-[0.98] sm:tracking-[-0.04em] md:text-7xl min-[1800px]:text-[5.25rem]">
            {site.domains.title}
          </h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/72 md:text-lg">
            {site.domains.description}
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 sm:mt-12 sm:gap-6 md:grid-cols-2 xl:grid-cols-3">
          {site.services.map((service, index) => (
            <Reveal
              key={service.slug}
              delay={index * 60}
              className="min-w-0 rounded-[24px] border border-[#FAF9F6]/10 bg-[#20140f] p-5 sm:rounded-[30px] sm:p-8"
            >
              <p className="text-xs uppercase tracking-[0.18em] text-[#D7B07A] sm:tracking-[0.22em]">
                0{index + 1}
              </p>
              <h2 className="mt-5 break-words font-serif text-2xl leading-[1.08] tracking-[-0.03em] sm:text-3xl sm:leading-[1.04]">
                {service.title}
              </h2>
              <p className="mt-5 max-w-prose text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {service.summary}
              </p>
              <Link
                href={`/services/domaines/${service.slug}`}
                className="mt-8 inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/14 px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#FAF9F6]/82 transition-colors hover:border-[#FAF9F6]/28 hover:text-[#FAF9F6] sm:tracking-[0.22em]"
              >
                {site.domains.cta}
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </div>
  );
}

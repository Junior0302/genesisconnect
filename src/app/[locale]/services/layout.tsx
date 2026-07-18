import type { Metadata } from "next";
import { getServicesLocale, getServicesSiteContent } from "@/lib/servicesSiteContent";
import { absoluteUrl, type SeoLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const site = getServicesSiteContent(locale);
  const safeLocale = getServicesLocale(locale) as SeoLocale;

  return {
    title: "Services | Genesis Connect",
    description: site.home.description,
    alternates: {
      canonical: absoluteUrl(`/${safeLocale}/services`),
      languages: {
        "fr-FR": absoluteUrl("/fr/services"),
        "en-US": absoluteUrl("/en/services"),
        "zh-CN": absoluteUrl("/zh/services"),
      },
    },
    openGraph: {
      title: "Services | Genesis Connect",
      description: site.home.description,
      url: absoluteUrl(`/${safeLocale}/services`),
    },
  };
}

export default function ServicesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

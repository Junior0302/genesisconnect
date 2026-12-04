import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { pageSeo, type SeoLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (
    ["fr", "en", "zh"].includes(locale) ? locale : "fr"
  ) as SeoLocale;
  const seo = pageSeo["/privacy"]?.[safeLocale] ?? {
    title: "Confidentialité | Genesis Connect",
    description: "Politique de confidentialité Genesis Connect.",
  };
  return buildPageMetadata(
    safeLocale,
    "/privacy",
    seo.title,
    seo.description
  );
}

export default function PrivacyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

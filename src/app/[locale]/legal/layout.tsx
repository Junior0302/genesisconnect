import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { pageSeo, type SeoLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (["fr", "en", "zh"].includes(locale) ? locale : "fr") as SeoLocale;
  const seo = pageSeo["/legal"][safeLocale];
  return buildPageMetadata(safeLocale, "/legal", seo.title, seo.description);
}

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return children;
}

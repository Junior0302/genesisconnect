import type { Metadata } from "next";
import { buildPageMetadata, pageSeo, type SeoLocale } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const safeLocale = (["fr", "en", "zh"].includes(locale) ? locale : "fr") as SeoLocale;
  return buildPageMetadata(safeLocale, "/legal", pageSeo["/legal"][safeLocale]);
}

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return children;
}

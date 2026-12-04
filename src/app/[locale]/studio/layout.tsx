import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { siteName } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "StudioPage" });
  return buildPageMetadata(
    locale,
    "/studio",
    `${t("Hero.title")} | ${siteName}`,
    t("Hero.description")
  );
}

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return children;
}

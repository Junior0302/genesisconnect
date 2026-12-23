import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "../globals.css";
import AnalyticsConsent from "@/components/ui/AnalyticsConsent";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ScrollControls from "@/components/ui/ScrollControls";
import ScrollProgress from "@/components/ui/ScrollProgress";
import StructuredData from "@/components/seo/StructuredData";
import { defaultSEO, pageSeo, type SeoLocale } from "@/lib/seo";
import { TransitionProvider } from "@/context/TransitionContext";
import { SoundProvider } from "@/context/SoundContext";
import SceneWrapper from "@/components/three/SceneWrapper";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';

type AppLocale = (typeof routing.locales)[number];

/* const Scene = dynamic(() => import("@/components/three/Scene"), {
  ssr: false,
}); */

const surgena = localFont({
  src: [
    {
      path: "../../fonts/Surgena-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../fonts/Surgena-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../fonts/Surgena-Medium.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-surgena",
});

// Pas de next/font/google ici : le fetch Google bloquait la compile (timeout en boucle).
// Fallbacks système définis dans globals.css (--font-geist-*, --font-noto-sc).

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const safeLocale = (["fr", "en", "zh"].includes(locale) ? locale : "fr") as SeoLocale;
  const localizedHomeSeo = pageSeo["/"][safeLocale];
  const baseSeo: Metadata = { ...defaultSEO };
  delete baseSeo.alternates;

  const origin = (process.env.NEXT_PUBLIC_APP_URL ?? "https://www.genesisconnectstudio.com").replace(
    /\/+$/,
    ""
  );

  return {
    ...baseSeo,
    title: localizedHomeSeo.title,
    description: localizedHomeSeo.description,
    keywords: defaultSEO.keywords,
    alternates: {
      canonical: `${origin}/${safeLocale}`,
      languages: {
        "fr-FR": `${origin}/fr`,
        "en-US": `${origin}/en`,
        "zh-CN": `${origin}/zh`,
        "x-default": `${origin}/fr`,
      },
    },
    openGraph: {
      ...defaultSEO.openGraph,
      title: localizedHomeSeo.title,
      description: localizedHomeSeo.description,
      locale: safeLocale === "en" ? "en_US" : safeLocale === "zh" ? "zh_CN" : "fr_FR",
      url: `${origin}/${safeLocale}`,
    },
    twitter: {
      ...defaultSEO.twitter,
      title: localizedHomeSeo.title,
      description: localizedHomeSeo.description,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#2A1C15",
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
}) {
  const {locale} = await params;

  if (!routing.locales.includes(locale as AppLocale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html lang={locale}>
      <body
        className={`${surgena.variable} antialiased bg-background text-foreground flex min-h-screen flex-col`}
      >
        <AnalyticsConsent locale={locale} />
        <NextIntlClientProvider messages={messages}>
          <SoundProvider>
            <TransitionProvider>
              <StructuredData />
              <SceneWrapper />
              <SmoothScroll />
              <ScrollProgress />
              <ScrollControls />
              <CustomCursor />
              <Navbar />
              <main className="max-w-full flex-grow">{children}</main>
              <Footer />
            </TransitionProvider>
          </SoundProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

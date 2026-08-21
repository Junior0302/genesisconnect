import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Geist_Mono, Geist } from "next/font/google";
import "../globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ClientVisuals from "@/components/layout/ClientVisuals";
import SmoothScroll from "@/components/ui/SmoothScroll";
import ScrollControls from "@/components/ui/ScrollControls";
import StructuredData from "@/components/seo/StructuredData";
import GoogleTags from "@/components/seo/GoogleTags";
import { buildPageMetadata, defaultSEO, pageSeo, type SeoLocale } from "@/lib/seo";
import { TransitionProvider } from "@/context/TransitionContext";
import { SoundProvider } from "@/context/SoundContext";
import {NextIntlClientProvider} from 'next-intl';
import {getMessages, getTranslations} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';

type AppLocale = (typeof routing.locales)[number];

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

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  themeColor: "#2A1C15",
};

export async function generateMetadata({
  params
}: {
  params: Promise<{locale: string}>;
}): Promise<Metadata> {
  const {locale} = await params;
  const safeLocale = (["fr", "en", "zh"].includes(locale) ? locale : "fr") as SeoLocale;
  const localizedHomeSeo = pageSeo["/"][safeLocale];
  const t = await getTranslations({locale, namespace: "Metadata"});
  const pageMetadata = buildPageMetadata(safeLocale, "/", localizedHomeSeo);

  return {
    ...defaultSEO,
    ...pageMetadata,
    title: {
      default: localizedHomeSeo.title,
      template: "%s | Genesis Connect",
    },
    description: t("description"),
    keywords: defaultSEO.keywords,
  };
}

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
        className={`${surgena.variable} ${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground flex min-h-screen flex-col`}
      >
        <GoogleTags />
        <NextIntlClientProvider messages={messages}>
          <SoundProvider>
            <TransitionProvider>
              <StructuredData />
              <ClientVisuals />
              <SmoothScroll />
              <ScrollControls />
              <Navbar />
              <main className="content-offset flex-grow">{children}</main>
              <Footer />
            </TransitionProvider>
          </SoundProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}

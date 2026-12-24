import type { Metadata } from "next";
import Reveal from "@/components/ui/Reveal";
import { Link } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/pageMetadata";
import { businessEmail, siteName } from "@/lib/seo";

type Locale = "fr" | "en" | "zh";

type CookieSection = {
  title: string;
  text: string;
  href?: string;
  linkLabel?: string;
};

const cookiesSeo: Record<Locale, { title: string; description: string }> = {
  fr: {
    title: "Politique cookies",
    description:
      "Cette page distingue les cookies nécessaires et la mesure d’audience, le bandeau de consentement, et la façon de refuser ou de modifier votre choix.",
  },
  en: {
    title: "Cookie policy",
    description:
      "This page distinguishes necessary cookies from analytics, explains the consent banner, and how to refuse or change your choice.",
  },
  zh: {
    title: "Cookie 政策",
    description: "本页区分必要 cookies 与访问统计，说明同意横幅，以及如何拒绝或更改您的选择。",
  },
};

function resolveLocale(locale: string): Locale {
  return (["fr", "en", "zh"].includes(locale) ? locale : "fr") as Locale;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const page = cookiesSeo[resolveLocale(locale)];
  return buildPageMetadata(locale, "/cookies", `${page.title} | ${siteName}`, page.description);
}

export default async function CookiesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const safeLocale: Locale = ["fr", "en", "zh"].includes(locale as Locale) ? (locale as Locale) : "fr";

  const page: {
    eyebrow: string;
    title: string;
    intro: string;
    sections: CookieSection[];
    contact: string;
  } = {
    fr: {
      eyebrow: "Cookies",
      title: "Politique cookies",
      intro:
        "Cette page distingue les cookies et stockages nécessaires au fonctionnement du site, et la mesure d’audience, qui n’est activée qu’après votre consentement.",
      sections: [
        {
          title: "Cookies nécessaires",
          text: "Ils servent au fonctionnement du site, à la sécurité et à la navigation. Le site mémorise aussi votre choix de consentement dans le stockage local du navigateur, sous la clé analytics-consent.",
        },
        {
          title: "Mesure d’audience",
          text: "Google Analytics (identifiant G-01QV0Z58V8) sert à comprendre l’utilisation du site. Il n’est chargé qu’après votre acceptation. Si vous refusez, cette mesure n’est pas activée.",
        },
        {
          title: "Bandeau de consentement",
          text: "Lors de votre première visite, un bandeau vous propose d’accepter ou de refuser la mesure d’audience. Tant que vous n’avez pas choisi, Google Analytics n’est pas chargé. Refuser n’empêche pas d’utiliser le site.",
        },
        {
          title: "Refuser ou modifier votre choix",
          text: "Vous pouvez refuser via le bouton Refuser du bandeau. Pour modifier un choix déjà enregistré, effacez les données du site dans votre navigateur, y compris le stockage local, puis rechargez la page : le bandeau s’affichera à nouveau. Vous pouvez aussi bloquer ou supprimer les cookies depuis les réglages du navigateur.",
        },
        {
          title: "Confidentialité",
          text: "Le traitement des données personnelles, y compris celles liées à la mesure d’audience, est décrit dans la politique de confidentialité.",
          href: "/privacy",
          linkLabel: "Consulter la politique de confidentialité",
        },
      ],
      contact: "Contacter Genesis Connect",
    },
    en: {
      eyebrow: "Cookies",
      title: "Cookie policy",
      intro:
        "This page distinguishes cookies and storage needed for the website to work from audience measurement, which is enabled only after your consent.",
      sections: [
        {
          title: "Necessary cookies",
          text: "They support website operation, security and navigation. The site also stores your consent choice in the browser’s local storage, under the key analytics-consent.",
        },
        {
          title: "Analytics",
          text: "Google Analytics (ID G-01QV0Z58V8) is used to understand how the site is used. It is loaded only after you accept. If you refuse, this measurement is not enabled.",
        },
        {
          title: "Consent banner",
          text: "On a first visit, a banner lets you accept or refuse audience measurement. Until you choose, Google Analytics is not loaded. Refusing does not prevent you from using the site.",
        },
        {
          title: "Refuse or change your choice",
          text: "You can refuse with the Refuse button on the banner. To change a saved choice, clear the site data in your browser, including local storage, then reload the page: the banner will appear again. You can also block or delete cookies in your browser settings.",
        },
        {
          title: "Privacy",
          text: "Personal data processing, including data related to audience measurement, is described in the privacy policy.",
          href: "/privacy",
          linkLabel: "Read the privacy policy",
        },
      ],
      contact: "Contact Genesis Connect",
    },
    zh: {
      eyebrow: "Cookies",
      title: "Cookie 政策",
      intro: "本页区分网站运行所需的 cookies 与本地存储，以及仅在您同意后才会启用的访问统计。",
      sections: [
        {
          title: "必要 cookies",
          text: "用于网站运行、安全与导航。网站还会在浏览器本地存储中以 analytics-consent 为键保存您的同意选择。",
        },
        {
          title: "访问统计",
          text: "Google Analytics（标识 G-01QV0Z58V8）用于了解网站使用情况。仅在您接受后加载。若您拒绝，则不会启用此项统计。",
        },
        {
          title: "同意横幅",
          text: "首次访问时，横幅会请您接受或拒绝访问统计。在您作出选择之前，不会加载 Google Analytics。拒绝并不影响您使用本网站。",
        },
        {
          title: "拒绝或更改选择",
          text: "您可以通过横幅上的“拒绝”按钮拒绝。若要更改已保存的选择，请在浏览器中清除本站数据（包括本地存储），然后重新加载页面，横幅会再次出现。您也可以在浏览器设置中阻止或删除 cookies。",
        },
        {
          title: "隐私",
          text: "个人数据处理（包括与访问统计相关的数据）详见隐私政策。",
          href: "/privacy",
          linkLabel: "查看隐私政策",
        },
      ],
      contact: "联系 Genesis Connect",
    },
  }[safeLocale];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#2A1C15] pb-16 pt-28 text-[#FAF9F6] sm:pb-20 md:pt-32">
      <div className="page-shell">
        <Reveal className="max-w-3xl">
          <p className="text-xs uppercase tracking-[0.3em] text-[#FAF9F6]/45">{page.eyebrow}</p>
          <h1 className="mt-6 break-words font-serif text-3xl leading-tight sm:text-4xl md:text-6xl">{page.title}</h1>
          <p className="mt-6 max-w-3xl text-base leading-8 text-[#FAF9F6]/70 md:text-lg">{page.intro}</p>
        </Reveal>

        <div className="mx-auto mt-10 grid w-full max-w-4xl gap-5 sm:mt-14 sm:gap-6 lg:max-w-5xl lg:grid-cols-2">
          {page.sections.map((section, index) => (
            <Reveal
              key={section.title}
              delay={index * 80}
              className={`min-w-0 rounded-[28px] border border-[#FAF9F6]/10 bg-[#241710] p-5 sm:rounded-[32px] sm:p-8${index === page.sections.length - 1 ? " lg:col-span-2" : ""}`}
            >
              <h2 className="break-words font-serif text-2xl">{section.title}</h2>
              <p className="mt-5 break-words text-sm leading-7 text-[#FAF9F6]/72 md:text-base">{section.text}</p>
              {section.href && section.linkLabel ? (
                <Link
                  href={section.href}
                  className="mt-5 inline-flex max-w-full items-center text-sm text-[#FAF9F6]/85 underline decoration-[#FAF9F6]/30 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
                >
                  {section.linkLabel}
                </Link>
              ) : null}
            </Reveal>
          ))}
        </div>

        <Reveal delay={120} className="mt-10 sm:mt-12">
          <a
            href={`mailto:${businessEmail}`}
            className="inline-flex max-w-full items-center rounded-full border border-[#FAF9F6]/20 px-5 py-3 text-xs uppercase tracking-[0.16em] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6]/35 hover:text-[#FAF9F6] sm:px-7 sm:tracking-[0.24em]"
          >
            {page.contact}
          </a>
        </Reveal>
      </div>
    </div>
  );
}

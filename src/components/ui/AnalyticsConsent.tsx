"use client";

import { useEffect, useState } from "react";
import Script from "next/script";

const GA_ID = "G-01QV0Z58V8";
const STORAGE_KEY = "analytics-consent";

const copy = {
  fr: {
    title: "Mesure d'audience",
    message:
      "Ce site utilise Google Analytics pour mesurer son audience. Vous pouvez accepter ou refuser cette mesure.",
    accept: "Accepter",
    refuse: "Refuser",
  },
  en: {
    title: "Audience measurement",
    message:
      "This site uses Google Analytics to measure its audience. You can accept or refuse this measurement.",
    accept: "Accept",
    refuse: "Refuse",
  },
  zh: {
    title: "访问统计",
    message: "本网站使用 Google Analytics 统计访问量。您可以接受或拒绝此项统计。",
    accept: "接受",
    refuse: "拒绝",
  },
} as const;

type ConsentLocale = keyof typeof copy;
type ConsentChoice = "granted" | "denied";

function isConsentLocale(value: string): value is ConsentLocale {
  return value === "fr" || value === "en" || value === "zh";
}

export default function AnalyticsConsent({ locale = "fr" }: { locale?: string }) {
  const [choice, setChoice] = useState<ConsentChoice | null>(null);
  const [ready, setReady] = useState(false);
  const text = copy[isConsentLocale(locale) ? locale : "fr"];

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored === "granted" || stored === "denied") {
        setChoice(stored);
      }
    } catch {
      // Storage unavailable: keep the banner so the visitor can still choose.
    }
    setReady(true);
  }, []);

  const persist = (value: ConsentChoice) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {
      // Choice still applies for this visit if storage is blocked.
    }
    setChoice(value);
  };

  return (
    <>
      {choice === "granted" ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
            strategy="afterInteractive"
          />
          <Script id="google-analytics" strategy="afterInteractive">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { page_path: window.location.pathname });`}
          </Script>
        </>
      ) : null}
      {ready && choice === null ? (
        <div
          role="dialog"
          aria-modal="false"
          aria-labelledby="analytics-consent-title"
          aria-describedby="analytics-consent-desc"
          className="fixed inset-x-0 bottom-0 z-[80] pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
          style={{ backgroundColor: "#2A1C15", color: "#FAF9F6" }}
        >
          <div className="page-shell flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-4">
          <p id="analytics-consent-desc" className="m-0 max-w-3xl pr-14 text-sm leading-relaxed sm:pr-0">
            <strong id="analytics-consent-title" className="font-medium">
              {text.title}
            </strong>{" "}
            {text.message}{" "}
            <a
              href={`/${isConsentLocale(locale) ? locale : "fr"}/privacy`}
              className="underline decoration-[#FAF9F6]/35 underline-offset-4 hover:text-[#FAF9F6]"
            >
              {locale === "en" ? "Privacy" : locale === "zh" ? "隐私" : "Confidentialité"}
            </a>
          </p>
          <div className="flex w-full shrink-0 gap-3 pl-14 sm:w-auto sm:pl-0">
            <button
              type="button"
              onClick={() => persist("denied")}
              className="min-h-11 min-w-[5.5rem] flex-1 cursor-pointer whitespace-nowrap border border-[#FAF9F6] bg-transparent px-4 py-2 text-sm text-[#FAF9F6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6] sm:flex-none"
            >
              {text.refuse}
            </button>
            <button
              type="button"
              onClick={() => persist("granted")}
              className="min-h-11 min-w-[5.5rem] flex-1 cursor-pointer whitespace-nowrap border border-[#FAF9F6] bg-[#FAF9F6] px-4 py-2 text-sm text-[#2A1C15] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF9F6] sm:flex-none"
            >
              {text.accept}
            </button>
          </div>
          </div>
        </div>
      ) : null}
    </>
  );
}

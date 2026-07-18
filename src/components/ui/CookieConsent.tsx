"use client";

import { useEffect, useState } from "react";
import { useLocale } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  getStoredCookieConsent,
  loadGoogleAnalytics,
  storeCookieConsent,
  type CookieConsentValue,
} from "@/lib/analytics";

const copy = {
  fr: {
    title: "Cookies & mesure d'audience",
    text: "Nous utilisons des cookies necessaires au fonctionnement du site. Avec votre accord, nous activons aussi Google Analytics pour ameliorer l'experience.",
    accept: "Accepter",
    reject: "Refuser",
    more: "Politique cookies",
  },
  en: {
    title: "Cookies & analytics",
    text: "We use necessary cookies for the website to work. With your consent, we also enable Google Analytics to improve the experience.",
    accept: "Accept",
    reject: "Reject",
    more: "Cookie policy",
  },
  zh: {
    title: "Cookies 与统计",
    text: "我们使用必要 cookies 保障网站运行。经你同意后，才会启用 Google Analytics 以优化体验。",
    accept: "接受",
    reject: "拒绝",
    more: "Cookie 政策",
  },
} as const;

export default function CookieConsent() {
  const locale = useLocale();
  const labels = copy[(locale as keyof typeof copy) in copy ? (locale as keyof typeof copy) : "fr"];
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const stored = getStoredCookieConsent();
    if (stored === "accepted") {
      loadGoogleAnalytics();
      setVisible(false);
      return;
    }
    if (stored === "rejected") {
      setVisible(false);
      return;
    }
    setVisible(true);
  }, []);

  const decide = (value: CookieConsentValue) => {
    storeCookieConsent(value);
    if (value === "accepted") {
      loadGoogleAnalytics();
    }
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-[12000] p-4 md:p-6 pointer-events-none">
      <div className="pointer-events-auto mx-auto max-w-3xl rounded-[28px] border border-[#FAF9F6]/12 bg-[#2A1C15]/96 px-5 py-5 shadow-[0_20px_60px_rgba(0,0,0,0.45)] backdrop-blur-xl md:px-7 md:py-6">
        <p className="text-[10px] uppercase tracking-[0.28em] text-[#D4AF37]/90">
          {labels.title}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-[#FAF9F6]/78 md:text-base">
          {labels.text}{" "}
          <Link href="/cookies" className="underline decoration-[#FAF9F6]/30 underline-offset-4 hover:text-[#FAF9F6]">
            {labels.more}
          </Link>
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => decide("accepted")}
            className="cursor-pointer rounded-full border border-[#D4AF37]/35 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#D4AF37] transition-colors hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/10"
          >
            {labels.accept}
          </button>
          <button
            type="button"
            onClick={() => decide("rejected")}
            className="cursor-pointer rounded-full border border-[#FAF9F6]/18 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/85 transition-colors hover:border-[#FAF9F6]/35 hover:bg-[#FAF9F6]/6"
          >
            {labels.reject}
          </button>
        </div>
      </div>
    </div>
  );
}

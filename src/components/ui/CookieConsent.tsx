"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import {
  CONSENT_EVENT,
  getStoredConsent,
  setStoredConsent,
  type ConsentChoice,
} from "@/lib/analytics";

export default function CookieConsent() {
  const t = useTranslations("CookieConsent");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(getStoredConsent() === null);

    const onChange = () => setVisible(getStoredConsent() === null);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  if (!visible) return null;

  function choose(choice: ConsentChoice) {
    setStoredConsent(choice);
    setVisible(false);
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-[12000] px-4 pb-4 md:px-8 md:pb-6">
      <div className="mx-auto flex max-w-4xl flex-col gap-5 rounded-[28px] border border-[#FAF9F6]/12 bg-[#241710]/95 p-5 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl md:flex-row md:items-center md:gap-8 md:p-6">
        <p className="text-sm font-light leading-relaxed text-[#FAF9F6]/78 md:flex-1">
          {t("text")}{" "}
          <Link href="/privacy#cookies" className="underline decoration-[#FAF9F6]/25 underline-offset-4 hover:text-[#FAF9F6]">
            {t("privacy")}
          </Link>
        </p>
        <div className="flex shrink-0 flex-wrap gap-3">
          <button
            type="button"
            onClick={() => choose("essential")}
            className="rounded-full border border-[#FAF9F6]/20 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6]/80 transition-colors hover:border-[#FAF9F6]/40 hover:text-[#FAF9F6]"
          >
            {t("essential")}
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="rounded-full border border-[#FAF9F6]/30 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-all hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
          >
            {t("all")}
          </button>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useTranslations } from "next-intl";
import Reveal from "@/components/ui/Reveal";
import TransitionLink from "@/components/ui/TransitionLink";
import {
  alsaceCities,
  businessEmail,
  businessPhone,
  businessPhoneHref,
  ileDeFranceCities,
  studioAddress,
} from "@/lib/seo";
import { cityPages } from "@/lib/cityPages";

function citySlugForName(name: string) {
  return cityPages.find((city) => city.name === name)?.slug;
}

export default function LocalSeoSection() {
  const t = useTranslations("HomePage.LocalSeo");

  const renderCityLinks = (cities: { name: string }[]) => (
    <p className="flex flex-wrap gap-x-2 gap-y-2 text-xs leading-6 text-[#FAF9F6]/55 md:text-sm">
      {cities.map((city, index) => {
        const slug = citySlugForName(city.name);
        return (
          <span key={city.name}>
            {slug ? (
              <TransitionLink
                href={`/villes/${slug}`}
                className="underline decoration-[#FAF9F6]/25 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
              >
                {city.name}
              </TransitionLink>
            ) : (
              city.name
            )}
            {index < cities.length - 1 ? "," : ""}
          </span>
        );
      })}
    </p>
  );

  const faqs = [0, 1, 2, 3].map((i) => ({
    q: t(`faqs.${i}.q`),
    a: t(`faqs.${i}.a`),
  }));

  return (
    <section
      className="relative z-20 bg-[#22160f] py-14 md:py-20"
      aria-labelledby="local-seo-heading"
      data-speakable
    >
      <Reveal className="page-shell">
        <p className="mb-4 text-center text-[10px] uppercase tracking-[0.28em] text-[#FAF9F6]/55 sm:text-[11px]">
          {t("eyebrow")}
        </p>
        <h2
          id="local-seo-heading"
          className="mb-5 text-center font-serif text-[1.65rem] leading-[1.12] tracking-[-0.03em] text-[#FAF9F6] sm:mb-6 sm:text-3xl md:text-5xl"
        >
          {t("title")}
        </h2>
        <p className="mx-auto mb-10 max-w-3xl text-center text-[0.95rem] font-light leading-[1.75] text-[#FAF9F6]/82 sm:text-base md:text-lg">
          {t("text")}
        </p>

        <div className="mb-10 grid gap-6 md:grid-cols-2">
          <div className="border border-[#FAF9F6]/10 bg-[#2A1C15]/60 p-6 md:p-8">
            <h3 className="mb-3 font-serif text-xl text-[#FAF9F6] md:text-2xl">
              {t("idfTitle")}
            </h3>
            <p className="mb-4 text-sm leading-7 text-[#FAF9F6]/75 md:text-base">
              {t("idfText")}
            </p>
            {renderCityLinks(ileDeFranceCities)}
          </div>
          <div className="border border-[#FAF9F6]/10 bg-[#2A1C15]/60 p-6 md:p-8">
            <h3 className="mb-3 font-serif text-xl text-[#FAF9F6] md:text-2xl">
              {t("alsaceTitle")}
            </h3>
            <p className="mb-4 text-sm leading-7 text-[#FAF9F6]/75 md:text-base">
              {t("alsaceText")}
            </p>
            {renderCityLinks(alsaceCities)}
          </div>
        </div>

        <address className="mb-10 not-italic border border-[#FAF9F6]/10 bg-[#2A1C15]/40 px-6 py-5 text-center text-sm text-[#FAF9F6]/80 md:text-base">
          <p className="font-serif text-lg text-[#FAF9F6]">Genesis Connect Studio</p>
          <p className="mt-2">
            <TransitionLink
              href="/villes/aubervilliers"
              className="underline decoration-[#FAF9F6]/25 underline-offset-4 transition-colors hover:text-[#FAF9F6]"
            >
              {studioAddress.streetAddress}, {studioAddress.postalCode}{" "}
              {studioAddress.addressLocality}
            </TransitionLink>
          </p>
          <p className="mt-2 text-[#FAF9F6]/70">{t("hours")}</p>
          <p className="mt-1 flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-2">
            <a
              href={businessPhoneHref}
              className="transition-colors hover:text-[#D4AF37]"
            >
              {businessPhone}
            </a>
            <span className="hidden sm:inline" aria-hidden>
              ·
            </span>
            <a
              href={`mailto:${businessEmail}`}
              className="max-w-full break-words transition-colors hover:text-[#D4AF37]"
            >
              {businessEmail}
            </a>
          </p>
        </address>

        <div className="space-y-5">
          <h3 className="text-center font-serif text-2xl text-[#FAF9F6] md:text-3xl">
            {t("faqTitle")}
          </h3>
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="border-b border-[#FAF9F6]/10 pb-5"
              data-speakable
            >
              <h4 className="mb-2 font-serif text-lg text-[#FAF9F6] md:text-xl">
                {faq.q}
              </h4>
              <p className="text-sm leading-7 text-[#FAF9F6]/72 md:text-base">
                {faq.a}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <TransitionLink
            href="/services"
            className="border border-[#FAF9F6]/25 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
          >
            {t("ctaServices")}
          </TransitionLink>
          <TransitionLink
            href="/contact"
            className="border border-[#FAF9F6]/25 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
          >
            {t("ctaContact")}
          </TransitionLink>
          <TransitionLink
            href="/villes"
            className="border border-[#FAF9F6]/25 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
          >
            {t("ctaCities")}
          </TransitionLink>
          <TransitionLink
            href="/journal"
            className="border border-[#FAF9F6]/25 px-5 py-2.5 text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6] transition-colors hover:bg-[#FAF9F6] hover:text-[#2A1C15]"
          >
            {t("ctaJournal")}
          </TransitionLink>
        </div>
      </Reveal>
    </section>
  );
}

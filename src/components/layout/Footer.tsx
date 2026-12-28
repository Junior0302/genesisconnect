import { useTranslations } from "next-intl";
import Link from "next/link";
import { businessEmail, businessPhone, businessPhoneHref, publicStudioLocation } from "@/lib/seo";
import { socialLinks } from "@/lib/socialLinks";
import TransitionLink from "../ui/TransitionLink";
import SoundToggle from "../ui/SoundToggle";
import Logo from "../ui/Logo";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="relative z-10 w-full max-w-full overflow-x-clip border-t border-[#FAF9F6]/10 bg-[#2A1C15] py-10 pb-[max(2.5rem,calc(env(safe-area-inset-bottom,0px)+1.5rem))] text-[#FAF9F6] md:py-14 md:pb-[max(3.5rem,calc(env(safe-area-inset-bottom,0px)+1.5rem))]">
      <div className="page-shell mb-8 md:mb-12">
        <TransitionLink
          href="/"
          className="inline-flex min-h-11 items-center transition-opacity hover:opacity-70"
          aria-label="Genesis Connect Home"
        >
          <Logo className="text-2xl md:text-4xl" />
        </TransitionLink>
      </div>

      <div className="page-shell grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-10">
        <div className="flex flex-col gap-2 sm:gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/75 sm:text-xs">
            {t("location")}
          </h4>
          <TransitionLink
            href="/villes/aubervilliers"
            className="font-serif text-base leading-snug transition-colors hover:text-[#D4AF37] sm:text-lg md:text-xl"
          >
            {publicStudioLocation}
          </TransitionLink>
          <p className="text-xs font-light text-[#FAF9F6]/65 sm:text-sm">
            {t("hours")}
          </p>
          <p className="text-xs font-light text-[#FAF9F6]/65 sm:text-sm">
            {t("based_in")}
          </p>
          <p className="text-xs font-light text-[#FAF9F6]/65 sm:text-sm">
            {t("offices")}
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/75 sm:text-xs">
            {t("contact")}
          </h4>
          <a
            href={`mailto:${businessEmail}`}
            className="inline-flex min-h-11 max-w-full items-center break-all font-serif text-base transition-colors hover:text-[#D4AF37] sm:text-lg md:text-xl"
          >
            {businessEmail}
          </a>
          <a
            href={businessPhoneHref}
            className="inline-flex min-h-11 items-center font-serif text-base transition-colors hover:text-[#D4AF37] sm:text-lg md:text-xl"
          >
            {businessPhone}
          </a>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/75 sm:text-xs">
            {t("pages")}
          </h4>
          <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.16em] text-[#FAF9F6]/65 sm:text-sm">
            <TransitionLink href="/studio" className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]">
              {t("about")}
            </TransitionLink>
            <TransitionLink href="/services" className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]">
              {t("services")}
            </TransitionLink>
            <TransitionLink href="/villes" className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]">
              {t("cities")}
            </TransitionLink>
            <TransitionLink href="/journal" className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]">
              {t("journal")}
            </TransitionLink>
            <TransitionLink href="/privacy" className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]">
              {t("privacy")}
            </TransitionLink>
            <TransitionLink href="/legal" className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]">
              {t("legal")}
            </TransitionLink>
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/75 sm:text-xs">
            {t("connect")}
          </h4>
          <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.16em] text-[#FAF9F6]/65 sm:flex-row sm:flex-wrap sm:gap-x-5 sm:gap-y-2 sm:text-sm">
            {socialLinks.map((socialLink) => (
              <Link
                key={socialLink.label}
                href={socialLink.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center transition-colors hover:text-[#FAF9F6]"
              >
                {socialLink.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="page-shell mt-10 flex flex-col items-center justify-between gap-4 border-t border-[#FAF9F6]/10 pt-5 md:mt-12 md:flex-row md:pt-6">
        <p className="order-2 max-w-full break-words text-center text-xs uppercase tracking-[0.12em] text-[#FAF9F6]/70 sm:tracking-[0.16em] md:order-1 md:text-left">
          {t("copyright")}
        </p>
        <div className="order-1 md:order-2">
          <SoundToggle />
        </div>
      </div>
    </footer>
  );
}

import { useTranslations } from "next-intl";
import Link from "next/link";
import { businessEmail, businessPhone, businessPhoneHref } from "@/lib/seo";
import { socialLinks } from "@/lib/socialLinks";
import TransitionLink from "../ui/TransitionLink";
import SoundToggle from "../ui/SoundToggle";
import Logo from "../ui/Logo";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="content-offset relative z-10 w-full max-w-full overflow-x-clip border-t border-[#FAF9F6]/10 bg-[#2A1C15] px-5 py-10 text-[#FAF9F6] sm:px-6 md:px-10 md:py-14">
      <div className="mx-auto mb-8 max-w-6xl md:mb-12">
        <TransitionLink
          href="/"
          className="inline-block transition-opacity hover:opacity-70"
          aria-label="Genesis Connect Home"
        >
          <Logo className="text-2xl md:text-4xl" />
        </TransitionLink>
      </div>

      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-x-6 gap-y-8 sm:gap-8 lg:grid-cols-4 lg:gap-10">
        <div className="col-span-2 flex flex-col gap-2 sm:col-span-1 sm:gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/75 sm:text-xs">
            {t("location")}
          </h4>
          <p className="font-serif text-base leading-snug sm:text-lg md:text-xl">
            29 rue Tronchet,
            <br />
            75008 Paris
          </p>
          <p className="text-xs font-light text-[#FAF9F6]/65 sm:text-sm">
            {t("based_in")}
          </p>
        </div>

        <div className="col-span-2 flex flex-col gap-2 sm:col-span-1 sm:gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/75 sm:text-xs">
            {t("contact")}
          </h4>
          <a
            href={`mailto:${businessEmail}`}
            className="break-all font-serif text-base transition-colors hover:text-[#D4AF37] sm:text-lg md:text-xl"
          >
            {businessEmail}
          </a>
          <a
            href={businessPhoneHref}
            className="font-serif text-base transition-colors hover:text-[#D4AF37] sm:text-lg md:text-xl"
          >
            {businessPhone}
          </a>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#FAF9F6]/75 sm:text-xs">
            {t("pages")}
          </h4>
          <div className="flex flex-col gap-2 text-[11px] uppercase tracking-[0.16em] text-[#FAF9F6]/65 sm:text-sm">
            <TransitionLink href="/studio" className="transition-colors hover:text-[#FAF9F6]">
              {t("about")}
            </TransitionLink>
            <TransitionLink href="/services" className="transition-colors hover:text-[#FAF9F6]">
              {t("services")}
            </TransitionLink>
            <TransitionLink href="/privacy" className="transition-colors hover:text-[#FAF9F6]">
              {t("privacy")}
            </TransitionLink>
            <TransitionLink href="/legal" className="transition-colors hover:text-[#FAF9F6]">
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
                className="transition-colors hover:text-[#FAF9F6]"
              >
                {socialLink.label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto mt-10 flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-[#FAF9F6]/10 pt-5 md:mt-12 md:flex-row md:pt-6">
        <p className="order-2 text-center text-[10px] uppercase tracking-[0.16em] text-[#FAF9F6]/70 sm:text-xs md:order-1 md:text-left">
          {t("copyright")}
        </p>
        <div className="order-1 md:order-2">
          <SoundToggle />
        </div>
      </div>
    </footer>
  );
}

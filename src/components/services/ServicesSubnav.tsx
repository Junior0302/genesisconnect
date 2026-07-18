import { Link } from "@/i18n/routing";
import { getServicesSiteContent } from "@/lib/servicesSiteContent";

export default function ServicesSubnav({ locale }: { locale: string }) {
  const site = getServicesSiteContent(locale);

  const items = [
    { href: "/services", label: site.nav.home },
    { href: "/services/domaines", label: site.nav.domaines },
    { href: "/services/a-propos", label: site.nav.about },
    { href: "/services/faq", label: site.nav.faq },
    { href: "/services/contact", label: site.nav.contact },
  ] as const;

  return (
    <nav className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-t border-[#FAF9F6]/10 pt-6 text-[11px] uppercase tracking-[0.22em] text-[#FAF9F6]/55">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="transition-colors hover:text-[#FAF9F6]"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { businessEmail, businessPhoneHref } from "@/lib/seo";
import { whatsappUrl } from "@/lib/socialLinks";
import { useTransition } from "@/context/TransitionContext";

const actions = [
  {
    href: whatsappUrl,
    label: "WhatsApp",
    icon: MessageCircle,
    external: true,
  },
  {
    href: businessPhoneHref,
    label: "Appeler",
    icon: Phone,
    external: false,
  },
  {
    href: `mailto:${businessEmail}`,
    label: "Email",
    icon: Mail,
    external: false,
  },
] as const;

export default function ContactDock() {
  const { currentState } = useTransition();
  const introHidden =
    currentState === "LOADING_ASSETS" ||
    currentState === "INTRO_TEXT" ||
    currentState === "INTRO_READY" ||
    currentState === "INK_MORPH_REVEAL";

  if (introHidden) return null;

  return (
    <nav
      aria-label="Contact rapide"
      className="pointer-events-auto fixed right-3 top-1/2 z-[55] -translate-y-1/2 md:right-5"
    >
      <div className="flex flex-col items-center justify-between gap-6 rounded-full border border-[#FAF9F6] bg-[#2A1C15]/55 px-2.5 py-6 backdrop-blur-sm md:gap-7 md:px-3 md:py-7">
        {actions.map((action) => {
          const Icon = action.icon;
          return (
            <a
              key={action.label}
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noreferrer" : undefined}
              aria-label={action.label}
              className="flex h-8 w-8 items-center justify-center text-[#FAF9F6] transition-colors duration-300 hover:text-[#D4AF37] md:h-9 md:w-9"
            >
              <Icon size={19} strokeWidth={1.6} />
            </a>
          );
        })}
      </div>
    </nav>
  );
}

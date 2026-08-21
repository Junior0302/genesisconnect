"use client";

import dynamic from "next/dynamic";
import ContactDock from "@/components/ui/ContactDock";
import CookieConsent from "@/components/ui/CookieConsent";

const CustomCursor = dynamic(() => import("@/components/ui/CustomCursor"), {
  ssr: false,
});
const SceneWrapper = dynamic(() => import("@/components/three/SceneWrapper"), {
  ssr: false,
});

export default function ClientVisuals() {
  return (
    <>
      <SceneWrapper />
      <CustomCursor />
      <ContactDock />
      <CookieConsent />
    </>
  );
}

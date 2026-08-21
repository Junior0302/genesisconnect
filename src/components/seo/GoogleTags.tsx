"use client";

import Script from "next/script";
import { useEffect } from "react";
import {
  applyGoogleConsent,
  gaMeasurementId,
  getStoredConsent,
  googleAdsId,
} from "@/lib/analytics";

const consentDefault = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'denied',
  ad_storage: 'denied',
  ad_user_data: 'denied',
  ad_personalization: 'denied',
  wait_for_update: 500
});
gtag('js', new Date());
gtag('config', '${gaMeasurementId}', { anonymize_ip: true });
${googleAdsId ? `gtag('config', '${googleAdsId}');` : ""}
`;

export default function GoogleTags() {
  useEffect(() => {
    const stored = getStoredConsent();
    if (stored) applyGoogleConsent(stored);
  }, []);

  return (
    <>
      <Script id="google-consent-default" strategy="beforeInteractive">
        {consentDefault}
      </Script>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`}
        strategy="afterInteractive"
        onLoad={() => {
          const stored = getStoredConsent();
          if (stored) applyGoogleConsent(stored);
        }}
      />
    </>
  );
}

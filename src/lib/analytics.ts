export const CONSENT_STORAGE_KEY = "genesis-consent-v1";
export const CONSENT_EVENT = "genesis-consent";

export type ConsentChoice = "essential" | "all";

export const gaMeasurementId = process.env.NEXT_PUBLIC_GA_ID ?? "G-01QV0Z58V8";
export const googleAdsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? "";
export const googleAdsConversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL ?? "";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function getStoredConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return value === "all" || value === "essential" ? value : null;
  } catch {
    return null;
  }
}

export function setStoredConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
  } catch {}
  window.dispatchEvent(new Event(CONSENT_EVENT));
  applyGoogleConsent(choice);
}

export function applyGoogleConsent(choice: ConsentChoice) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  const granted = choice === "all";
  window.gtag("consent", "update", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: granted ? "granted" : "denied",
    ad_user_data: granted ? "granted" : "denied",
    ad_personalization: granted ? "granted" : "denied",
  });
}

export function trackLeadConversion() {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;

  window.gtag("event", "generate_lead", {
    method: "contact_form",
  });

  if (googleAdsId && googleAdsConversionLabel) {
    window.gtag("event", "conversion", {
      send_to: `${googleAdsId}/${googleAdsConversionLabel}`,
    });
  }
}

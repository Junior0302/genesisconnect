import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const locales = ["fr", "en", "zh"] as const;

const retiredServiceSlugs = [
  "depannage-informatique",
  "maintenance-informatique",
  "cybersecurite",
  "reseaux-wifi",
  "seo-visibilite-locale",
  "solutions-cloud",
];

const legacyIndexedPaths = [
  "referencement-seo-paris",
  "google-ads-paris",
  "seo-local",
  "creation-site-internet-paris",
  "audit-seo",
  "maintenance-informatique",
  "support-informatique",
  "depannage-informatique",
];

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-DNS-Prefetch-Control", value: "on" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  allowedDevOrigins: ["localhost", "127.0.0.1", "192.168.1.70"],
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      {
        source: "/api/:path*",
        headers: [
          ...securityHeaders,
          { key: "Cache-Control", value: "no-store" },
        ],
      },
    ];
  },
  async redirects() {
    const toContact = locales.flatMap((locale) => [
      ...retiredServiceSlugs.flatMap((slug) => [
        {
          source: `/${locale}/expertise/${slug}`,
          destination: `/${locale}/contact`,
          permanent: true,
        },
      ]),
      ...legacyIndexedPaths.flatMap((path) => [
        {
          source: `/${locale}/${path}`,
          destination: `/${locale}/contact`,
          permanent: true,
        },
      ]),
      {
        source: `/${locale}/services`,
        destination: `/${locale}/contact`,
        permanent: true,
      },
      {
        source: `/${locale}/services/:path*`,
        destination: `/${locale}/contact`,
        permanent: true,
      },
      {
        source: `/${locale}/expertise`,
        destination: `/${locale}/contact`,
        permanent: true,
      },
      {
        source: `/${locale}/expertise/:path*`,
        destination: `/${locale}/contact`,
        permanent: true,
      },
      {
        source: `/${locale}/abonnement`,
        destination: `/${locale}/contact`,
        permanent: true,
      },
      {
        source: `/${locale}/abonnement/:path*`,
        destination: `/${locale}/contact`,
        permanent: true,
      },
      {
        source: `/${locale}/formation/success`,
        destination: `/${locale}/formation`,
        permanent: true,
      },
      {
        source: `/${locale}/formation/paypal/:path*`,
        destination: `/${locale}/formation`,
        permanent: true,
      },
      {
        source: `/${locale}/terrain`,
        destination: `/${locale}`,
        permanent: true,
      },
    ]);

    return [
      ...legacyIndexedPaths.flatMap((path) => [
        {
          source: `/services/${path}`,
          destination: "/fr/contact",
          permanent: true,
        },
        {
          source: `/${path}`,
          destination: "/fr/contact",
          permanent: true,
        },
      ]),
      {
        source: "/services",
        destination: "/fr/contact",
        permanent: true,
      },
      {
        source: "/services/:path*",
        destination: "/fr/contact",
        permanent: true,
      },
      {
        source: "/expertise",
        destination: "/fr/contact",
        permanent: true,
      },
      {
        source: "/expertise/:path*",
        destination: "/fr/contact",
        permanent: true,
      },
      {
        source: "/abonnement",
        destination: "/fr/contact",
        permanent: true,
      },
      {
        source: "/abonnement/:path*",
        destination: "/fr/contact",
        permanent: true,
      },
      ...toContact,
    ];
  },
};

export default withNextIntl(nextConfig);

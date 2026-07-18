import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");

const securityHeaders = [
  { key: "X-DNS-Prefetch-Control", value: "on" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/expertise",
        destination: "/fr/services",
        permanent: true,
      },
      {
        source: "/expertise/:path*",
        destination: "/fr/services/domaines/:path*",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/expertise",
        destination: "/:locale/services",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/expertise/:path*",
        destination: "/:locale/services/domaines/:path*",
        permanent: true,
      },
      {
        source:
          "/:locale(fr|en|zh)/services/domaines/:slug(developpement-web-applications|depannage-informatique|maintenance-informatique|cybersecurite|reseaux-wifi|seo-visibilite-locale|solutions-cloud)",
        destination: "/:locale/services",
        permanent: true,
      },
      {
        source:
          "/:locale(fr|en|zh)/expertise/:slug(developpement-web-applications|depannage-informatique|maintenance-informatique|cybersecurite|reseaux-wifi|seo-visibilite-locale|solutions-cloud)",
        destination: "/:locale/services",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/formation",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/formation/:path*",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/abonnement",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/abonnement/:path*",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/other",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/accompagnement-auto-entrepreneur",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/admin/:path*",
        destination: "/:locale",
        permanent: true,
      },
      {
        source: "/api/stripe/:path*",
        destination: "/fr",
        permanent: true,
      },
      {
        source: "/api/paypal/:path*",
        destination: "/fr",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/cookies",
        destination: "/:locale/privacy",
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);

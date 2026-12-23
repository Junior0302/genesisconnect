import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin();

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  /* config options here */
  // Off en local: SWC natif cassé → WASM; le compiler React rendait la 1ère compile interminable
  reactCompiler: false,
  // Évite le gzip Next sur les gros binaires (.glb) → 400 Bad Request en dev
  compress: false,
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
        source: "/:locale(fr|en|zh)/services/contact",
        destination: "/:locale/contact",
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default withNextIntl(nextConfig);

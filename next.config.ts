import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const locales = ["fr", "en", "zh"] as const;

const serviceAliasToSlug = {
  "creation-sites-internet": "creation-sites-internet",
  "developpement-web-applications": "developpement-web-applications",
  "depannage-informatique": "depannage-informatique",
  "maintenance-informatique": "maintenance-informatique",
  cybersecurite: "cybersecurite",
  "reseaux-wifi": "reseaux-wifi",
  "seo-visibilite-locale": "seo-visibilite-locale",
  "solutions-cloud": "solutions-cloud",
  "experiences-3d": "experiences-3d",
  "referencement-seo": "seo-visibilite-locale",
  "referencement-seo-paris": "seo-visibilite-locale",
  "seo-local": "seo-visibilite-locale",
  "audit-seo": "seo-visibilite-locale",
  "creation-site-internet": "creation-sites-internet",
  "creation-site-internet-paris": "creation-sites-internet",
  "site-ecommerce": "creation-sites-internet",
  "developpement-web": "developpement-web-applications",
  "installation-reseaux": "reseaux-wifi",
  "sauvegarde-donnees": "cybersecurite",
  "support-informatique": "depannage-informatique",
  "assistance-a-distance": "depannage-informatique",
  "installation-materiel": "maintenance-informatique",
};

const contactAliases = ["google-ads-paris"] as const;

const cityAliasToSlug = {
  "creation-site-internet-aubervilliers": "aubervilliers",
  "agence-web-aubervilliers": "aubervilliers",
  "creation-site-internet-saint-denis": "saint-denis",
  "creation-site-internet-pantin": "pantin",
  "creation-site-internet-montreuil": "montreuil",
  "creation-site-internet-saint-ouen": "saint-ouen",
  "creation-site-internet-bobigny": "bobigny",
  "creation-site-internet-strasbourg": "strasbourg",
  "agence-web-strasbourg": "strasbourg",
  "agence-web-paris": "paris",
  "creation-site-internet-bondy": "bondy",
  "creation-site-internet-drancy": "drancy",
  "creation-site-internet-vincennes": "vincennes",
  "creation-site-internet-boulogne-billancourt": "boulogne-billancourt",
  "creation-site-internet-creteil": "creteil",
  "creation-site-internet-nanterre": "nanterre",
  "creation-site-internet-colmar": "colmar",
  "creation-site-internet-mulhouse": "mulhouse",
  "creation-site-internet-romainville": "romainville",
  "creation-site-internet-rosny-sous-bois": "rosny-sous-bois",
  "creation-site-internet-la-courneuve": "la-courneuve",
  "creation-site-internet-noisy-le-sec": "noisy-le-sec",
  "agence-web-la-courneuve": "la-courneuve",
  "agence-web-noisy-le-sec": "noisy-le-sec",
} as const;

const retiredPages: Array<{ source: string; destination: string }> = [
  { source: "/a-propos", destination: "/services/a-propos" },
  { source: "/faq", destination: "/services/faq" },
  { source: "/formation", destination: "/help" },
  { source: "/blog", destination: "/journal" },
  { source: "/abonnement", destination: "/contact" },
  { source: "/terrain", destination: "" },
  { source: "/other", destination: "" },
  { source: "/accompagnement-auto-entrepreneur", destination: "/help" },
  { source: "/accompagnement-numerique", destination: "/services" },
];

function localeHome(locale: (typeof locales)[number]) {
  return `/${locale}`;
}

function withLocales(
  source: string,
  destinationFor: (locale: (typeof locales)[number]) => string,
  unprefixedDestination: string
) {
  return [
    ...locales.map((locale) => ({
      source: `/${locale}${source}`,
      destination: destinationFor(locale),
      permanent: true,
    })),
    {
      source,
      destination: unprefixedDestination,
      permanent: true,
    },
  ];
}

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
    const serviceRedirects = Object.entries(serviceAliasToSlug).flatMap(
      ([alias, slug]) => [
        ...withLocales(
          `/services/${alias}`,
          (locale) => `/${locale}/services/domaines/${slug}`,
          `/fr/services/domaines/${slug}`
        ),
        ...withLocales(
          `/expertise/${alias}`,
          (locale) => `/${locale}/services/domaines/${slug}`,
          `/fr/services/domaines/${slug}`
        ),
        ...withLocales(
          `/${alias}`,
          (locale) => `/${locale}/services/domaines/${slug}`,
          `/fr/services/domaines/${slug}`
        ),
      ]
    );

    const cityRedirects = Object.entries(cityAliasToSlug).flatMap(([alias, slug]) =>
      withLocales(
        `/${alias}`,
        (locale) => `/${locale}/villes/${slug}`,
        `/fr/villes/${slug}`
      )
    );

    const contactRedirects = contactAliases.flatMap((alias) => [
      ...withLocales(
        `/services/${alias}`,
        (locale) => `/${locale}/contact`,
        "/fr/contact"
      ),
      ...withLocales(
        `/${alias}`,
        (locale) => `/${locale}/contact`,
        "/fr/contact"
      ),
    ]);

    const retiredRedirects = retiredPages.flatMap(({ source, destination }) => [
      ...withLocales(
        source,
        (locale) => `${localeHome(locale)}${destination}`,
        `/fr${destination}`
      ),
      ...locales.flatMap((locale) => [
        {
          source: `/${locale}${source}/:path*`,
          destination: `${localeHome(locale)}${destination}`,
          permanent: true,
        },
      ]),
      {
        source: `${source}/:path*`,
        destination: `/fr${destination}`,
        permanent: true,
      },
    ]);

    return [
      {
        source: "/expertise",
        destination: "/fr/services",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/expertise",
        destination: "/:locale/services",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/services/contact",
        destination: "/:locale/contact",
        permanent: true,
      },
      ...serviceRedirects,
      {
        source: "/expertise/:path*",
        destination: "/fr/services/domaines/:path*",
        permanent: true,
      },
      {
        source: "/:locale(fr|en|zh)/expertise/:path*",
        destination: "/:locale/services/domaines/:path*",
        permanent: true,
      },
      ...contactRedirects,
      ...cityRedirects,
      ...retiredRedirects,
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

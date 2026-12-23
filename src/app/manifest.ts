import type { MetadataRoute } from "next";
import { siteName } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteName,
    short_name: "Genesis",
    description:
      "Genesis Connect — informatique, création de site internet, SEO local à Aubervilliers, en Île-de-France et en Alsace, cybersécurité et expériences digitales premium.",
    start_url: "/fr",
    display: "standalone",
    background_color: "#2A1C15",
    theme_color: "#2A1C15",
    lang: "fr-FR",
    categories: ["business", "productivity"],
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/apple-icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}

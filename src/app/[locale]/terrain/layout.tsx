import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terrain | Genesis Connect",
  robots: {
    index: false,
    follow: false,
  },
};

export default function TerrainLayout({ children }: { children: React.ReactNode }) {
  return children;
}

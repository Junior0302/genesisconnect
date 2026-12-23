import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Genesis Connect — studio de création de sites web premium et expériences 3D à Aubervilliers";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "linear-gradient(135deg, rgba(42,28,21,1) 0%, rgba(28,18,13,1) 100%)",
          color: "#FAF9F6",
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 34, letterSpacing: "-1px" }}>Genesis Connect</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 900 }}>
          <div style={{ display: "flex", fontSize: 72, lineHeight: 1.05 }}>
            Studio web premium. Sites internet et expériences 3D.
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 28,
              lineHeight: 1.35,
              color: "rgba(250,249,246,0.75)",
            }}
          >
            Création de sites vitrine haut de gamme, développement web sur mesure et univers
            immersifs conçus à Aubervilliers pour les marques exigeantes.
          </div>
        </div>
      </div>
    ),
    size
  );
}

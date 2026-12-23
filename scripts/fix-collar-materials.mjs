/**
 * Offline: matte materials + albedo bleed (kill UV padding seams) on hero GLB.
 * Does not touch Meshy_AI_Crimson_Luxe.source.glb
 */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import jpeg from "jpeg-js";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const glbPath = join(root, "public/model/Meshy_AI_Crimson_Luxe.glb");
const backupPath = join(root, "public/model/Meshy_AI_Crimson_Luxe.pre-collar.glb");

function isPadding(r, g, b) {
  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const chroma = Math.max(r, g, b) - Math.min(r, g, b);
  return lum > 185 && chroma < 28;
}

/** Dilate island colors into UV padding to stop white fringe at collar. */
function bleedAlbedo(rgba, w, h, passes = 12) {
  const src = Buffer.from(rgba);
  const dst = Buffer.alloc(rgba.length);
  src.copy(dst);

  for (let pass = 0; pass < passes; pass++) {
    let changed = 0;
    for (let y = 1; y < h - 1; y++) {
      for (let x = 1; x < w - 1; x++) {
        const i = (y * w + x) * 4;
        if (!isPadding(dst[i], dst[i + 1], dst[i + 2])) continue;

        let sr = 0,
          sg = 0,
          sb = 0,
          n = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) {
            if (dx === 0 && dy === 0) continue;
            const j = ((y + dy) * w + (x + dx)) * 4;
            const r = dst[j],
              g = dst[j + 1],
              b = dst[j + 2];
            if (isPadding(r, g, b)) continue;
            sr += r;
            sg += g;
            sb += b;
            n++;
          }
        }
        if (!n) continue;
        dst[i] = Math.round(sr / n);
        dst[i + 1] = Math.round(sg / n);
        dst[i + 2] = Math.round(sb / n);
        changed++;
      }
    }
    if (!changed) break;
  }
  return dst;
}

async function main() {
  if (!existsSync(backupPath)) {
    copyFileSync(glbPath, backupPath);
    console.log("backup →", backupPath);
  }

  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
  const doc = await io.read(glbPath);
  const rootNode = doc.getRoot();

  for (const mat of rootNode.listMaterials()) {
    mat.setMetallicFactor(0);
    mat.setRoughnessFactor(0.88);
    console.log("matte material", mat.getName() || "(default)");

    const tex = mat.getBaseColorTexture();
    if (!tex) continue;
    const bytes = Buffer.from(tex.getImage());
    const decoded = jpeg.decode(bytes, { useTArray: true });
    const bled = bleedAlbedo(decoded.data, decoded.width, decoded.height, 14);
    const encoded = jpeg.encode(
      { data: bled, width: decoded.width, height: decoded.height },
      92
    );
    tex.setImage(encoded.data);
    tex.setMimeType("image/jpeg");
    console.log(
      "albedo bleed",
      decoded.width,
      "x",
      decoded.height,
      "→",
      encoded.data.length,
      "bytes"
    );
  }

  const out = await io.writeBinary(doc);
  writeFileSync(glbPath, out);
  console.log("wrote", glbPath, out.byteLength);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

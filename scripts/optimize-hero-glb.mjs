/**
 * Offline: shrink Meshy_AI_Crimson_Luxe.glb for web (no sharp).
 * - Downscale + recompress JPEG textures via jpeg-js
 * - Mesh simplify + vertex compact via meshoptimizer
 */
import { readFileSync, writeFileSync, copyFileSync, existsSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import jpeg from "jpeg-js";
import { NodeIO } from "@gltf-transform/core";
import { ALL_EXTENSIONS } from "@gltf-transform/extensions";
import { MeshoptSimplifier } from "meshoptimizer";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const input = join(root, "public/model/Meshy_AI_Crimson_Luxe.glb");
const backup = join(root, "public/model/Meshy_AI_Crimson_Luxe.source.glb");
const output = join(root, "public/model/Meshy_AI_Crimson_Luxe.glb");

function downscaleRGBA(src, sw, sh, dw, dh) {
  const dst = Buffer.alloc(dw * dh * 4);
  for (let y = 0; y < dh; y++) {
    const sy = Math.min(sh - 1, Math.floor((y + 0.5) * (sh / dh)));
    for (let x = 0; x < dw; x++) {
      const sx = Math.min(sw - 1, Math.floor((x + 0.5) * (sw / dw)));
      const si = (sy * sw + sx) * 4;
      const di = (y * dw + x) * 4;
      dst[di] = src[si];
      dst[di + 1] = src[si + 1];
      dst[di + 2] = src[si + 2];
      dst[di + 3] = src[si + 3];
    }
  }
  return dst;
}

function remapAttribute(accessor, remap, unique) {
  const src = accessor.getArray();
  if (!src) return;
  const es = accessor.getElementSize();
  const Ctor = src.constructor;
  const dst = new Ctor(unique * es);
  const vertexCount = accessor.getCount();
  for (let i = 0; i < vertexCount; i++) {
    const ni = remap[i];
    if (ni === 0xffffffff) continue;
    const so = i * es;
    const do_ = ni * es;
    for (let c = 0; c < es; c++) dst[do_ + c] = src[so + c];
  }
  accessor.setArray(dst);
}

async function simplifyMeshes(document) {
  await MeshoptSimplifier.ready;
  for (const mesh of document.getRoot().listMeshes()) {
    for (const prim of mesh.listPrimitives()) {
      const position = prim.getAttribute("POSITION");
      const indicesAcc = prim.getIndices();
      if (!position || !indicesAcc) continue;

      const srcIndexCount = indicesAcc.getCount();
      // 0.45 = bien plus doux que 0.18 (qui ouvrait le col)
      const targetCount = Math.max(3, Math.floor(srcIndexCount * 0.45));
      const vertexCount = position.getCount();
      const rawPos = position.getArray();
      const strideFloats = Math.max(3, position.getElementSize());
      if (!rawPos || rawPos.length < vertexCount * 3) {
        console.warn("Skip simplify: cannot read positions");
        continue;
      }

      const pos = new Float32Array(vertexCount * 3);
      for (let i = 0; i < vertexCount; i++) {
        const o = i * strideFloats;
        pos[i * 3] = rawPos[o];
        pos[i * 3 + 1] = rawPos[o + 1];
        pos[i * 3 + 2] = rawPos[o + 2];
      }

      const rawIdx = indicesAcc.getArray();
      const idx = new Uint32Array(srcIndexCount);
      for (let i = 0; i < srcIndexCount; i++) idx[i] = Number(rawIdx[i]);

      let next;
      try {
        [next] = MeshoptSimplifier.simplify(idx, pos, 3, targetCount, 0.05, [
          "Prune",
        ]);
      } catch (err) {
        console.warn("simplify failed, try sloppy:", err?.message || err);
        [next] = MeshoptSimplifier.simplifySloppy(
          idx,
          pos,
          3,
          null,
          targetCount,
          0.05
        );
      }

      // Compact unused vertices after simplify
      const compactIdx = new Uint32Array(next);
      const [remap, unique] = MeshoptSimplifier.compactMesh(compactIdx);
      indicesAcc.setArray(compactIdx);

      for (const sem of prim.listSemantics()) {
        const acc = prim.getAttribute(sem);
        if (acc) remapAttribute(acc, remap, unique);
      }

      console.log(
        `Simplify+compact: indices ${srcIndexCount}→${compactIdx.length}, verts ${vertexCount}→${unique}`
      );
    }
  }
}

async function main() {
  if (!existsSync(input)) throw new Error(`Missing ${input}`);
  if (!existsSync(backup)) {
    copyFileSync(input, backup);
    console.log("Backup →", backup);
  }

  const sourcePath = backup;
  const before = readFileSync(sourcePath).byteLength;
  console.log("Input bytes:", before);

  const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);
  const document = await io.read(sourcePath);

  let texCount = 0;
  for (const texture of document.getRoot().listTextures()) {
    const mime = texture.getMimeType();
    const image = texture.getImage();
    if (!image || (mime !== "image/jpeg" && mime !== "image/jpg")) continue;

    const decoded = jpeg.decode(Buffer.from(image), {
      useTArray: true,
      maxMemoryUsageInMB: 2048,
      maxResolutionInMP: 200,
    });
    const maxEdge = 1024;
    const scale = Math.min(
      1,
      maxEdge / Math.max(decoded.width, decoded.height)
    );
    const dw = Math.max(1, Math.round(decoded.width * scale));
    const dh = Math.max(1, Math.round(decoded.height * scale));
    const rgba =
      dw === decoded.width && dh === decoded.height
        ? Buffer.from(decoded.data)
        : downscaleRGBA(decoded.data, decoded.width, decoded.height, dw, dh);
    const encoded = jpeg.encode({ data: rgba, width: dw, height: dh }, 68);
    texture.setImage(encoded.data);
    texture.setMimeType("image/jpeg");
    texCount += 1;
    console.log(
      `Texture ${texCount}: ${decoded.width}x${decoded.height} → ${dw}x${dh} (${image.byteLength} → ${encoded.data.byteLength})`
    );
  }

  await simplifyMeshes(document);

  const out = await io.writeBinary(document);
  writeFileSync(output, Buffer.from(out));
  console.log(
    "Output bytes:",
    out.byteLength,
    `(${((out.byteLength / before) * 100).toFixed(1)}% of original)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

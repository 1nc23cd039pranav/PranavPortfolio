// Builds a small low-poly icosahedron GLB used by the 3D model viewer.
// Run: node scripts/make-model.mjs
import { writeFileSync, mkdirSync } from "node:fs";

const t = (1 + Math.sqrt(5)) / 2;
const raw = [
  [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
  [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
  [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
];
const norm = (v) => {
  const l = Math.hypot(...v);
  return [v[0] / l, v[1] / l, v[2] / l];
};
const verts = raw.map(norm);
const faces = [
  [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
  [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
  [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
  [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
];

const positions = [];
const normals = [];
for (const [a, b, c] of faces) {
  const pa = verts[a], pb = verts[b], pc = verts[c];
  const u = [pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]];
  const v = [pc[0] - pa[0], pc[1] - pa[1], pc[2] - pa[2]];
  const n = norm([
    u[1] * v[2] - u[2] * v[1],
    u[2] * v[0] - u[0] * v[2],
    u[0] * v[1] - u[1] * v[0],
  ]);
  for (const p of [pa, pb, pc]) {
    positions.push(p[0] * 1.15, p[1] * 1.15, p[2] * 1.15);
    normals.push(...n);
  }
}
const indices = Array.from({ length: positions.length / 3 }, (_, i) => i);

const posBuf = Buffer.alloc(positions.length * 4);
positions.forEach((v, i) => posBuf.writeFloatLE(v, i * 4));
const nrmBuf = Buffer.alloc(normals.length * 4);
normals.forEach((v, i) => nrmBuf.writeFloatLE(v, i * 4));
const idxBuf = Buffer.alloc(indices.length * 2);
indices.forEach((v, i) => idxBuf.writeUInt16LE(v, i * 2));
const pad4 = (b) => (b.length % 4 === 0 ? b : Buffer.concat([b, Buffer.alloc(4 - (b.length % 4))]));
const posP = pad4(posBuf), nrmP = pad4(nrmBuf), idxP = pad4(idxBuf);
const bin = Buffer.concat([posP, nrmP, idxP]);

const gltf = {
  asset: { version: "2.0", generator: "pranav-ai-portfolio" },
  scene: 0,
  scenes: [{ nodes: [0] }],
  nodes: [{ mesh: 0, name: "AI Core" }],
  meshes: [
    {
      name: "AI Core",
      primitives: [
        {
          attributes: { POSITION: 0, NORMAL: 1 },
          indices: 2,
          material: 0,
          mode: 4,
        },
      ],
    },
  ],
  materials: [
    {
      name: "Core Alloy",
      pbrMetallicRoughness: {
        baseColorFactor: [0.07, 0.28, 0.46, 1],
        metallicFactor: 0.85,
        roughnessFactor: 0.22,
      },
      emissiveFactor: [0.02, 0.42, 0.68],
    },
  ],
  buffers: [{ byteLength: bin.length }],
  bufferViews: [
    { buffer: 0, byteOffset: 0, byteLength: posBuf.length, target: 34962 },
    { buffer: 0, byteOffset: posP.length, byteLength: nrmBuf.length, target: 34962 },
    { buffer: 0, byteOffset: posP.length + nrmP.length, byteLength: idxBuf.length, target: 34963 },
  ],
  accessors: [
    {
      bufferView: 0,
      componentType: 5126,
      count: positions.length / 3,
      type: "VEC3",
      min: [-1.2, -1.2, -1.2],
      max: [1.2, 1.2, 1.2],
    },
    { bufferView: 1, componentType: 5126, count: normals.length / 3, type: "VEC3" },
    { bufferView: 2, componentType: 5123, count: indices.length, type: "SCALAR" },
  ],
};

const jsonChunk = Buffer.from(JSON.stringify(gltf), "utf8");
const jsonPadded = Buffer.concat([jsonChunk, Buffer.alloc((4 - (jsonChunk.length % 4)) % 4, 0x20)]);
const binPadded = pad4(bin);

const header = Buffer.alloc(12);
header.writeUInt32LE(0x46546c67, 0); // glTF
header.writeUInt32LE(2, 4);
header.writeUInt32LE(12 + 8 + jsonPadded.length + 8 + binPadded.length, 8);

const jsonHeader = Buffer.alloc(8);
jsonHeader.writeUInt32LE(jsonPadded.length, 0);
jsonHeader.writeUInt32LE(0x4e4f534a, 4); // JSON
const binHeader = Buffer.alloc(8);
binHeader.writeUInt32LE(binPadded.length, 0);
binHeader.writeUInt32LE(0x004e4942, 4); // BIN

mkdirSync("public/models", { recursive: true });
const glb = Buffer.concat([header, jsonHeader, jsonPadded, binHeader, binPadded]);
writeFileSync("public/models/ai-core.glb", glb);
console.log("wrote public/models/ai-core.glb", glb.length, "bytes");

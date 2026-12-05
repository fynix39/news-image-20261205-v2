// news-image-20261205 v2 entrypoint.
//
// The image is drawn in advance by the build script
// (news-image-20261205-build-v2.py, Python + Pillow) and shipped in
// this repository as entry.png. This program does exactly one thing:
// copy those bytes to the output path, so both grader runs produce
// identical output. Node, standard library only, no network, no
// randomness, no writes besides the single output file.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, "entry.png");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const target = join(outDir, "entry.png");

const bytes = readFileSync(source);

// Guard: the shipped file must be a real PNG (magic bytes
// 89 50 4E 47) and within the 1 MiB cap, so a bad file fails loudly
// here instead of silently reaching the gate.
const PNG_MAGIC = Buffer.from([0x89, 0x50, 0x4e, 0x47]);
if (!bytes.subarray(0, 4).equals(PNG_MAGIC)) {
  throw new Error("entry.png is not a PNG (bad magic bytes)");
}
if (bytes.length > 1048576) {
  throw new Error(`entry.png is ${bytes.length} bytes, over the 1 MiB cap`);
}
// The IHDR chunk starts at byte 16: width (4 bytes) then height
// (4 bytes), big-endian. The entry must be exactly 1024x1024.
if (bytes.length < 24) {
  throw new Error("entry.png is too short to hold an IHDR chunk");
}
const width = bytes.readUInt32BE(16);
const height = bytes.readUInt32BE(20);
if (width !== 1024 || height !== 1024) {
  throw new Error(`entry.png is ${width}x${height}, expected 1024x1024`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(target, bytes);

// Read back and confirm the written file is byte-identical to the
// source, so both grader runs (and this run) are deterministic.
// Re-run the same guards on the written bytes: a truncated or
// corrupted write must fail here, not just differ from the source.
const written = readFileSync(target);
if (!written.equals(bytes)) {
  throw new Error("written entry.png differs from the shipped entry.png");
}
if (!written.subarray(0, 4).equals(PNG_MAGIC)) {
  throw new Error("written entry.png is not a PNG (bad magic bytes)");
}
if (written.readUInt32BE(16) !== 1024
    || written.readUInt32BE(20) !== 1024) {
  throw new Error("written entry.png is not 1024x1024");
}
console.log(`wrote ${target} (${bytes.length} bytes)`);

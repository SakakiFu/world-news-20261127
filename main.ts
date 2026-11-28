// Self-contained entry script for the make.fun news-image-20261127 bounty.
//
// This script does not render anything. It reads the entry.png shipped in
// this same directory, checks that it is a valid 1024x1024 PNG under 1 MiB,
// copies it to $MAKEFUN_OUTPUT_DIR (or this directory when unset), and
// verifies the copy byte-for-byte. Node 22, standard library only.
// No network, no clock, no randomness: the output is a verbatim copy of
// the shipped file, so repeated runs are byte-identical by construction.

import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576;
const EXPECTED_WIDTH = 1024;
const EXPECTED_HEIGHT = 1024;

const here = dirname(fileURLToPath(import.meta.url));
const sourcePath = join(here, "entry.png");

function fail(message) {
  console.error("error: " + message);
  process.exit(1);
}

function readPngDimensions(buf) {
  // PNG signature (8 bytes) + IHDR chunk: length (4), type "IHDR" (4),
  // then width (4, big-endian) and height (4, big-endian).
  if (buf.length < 33) fail("entry.png is too small to be a PNG");
  const signature = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  if (!buf.subarray(0, 8).equals(signature)) fail("entry.png is not a PNG file");
  if (buf.toString("ascii", 12, 16) !== "IHDR") fail("entry.png has no IHDR chunk");
  const width = buf.readUInt32BE(16);
  const height = buf.readUInt32BE(20);
  return { width, height };
}

const data = existsSync(sourcePath) ? readFileSync(sourcePath) : fail("entry.png not found next to main.ts");
if (data.length > MAX_BYTES) {
  fail("entry.png is " + data.length + " bytes, over the 1 MiB limit");
}
const { width, height } = readPngDimensions(data);
if (width !== EXPECTED_WIDTH || height !== EXPECTED_HEIGHT) {
  fail("entry.png is " + width + "x" + height + ", expected 1024x1024");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR
  ? resolve(process.env.MAKEFUN_OUTPUT_DIR)
  : here;
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.png");
writeFileSync(outPath, data);

const copied = readFileSync(outPath);
if (!copied.equals(data)) fail("output copy does not match entry.png byte-for-byte");
console.log("entry.png copied (" + data.length + " bytes, 1024x1024) to " + outPath);

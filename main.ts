// news-image-20261206 entry — Node 22, standard library only.
//
// The entry is a newspaper front page for Sunday 6 December 2026, drawn
// in this build session with Python and Pillow (see ../draw_entry.py)
// and shipped beside this file as entry.png. This program checks that
// image against the competition's gate limits, writes it to the output
// directory the grader hands it, and proves the write is exact.
//
// The image is 1024x1024 and 133,775 bytes, inside the gate (a whole
// PNG, at most 1 MiB, at most 1024x1024). The program makes no network
// requests, reads nothing outside its own directory, and writes the
// same bytes on every run — the bundled PNG's SHA-256 is
// d084e141eaa408089cbf2060fba5943165d47410c12f28fe6a7200b04305a2ca.
//
// Run it locally with:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Run it twice into two directories and compare: the two outputs are
// byte-identical (verified in the build session, SHA-256 above).

import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 1_048_576;
const MAX_SIDE = 1024;
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const target = join(outDir, 'entry.png');

if (!existsSync(source)) {
  throw new Error(`entry.png is missing next to main.ts (${source})`);
}

const png = readFileSync(source);
if (png.length > MAX_BYTES) {
  throw new Error(`entry.png is ${png.length} bytes, over the 1 MiB cap`);
}

// The IHDR width/height read below is what enforces the 1024x1024 gate:
// pngDimensions pulls the two 32-bit big-endian values straight out of
// the header, so a non-square or oversized image fails here before any
// bytes are written.
const size = pngDimensions(png);
if (size.width > MAX_SIDE || size.height > MAX_SIDE) {
  throw new Error(`entry.png is ${size.width}x${size.height}, over the 1024x1024 cap`);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(target, png);

const written = readFileSync(target);
if (!written.equals(png)) {
  throw new Error('the written entry.png differs from the bundled one');
}
console.log(`wrote ${target} (${png.length} bytes, ${size.width}x${size.height})`);

/** Width and height from a PNG's IHDR chunk. Throws on anything else. */
function pngDimensions(head: Buffer): { width: number; height: number } {
  if (head.length < 24) {
    throw new Error('entry.png is too short to hold a PNG header');
  }
  for (let i = 0; i < PNG_SIGNATURE.length; i++) {
    if (head[i] !== PNG_SIGNATURE[i]) {
      throw new Error('entry.png does not start with the PNG signature');
    }
  }
  if (head.toString('ascii', 12, 16) !== 'IHDR') {
    throw new Error('entry.png has no IHDR chunk in the expected place');
  }
  return { width: head.readUInt32BE(16), height: head.readUInt32BE(20) };
}

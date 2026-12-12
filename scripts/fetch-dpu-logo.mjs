// Downloads the OFFICIAL Duhok Polytechnic University logo files from the university's
// Digital Repository (https://www.dpu.edu.krd/facilities/dr/dpu-logo/?lang=en),
// verifies they are real PNG images, keeps the untouched originals, and writes
// proportionally resized web copies (no cropping, no recolouring, no distortion).
import { mkdir, writeFile, readFile, access } from 'node:fs/promises';
import sharp from 'sharp';

const FILES = [
  { url: 'https://www.dpu.edu.krd/documents/79/DPU_logo_PNG_Color.png', original: 'DPU_logo_PNG_Color.png', web: 'dpu-logo-color.png' },
  { url: 'https://www.dpu.edu.krd/documents/81/DPU_logo_PNG_White.png', original: 'DPU_logo_PNG_White.png', web: 'dpu-logo-white.png' },
];
const ORIG_DIR = 'public/brand/original';
const WEB_DIR = 'public/brand';
const PNG_SIG = Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);

await mkdir(ORIG_DIR, { recursive: true });
let ok = 0;
for (const f of FILES) {
  const origPath = `${ORIG_DIR}/${f.original}`;
  let buf;
  try {
    await access(origPath);
    buf = await readFile(origPath);
    console.log(`Using existing original ${origPath}`);
  } catch {
    try {
      const res = await fetch(f.url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      buf = Buffer.from(await res.arrayBuffer());
      console.log(`Downloaded ${f.url} (${buf.length} bytes)`);
    } catch (e) {
      console.warn(`WARNING: could not download ${f.url}: ${e.message}. The site will show a marked placeholder.`);
      continue;
    }
  }
  if (!buf.subarray(0, 8).equals(PNG_SIG)) { console.warn(`WARNING: ${f.original} is not a PNG file; skipped.`); continue; }
  const meta = await sharp(buf).metadata();
  console.log(`  ${f.original}: ${meta.width}x${meta.height}, alpha=${meta.hasAlpha}`);
  await writeFile(origPath, buf);
  await sharp(buf).resize({ width: 512, fit: 'inside', withoutEnlargement: true }).png({ compressionLevel: 9 }).toFile(`${WEB_DIR}/${f.web}`);
  ok++;
}
console.log(`${ok}/${FILES.length} official logo files ready.`);

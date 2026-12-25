// Turns originals in /photos into web-ready WebP under /public/images, keeping subfolders.
// sharp drops metadata by default, so phone GPS locations are not published.
import { mkdir, readdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const files = (await readdir("photos", { recursive: true })).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
for (const file of files) {
  const out = path.join("public/images", file.replace(/\.\w+$/, ".webp"));
  await mkdir(path.dirname(out), { recursive: true });
  const { width, height } = await sharp(path.join("photos", file))
    .rotate()
    .resize({ width: 1600, height: 1600, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 80 })
    .toFile(out);
  console.log(`${out}  ${width}x${height}`);
}

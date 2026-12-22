// Erzeugt aus public/images die WebP-Grössen in public/img (nicht in Git).
import { mkdir, readdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const BREITEN = [160, 320, 640, 1080, 1920];
const QUELLE = "public/images";
const ZIEL = "public/img";

const dateien = (await readdir(QUELLE, { recursive: true })).filter((f) => /\.(jpe?g|png)$/i.test(f));
const zeit = (f) => stat(f).then((s) => s.mtimeMs, () => 0);
let neu = 0;
for (const f of dateien) {
  const von = path.join(QUELLE, f);
  await mkdir(path.dirname(path.join(ZIEL, f)), { recursive: true });
  await Promise.all(
    BREITEN.map(async (w) => {
      const nach = path.join(ZIEL, f.replace(/\.(jpe?g|png)$/i, `-${w}.webp`));
      if ((await zeit(nach)) > (await zeit(von))) return;
      await sharp(von).rotate().resize({ width: w, withoutEnlargement: true }).webp({ quality: 82 }).toFile(nach);
      neu++;
    }),
  );
}
console.log(`Bilder: ${dateien.length} Quellen, ${neu} neu erzeugt`);

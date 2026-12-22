// /images/a/b.jpg + Breite 640 -> /img/a/b-640.webp (siehe scripts/bilder.mjs)
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return src
    .replace(/^\/images\//, "/img/")
    .replace(/\.(jpe?g|png)$/i, `-${width}.webp`);
}

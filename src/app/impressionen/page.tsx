import type { Metadata } from "next";
import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Impressionen – Rückblick vergangener Editionen",
  description:
    "Impressionen und Fotografien aus den letzten Editionen des Lichtkunst Festivals Heidenheim. Ein visueller Rückblick auf Installationen, Mapping und Sound-Performances auf Schloss Hellenstein.",
  alternates: { canonical: "/impressionen" },
  openGraph: {
    title: "Impressionen – Lichtkunst Festival Heidenheim",
    description:
      "Rückblick auf vergangene Editionen: Fotos von Installationen, Künstlern und Performances auf Schloss Hellenstein.",
    url: "/impressionen",
  },
};

const IMAGES: { src: string; alt: string }[] = [
  { src: "/images/lkf-installation-1245.jpg", alt: "Leuchtende Lichtinstallation im Innenhof Schloss Hellenstein – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-83.jpg", alt: "Besucher vor kinetischer Lichtinstallation – Lichtkunst Festival Heidenheim 2024" },
  { src: "/images/lkf-2024-freitag-134.jpg", alt: "Projektion Mapping auf Schlossfassade – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-99.jpg", alt: "Begehbare Lichtspirale aus LEDs – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-freitag-112.jpg", alt: "Audio-reaktive Lichtinstallation bei Nacht – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-57.jpg", alt: "Geometrische Lichtkörper im Schlossinnenhof – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-41.jpg", alt: "Schattenspiel mit bewegten Lichtquellen – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-79.jpg", alt: "Wellenprojektionen auf Wasserfläche – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-freitag-122.jpg", alt: "Hängende Kristallstruktur mit Lichtbrechung – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-130.jpg", alt: "Live-Performance mit Feuer- und Lichteffekten – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-freitag-143.jpg", alt: "UV-Nebel-Installation bei Nacht – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-freitag-153.jpg", alt: "Interaktive Mapping-Installation reagiert auf Bewegung – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-102.jpg", alt: "Vertikale Lichtsäule im Schlosshof – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-samstag-159.jpg", alt: "Rotierende Lichtkörper mit Moire-Effekt – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-2024-freitag-104.jpg", alt: "Stimmreaktive Licht-Installation – Lichtkunst Festival Heidenheim" },
  { src: "/images/lkf-installation-1233.jpg", alt: "Spiegel- und Licht-Installation erzeugt unendliche Räume – Lichtkunst Festival Heidenheim" },
];

export default function ImpressionenPage() {
  return (
    <div className="pt-28 pb-20">
      <BreadcrumbJsonLd
        items={[
          { name: "Start", url: "/" },
          { name: "Impressionen", url: "/impressionen" },
        ]}
      />
      <div className="page-container">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[var(--color-teal)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Rückblick
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              Impressionen
            </h1>
            <p className="text-[var(--color-text-dim)] text-base max-w-2xl">
              Impressionen aus den letzten Editionen des Lichtkunst Festivals —
              ein Rückblick auf das, was Schloss Hellenstein bereits
              erleuchtet hat.
            </p>
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {IMAGES.map((img, i) => (
            <ScrollReveal key={img.src} delay={Math.min(i * 0.04, 0.3)} direction="scale">
              <figure className="group relative aspect-square rounded-2xl overflow-hidden">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  loading={i < 4 ? "eager" : "lazy"}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                <figcaption className="sr-only">{img.alt}</figcaption>
              </figure>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

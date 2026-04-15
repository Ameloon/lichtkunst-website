"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { InstallationCard } from "@/components/InstallationCard";

const CATEGORIES = ["Alle", "Installation", "Mapping", "Kinetisch", "Sound & Licht"];

const INSTALLATIONS = [
  { title: "Lichtgewebe", artist: "Collectif Scale", category: "Installation", image: "/images/lkf-installation-1245.jpg", description: "Ein Netz aus Licht das den Raum zwischen den Mauern spannt." },
  { title: "Prisma", artist: "Studio Drift", category: "Kinetisch", image: "/images/lkf-2024-samstag-83.jpg", description: "Kinetische Lichtstrukturen die auf Bewegung reagieren." },
  { title: "Neonflux", artist: "Ryan P", category: "Mapping", image: "/images/lkf-2024-freitag-134.jpg", description: "Projection Mapping auf der Schlossfassade." },
  { title: "Spirale", artist: "Die Hirschfelds", category: "Installation", image: "/images/lkf-2024-samstag-99.jpg", description: "Begehbare Spirale aus LED-Streifen und Spiegelfolie." },
  { title: "Resonanz", artist: "Anestis & Chris Becker", category: "Sound & Licht", image: "/images/lkf-2024-freitag-112.jpg", description: "Audio-reaktive Lichtinstallation." },
  { title: "Geometria", artist: "Monokrom", category: "Installation", image: "/images/lkf-2024-samstag-57.jpg", description: "Geometrische Lichtkoerper im Innenhof." },
  { title: "Schattenwurf", artist: "Flow", category: "Installation", image: "/images/lkf-2024-samstag-41.jpg", description: "Schattenspiele mit beweglichen Lichtquellen." },
  { title: "Wellenmuster", artist: "Blend", category: "Mapping", image: "/images/lkf-2024-samstag-79.jpg", description: "Algorithmische Wellenmuster auf Wasserflaechen." },
  { title: "Kristallraum", artist: "Quasispaghetti", category: "Kinetisch", image: "/images/lkf-2024-freitag-122.jpg", description: "Haengende Kristallstrukturen brechen Licht." },
  { title: "Feuerlinie", artist: "Baghira Drums", category: "Sound & Licht", image: "/images/lkf-2024-samstag-130.jpg", description: "Live-Percussion mit Feuer- und Lichteffekten." },
  { title: "Nebelskulptur", artist: "Das Maer", category: "Installation", image: "/images/lkf-2024-freitag-143.jpg", description: "Nebelformationen illuminiert durch UV-Licht." },
  { title: "Digitale Aura", artist: "Jonas Fritz", category: "Mapping", image: "/images/lkf-2024-freitag-153.jpg", description: "Interaktives Mapping reagiert auf Koerperbewegungen." },
  { title: "Lichtturm", artist: "Harry Ken", category: "Installation", image: "/images/lkf-2024-samstag-102.jpg", description: "Vertikale Lichtsaeule im Schlosshof." },
  { title: "Photon", artist: "Hegger", category: "Kinetisch", image: "/images/lkf-2024-samstag-159.jpg", description: "Rotierende Lichtkoerper erzeugen Moire-Muster." },
  { title: "Frequenz", artist: "Miss Evoice", category: "Sound & Licht", image: "/images/lkf-2024-freitag-104.jpg", description: "Stimmreaktive Lichtinstallation." },
  { title: "Reflektion", artist: "Riekadelic", category: "Installation", image: "/images/lkf-installation-1233.jpg", description: "Spiegel und Licht erzeugen unendliche Raeume." },
];

export default function ImpressionenPage() {
  const [active, setActive] = useState("Alle");

  const filtered =
    active === "Alle"
      ? INSTALLATIONS
      : INSTALLATIONS.filter((i) => i.category === active);

  return (
    <div className="pt-28 pb-20">
      <div className="page-container">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[var(--color-teal)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Rueckblick
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              Impressionen
            </h1>
            <p className="text-[var(--color-text-dim)] text-base max-w-2xl">
              Impressionen der Installationen aus den letzten Editionen des
              Lichtkunst Festivals. Von Mapping-Projektionen ueber kinetische
              Bauten bis zu Sound & Licht — ein Rueckblick auf das was Schloss
              Hellenstein bereits erleuchtet hat.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-[family-name:var(--font-display)] font-bold tracking-wide uppercase transition-all duration-300 ${
                  active === cat
                    ? "bg-[var(--color-licht)] text-white glow-licht"
                    : "glass text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((installation, i) => (
            <ScrollReveal key={installation.title} delay={i * 0.04} direction="scale">
              <InstallationCard {...installation} />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

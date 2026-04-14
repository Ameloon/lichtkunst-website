"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { InstallationCard } from "@/components/InstallationCard";

const CATEGORIES = ["Alle", "Installation", "Mapping", "Kinetisch", "Sound & Licht"];

const INSTALLATIONS = [
  { title: "Lichtgewebe", artist: "Collectif Scale", category: "Installation", image: "/images/lkf-installation-1245.jpg", description: "Ein Netz aus Licht das den Raum zwischen den Mauern des Schlosses spannt." },
  { title: "Prisma", artist: "Studio Drift", category: "Kinetisch", image: "/images/lkf-2024-samstag-83.jpg", description: "Kinetische Lichtstrukturen die auf Bewegung und Sound reagieren." },
  { title: "Neonflux", artist: "Ryan P", category: "Mapping", image: "/images/lkf-2024-freitag-134.jpg", description: "Projection Mapping auf der Schlossfassade mit generativen Mustern." },
  { title: "Spirale", artist: "Die Hirschfelds", category: "Installation", image: "/images/lkf-2024-samstag-99.jpg", description: "Eine begehbare Spirale aus LED-Streifen und Spiegelfolie." },
  { title: "Resonanz", artist: "Anestis & Chris Becker", category: "Sound & Licht", image: "/images/lkf-2024-freitag-112.jpg", description: "Audio-reaktive Lichtinstallation die auf Umgebungsgeraeusche reagiert." },
  { title: "Geometria", artist: "Monokrom", category: "Installation", image: "/images/lkf-2024-samstag-57.jpg", description: "Geometrische Lichtkoerper die im Innenhof des Schlosses schweben." },
  { title: "Schattenwurf", artist: "Flow", category: "Installation", image: "/images/lkf-2024-samstag-41.jpg", description: "Schattenspiele mit beweglichen Lichtquellen und transparenten Objekten." },
  { title: "Wellenmuster", artist: "Blend", category: "Mapping", image: "/images/lkf-2024-samstag-79.jpg", description: "Algorithmisch generierte Wellenmuster projiziert auf Wasserflaechen." },
  { title: "Kristallraum", artist: "Quasispaghetti", category: "Kinetisch", image: "/images/lkf-2024-freitag-122.jpg", description: "Haengende Kristallstrukturen die Licht in Regenbogenfarben brechen." },
  { title: "Feuerlinie", artist: "Baghira Drums", category: "Sound & Licht", image: "/images/lkf-2024-samstag-130.jpg", description: "Live-Percussion synchronisiert mit Feuer- und Lichteffekten." },
  { title: "Nebelskulptur", artist: "Das Maer", category: "Installation", image: "/images/lkf-2024-freitag-143.jpg", description: "Skulpturale Nebelformationen illuminiert durch farbiges UV-Licht." },
  { title: "Digitale Aura", artist: "Jonas Fritz", category: "Mapping", image: "/images/lkf-2024-freitag-153.jpg", description: "Interaktives Mapping das auf die Koerperbewegungen der Besucher reagiert." },
];

export default function ProgrammPage() {
  const [active, setActive] = useState("Alle");

  const filtered =
    active === "Alle"
      ? INSTALLATIONS
      : INSTALLATIONS.filter((i) => i.category === active);

  return (
    <div className="pt-28 pb-20 px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[var(--color-licht)] font-[family-name:var(--font-display)] text-xs tracking-[0.3em] uppercase mb-4">
              24. April &ndash; 02. Mai 2026
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Programm & Kuenstler
            </h1>
            <p className="text-[var(--color-text-dim)] text-lg max-w-xl mx-auto">
              Ueber 30 Installationen verteilt auf das gesamte Schlossgelaende.
              Entdecke Lichtkunst, Mapping, kinetische Bauten und Sound.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter */}
        <ScrollReveal delay={0.1}>
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-5 py-2 rounded-full text-sm font-[family-name:var(--font-display)] tracking-wide uppercase transition-all duration-300 ${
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
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((installation, i) => (
            <ScrollReveal key={installation.title} delay={i * 0.05} direction="scale">
              <InstallationCard {...installation} />
            </ScrollReveal>
          ))}
        </div>

        {/* Map Section */}
        <ScrollReveal delay={0.2}>
          <div className="mt-24 glass rounded-2xl p-8 md:p-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold mb-4">
                  Festivalgelaende
                </h3>
                <p className="text-[var(--color-text-dim)] text-sm leading-relaxed mb-4">
                  Alle Installationen befinden sich auf dem Gelaende des Schloss
                  Hellenstein. Folge dem ausgeschilderten Rundgang oder entdecke
                  auf eigene Faust.
                </p>
                <div className="flex flex-col gap-2 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-licht)]" />
                    <span className="text-[var(--color-text-dim)]">Installationen</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-teal)]" />
                    <span className="text-[var(--color-text-dim)]">Sound Stages</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--color-gold)]" />
                    <span className="text-[var(--color-text-dim)]">Gastronomie</span>
                  </div>
                </div>
              </div>
              <div className="relative aspect-[4/3] rounded-xl overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-50"
                  style={{ backgroundImage: "url(/images/schloss-drohne.jpg)" }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="px-6 py-3 glass-strong rounded-full text-sm font-[family-name:var(--font-display)] tracking-wide uppercase text-[var(--color-teal)]">
                    Interaktive Map kommt bald
                  </span>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

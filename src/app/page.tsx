import type { Metadata } from "next";
import { ParticleHero } from "@/components/ParticleHero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { ImpressionTile } from "@/components/ImpressionTile";
import { BreadcrumbJsonLd } from "@/components/JsonLd";
import Image from "next/image";

export const metadata: Metadata = {
  title:
    "Lichtkunst Festival Heidenheim 2026 – 24. April bis 02. Mai auf Schloss Hellenstein",
  description:
    "Das Lichtkunst Festival Heidenheim: 9 Tage Installationen, Mapping, Sound und Rave auf Schloss Hellenstein. 24.04. – 02.05.2026. Programm, Tickets, Künstler und mehr.",
  alternates: { canonical: "/" },
};

const PAST_YEARS = [
  "01", "08", "10", "11",
  "14", "16", "18", "19",
  "22", "24", "25", "26",
  "27", "29", "31", "32",
];

const SPONSORS = [
  { name: "Stadtwerke Heidenheim", logo: "/images/stadtwerke-logo.png" },
  { name: "Stadt Heidenheim", logo: "/images/heidenheim-logo.png" },
  { name: "Kreissparkasse Heidenheim", logo: "/images/sponsor-rot-logo.png" },
  { name: "Hartmann", logo: "/images/ph-logo.png" },
];

export default function Home() {
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Start", url: "/" }]} />
      <ParticleHero />

      {/* ─── INTRO — 3 Spalten fett ─── */}
      <section className="py-16">
        <div className="page-container">
          <ScrollReveal>
            <p className="text-[var(--color-licht)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Dich erwartet
            </p>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-6">
            <ScrollReveal delay={0.1}>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-black leading-[1.1]">
                <span className="shimmer-text">Eine Woche Lichtkunst</span> am & im Schloss
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.2}>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-black leading-[1.1]">
                Nationale & internationale <span className="shimmer-text">Künstler*innen</span>
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.3}>
              <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-black leading-[1.1]">
                Musikalische Untermalung auf dem <span className="shimmer-text">gesamten Gelände</span>
              </h2>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ─── DIE LETZTEN JAHRE 4x4 ─── */}
      <section className="pb-12">
        <div className="page-container">
          <ScrollReveal>
            <div className="mb-16">
              <p className="text-[var(--color-teal)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                Highlights
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-5xl font-extrabold">
                Die Letzten Jahre...
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {PAST_YEARS.map((id, i) => (
              <ScrollReveal key={id} delay={Math.min(i * 0.03, 0.3)} direction="scale">
                <ImpressionTile
                  src={`/videos/impressionen/lkf-${id}.mp4`}
                  poster={`/videos/posters/lkf-${id}.jpg`}
                />
              </ScrollReveal>
            ))}
          </div>

        </div>
      </section>

      <div className="section-divider page-container" />

      {/* ─── SPONSOREN ─── */}
      <section className="py-24">
        <div className="page-container text-center">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-display)] text-2xl sm:text-3xl md:text-4xl font-extrabold mb-3 uppercase">
              Danke an unsere Sponsoren
            </h2>
            <p className="font-[family-name:var(--font-display)] text-sm sm:text-base font-bold text-[var(--color-text-dim)] uppercase tracking-wide mb-12">
              Ohne eure Unterstützung wäre das alles nicht möglich!
            </p>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
            {SPONSORS.map((s, i) => (
              <ScrollReveal key={s.name} delay={i * 0.1}>
                <div className="flex flex-col items-center gap-4">
                  <div className="h-28 flex items-center justify-center">
                    <Image
                      src={s.logo}
                      alt={`${s.name} – Sponsor Lichtkunst Festival Heidenheim 2026`}
                      width={300}
                      height={120}
                      className="max-h-24 w-auto object-contain opacity-80 hover:opacity-100 hover:scale-125 transition-all duration-300"
                    />
                  </div>
                  <span className="text-xs text-[var(--color-text-muted)] font-[family-name:var(--font-display)]">
                    {s.name}
                  </span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider page-container" />

      {/* ─── MAP PREVIEW ─── */}
      <section className="py-24">
        <div className="page-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <div>
                <p className="text-[var(--color-gold)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
                  Location
                </p>
                <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl font-extrabold mb-6">
                  Schloss Hellenstein
                </h2>
                <p className="text-[var(--color-text-dim)] leading-relaxed mb-6">
                  Eine Woche lang verwandelt sich das historische Schloss
                  Hellenstein in eine begehbare Lichtkunst-Ausstellung. Vom
                  Innenhof über die Kasematten bis zur Schlossmauer.
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    "Ein verrückter Rundgang durch das gesamte Schloss",
                    "Kunst zum Anfassen — interaktive Installationen",
                    "Für Jung und Alt — ein Erlebnis für alle",
                  ].map((text) => (
                    <div key={text} className="flex items-center gap-3 text-sm">
                      <span className="text-[var(--color-teal)]">&#9670;</span>
                      <span className="text-[var(--color-text-dim)]">{text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-[var(--color-licht)] border-opacity-30">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2635.5!2d10.1536!3d48.6769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4799754e5c3a8e4d%3A0x4b2e7e5b5c0c7b0a!2sSchloss%20Hellenstein!5e0!3m2!1sde!2sde!4v1700000000000!5m2!1sde!2sde"
                  title="Karte Schloss Hellenstein, Heidenheim – Veranstaltungsort Lichtkunst Festival 2026"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) brightness(0.8) contrast(1.2)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <div className="section-divider page-container" />

      {/* ─── CTA ─── */}
      <section className="py-32 text-center">
        <div className="page-container">
          <ScrollReveal>
            <p className="text-[var(--color-licht)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-6">
              Werde Teil des Lichts
            </p>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-4xl md:text-6xl font-extrabold mb-8 max-w-3xl mx-auto leading-tight">
              Das Schloss wartet
              <br />
              <span className="shimmer-text-teal">auf dich.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/tickets"
                className="px-10 py-4 rounded-full bg-[var(--color-licht)] text-white font-[family-name:var(--font-display)] font-bold tracking-wide uppercase text-sm hover:bg-[var(--color-licht-glow)] transition-all duration-300 glow-licht"
              >
                Tickets sichern
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}

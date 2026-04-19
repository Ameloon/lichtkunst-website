import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Mitmachen – Helfer*in, Sponsor oder Künstler werden",
  description:
    "Werde Teil des Lichtkunst Festivals Heidenheim: als Helfer*in, Partner oder Sponsor. Freier Eintritt für Helfer*innen, Sponsorship-Pakete und Netzwerk-Events.",
  alternates: { canonical: "/mitmachen" },
};

interface Role {
  title: string;
  icon: string;
  desc: string;
  details: string[];
  cta: string;
  accent: boolean;
  closed?: boolean;
}

const ROLES: Role[] = [
  {
    title: "Künstler*in",
    icon: "◈",
    desc: "Du arbeitest mit Licht, Mapping, kinetischen Installationen oder Sound?",
    details: [
      "Open Call war bis 20.02.2026",
      "Aufbauzeit ab 21.04.2026",
      "Technik-Support vor Ort",
      "Gage + Unterkunft",
    ],
    cta: "Bewerbung beendet",
    accent: false,
    closed: true,
  },
  {
    title: "Helfer*in",
    icon: "★",
    desc: "Support das Festival und erhalte freien Eintritt. Von Aufbau bis Einlass — wir brauchen dich.",
    details: [
      "Freier/vergünstigter Eintritt",
      "Festival T-Shirt",
      "Getränke & Verpflegung",
      "Flexible Schichten",
    ],
    cta: "Als Helfer*in anmelden",
    accent: false,
  },
  {
    title: "Partner / Sponsor",
    icon: "◆",
    desc: "Unterstütze das Lichtkunst Festival als Sponsor oder Kooperationspartner.",
    details: [
      "Logo-Platzierung vor Ort & online",
      "VIP-Zugang",
      "Individuelle Pakete",
      "Netzwerk-Events",
    ],
    cta: "Kontakt aufnehmen",
    accent: false,
  },
];

export default function MitmachenPage() {
  return (
    <div className="pt-28 pb-20">
      <BreadcrumbJsonLd
        items={[
          { name: "Start", url: "/" },
          { name: "Mitmachen", url: "/mitmachen" },
        ]}
      />
      <div className="page-container">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[var(--color-gold)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Werde Teil des Lichts
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              Mitmachen
            </h1>
            <p className="text-[var(--color-text-dim)] text-base max-w-2xl">
              Das Lichtkunst Festival lebt von seiner Community. Ob als
              Künstler*in, Helfer*in oder Partner — es gibt viele Wege
              mitzumachen.
            </p>
          </div>
        </ScrollReveal>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ROLES.map((r, i) => (
            <ScrollReveal key={r.title} delay={i * 0.1} direction="scale">
              <div
                className={`rounded-2xl p-8 h-full flex flex-col ${
                  r.closed
                    ? "glass opacity-50"
                    : r.accent
                      ? "glass-strong border border-[var(--color-licht)] border-opacity-30"
                      : "glass"
                }`}
              >
                <span className="text-3xl mb-4 text-[var(--color-licht)]">
                  {r.icon}
                </span>
                <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-3">
                  {r.title}
                </h3>
                <p className="text-sm text-[var(--color-text-dim)] leading-relaxed mb-6">
                  {r.desc}
                </p>
                <ul className="flex-1 flex flex-col gap-2 mb-8">
                  {r.details.map((d) => (
                    <li
                      key={d}
                      className="flex items-start gap-2 text-sm text-[var(--color-text-dim)]"
                    >
                      <span className="text-[var(--color-teal)] mt-0.5">&#10003;</span>
                      {d}
                    </li>
                  ))}
                </ul>
                {r.closed ? (
                  <span className="block text-center py-3 rounded-full font-[family-name:var(--font-display)] text-sm font-bold tracking-wide uppercase border border-[var(--color-text-muted)] text-[var(--color-text-muted)] line-through cursor-not-allowed">
                    {r.cta}
                  </span>
                ) : (
                  <a
                    href="/kontakt"
                    className={`block text-center py-3 rounded-full font-[family-name:var(--font-display)] text-sm font-bold tracking-wide uppercase transition-all duration-300 ${
                      r.accent
                        ? "bg-[var(--color-licht)] text-white hover:bg-[var(--color-licht-glow)] glow-licht"
                        : "border border-[var(--color-glass-border)] text-[var(--color-text-dim)] hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
                    }`}
                  >
                    {r.cta}
                  </a>
                )}
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </div>
  );
}

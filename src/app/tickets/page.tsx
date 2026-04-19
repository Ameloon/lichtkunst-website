import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BreadcrumbJsonLd, FaqJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Tickets – Tagestickets, Mehrtagespässe und Rave-Tickets",
  description:
    "Tickets für das Lichtkunst Festival Heidenheim 2026. Kinder frei, Jugendliche 5 EUR, Erwachsene 10 EUR. 2-Fach Ticket 18 EUR, Full Week 25 EUR. Auftakt & Finissage Rave mit Vorverkaufspreisen.",
  alternates: { canonical: "/tickets" },
  openGraph: {
    title: "Tickets Lichtkunst Festival Heidenheim 2026",
    description:
      "Tagestickets ab 0 EUR (Kinder), Mehrtagestickets und Rave-Tickets für Auftakt (25.04) und Finissage (02.05).",
    url: "/tickets",
  },
};

type Price = {
  primary: string;
  secondary?: string;
  label: string;
};

type Ticket = {
  name: string;
  prices: Price[];
  footnote?: string;
  cta: { label: string; href?: string; atDoorOnly?: boolean };
  accent?: boolean;
};

const TICKETS: Ticket[] = [
  {
    name: "Tagestickets Ausstellung",
    prices: [
      { primary: "0\u20AC", label: "Kinder bis 14 Jahre" },
      { primary: "5\u20AC", label: "Jugendliche 14-18 Jahre" },
      { primary: "10\u20AC", label: "Erwachsene ab 18 Jahren" },
    ],
    cta: { label: "Tickets nur an der Abendkasse", atDoorOnly: true },
  },
  {
    name: "Mehrtagestickets Ausstellung",
    prices: [
      { primary: "18\u20AC", label: "2-Fach Ticket" },
      { primary: "25\u20AC*", label: "Full Week" },
    ],
    footnote: "* Full Week: Ausgeschlossen Rave Veranstaltungen",
    cta: { label: "Tickets nur an der Abendkasse", atDoorOnly: true },
  },
  {
    name: "Rave Tickets",
    prices: [
      {
        primary: "18\u20AC",
        secondary: "20\u20AC Abendkasse",
        label: "Auftakt Rave \u00B7 25. April",
      },
      {
        primary: "25\u20AC",
        secondary: "28\u20AC Abendkasse",
        label: "Finissage Rave \u00B7 02. Mai",
      },
    ],
    footnote: "Preise im Vorverkauf \u00B7 Ab 18 Jahren",
    cta: {
      label: "Zum Vorverkauf",
      href: "https://tickets.lichtkunst-festival-heidenheim.de",
    },
    accent: true,
  },
];

const FAQ = [
  {
    q: "Wann findet das Festival statt?",
    a: "24. April bis 02. Mai 2026, täglich ab Einbruch der Dunkelheit bis ca. 23 Uhr.",
  },
  {
    q: "Wo findet das Festival statt?",
    a: "Schloss Hellenstein, 89518 Heidenheim an der Brenz. Parkplätze sind ausgeschildert.",
  },
  {
    q: "Ist das Festival barrierefrei?",
    a: "Wir bemühen uns um größte Barrierefreiheit. Einzelne Bereiche des Schlosses sind jedoch nur über Treppen erreichbar.",
  },
  {
    q: "Gibt es Gastronomie vor Ort?",
    a: "Ja, diverse Food-Stände und eine Bar befinden sich auf dem Festivalgelände.",
  },
  {
    q: "Sind Hunde erlaubt?",
    a: "Hunde sind leider nicht gestattet, da einige Installationen empfindliche Technik beinhalten.",
  },
];

export default function TicketsPage() {
  return (
    <div className="pt-28 pb-20 px-6">
      <BreadcrumbJsonLd
        items={[
          { name: "Start", url: "/" },
          { name: "Tickets", url: "/tickets" },
        ]}
      />
      <FaqJsonLd items={FAQ} />
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <ScrollReveal>
          <div className="text-center mb-16">
            <p className="text-[var(--color-teal)] font-[family-name:var(--font-display)] text-xs tracking-[0.3em] uppercase mb-4">
              Jetzt sichern
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              Tickets
            </h1>
          </div>
        </ScrollReveal>

        {/* Ticket Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6 items-stretch">
          {TICKETS.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1} direction="scale">
              <div
                className={`rounded-2xl p-8 h-full flex flex-col ${
                  t.accent
                    ? "glass-strong border border-[var(--color-licht)] border-opacity-50 glow-licht-pulse"
                    : "glass"
                }`}
              >
                {t.accent && (
                  <span className="self-start px-3 py-1 rounded-full bg-[var(--color-licht)] text-white text-[10px] font-[family-name:var(--font-display)] tracking-[0.15em] uppercase mb-4">
                    Vorverkauf
                  </span>
                )}

                <h3 className="font-[family-name:var(--font-display)] text-xl font-semibold mb-6">
                  {t.name}
                </h3>

                <ul className="flex flex-col gap-4 mb-4">
                  {t.prices.map((p) => (
                    <li
                      key={p.label}
                      className="flex flex-col gap-0.5"
                    >
                      <div className="flex items-baseline gap-2 flex-wrap">
                        <span className="font-[family-name:var(--font-display)] text-2xl font-bold text-white leading-none">
                          {p.primary}
                        </span>
                        {p.secondary && (
                          <span className="text-xs text-[var(--color-text-muted)] font-[family-name:var(--font-display)]">
                            {p.secondary}
                          </span>
                        )}
                      </div>
                      <span className="text-sm text-[var(--color-text-dim)]">
                        {p.label}
                      </span>
                    </li>
                  ))}
                </ul>

                {t.footnote && (
                  <p className="text-[11px] text-[var(--color-text-muted)] leading-relaxed mb-6 italic">
                    {t.footnote}
                  </p>
                )}

                <div className="mt-auto pt-4">
                  {t.cta.atDoorOnly ? (
                    <div
                      className="block text-center py-3 px-4 rounded-full font-[family-name:var(--font-display)] text-xs sm:text-sm font-medium tracking-wide uppercase border border-[var(--color-glass-border)] text-[var(--color-text-dim)] cursor-default"
                      aria-label={t.cta.label}
                    >
                      {t.cta.label}
                    </div>
                  ) : (
                    <a
                      href={t.cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-center py-3 rounded-full font-[family-name:var(--font-display)] text-sm font-medium tracking-wide uppercase transition-all duration-300 bg-[var(--color-licht)] text-white hover:bg-[var(--color-licht-glow)]"
                    >
                      {t.cta.label}
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        {/* Sternschnuppen Ticket - ermäßigt, nur Ausstellungen */}
        <ScrollReveal>
          <div className="glass rounded-xl px-5 py-4 mb-24 border border-[var(--color-glass-border)]">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
              <div className="flex items-baseline gap-3 shrink-0">
                <span className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-licht)] leading-none">
                  5&#8364;
                </span>
                <span className="font-[family-name:var(--font-display)] text-sm font-semibold text-white">
                  Sternschnuppen Ticket
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-[var(--color-text-dim)] leading-relaxed flex-1">
                Ermäßigt für Rentner 65+, Menschen mit Behinderung (Begleitperson frei),
                Förderpass-Nutzer Heidenheim &amp; Asylsuchende · Nachweis an der Abendkasse ·
                <span className="text-[var(--color-text-muted)] italic"> Gilt nur für Ausstellungen, nicht für Raves.</span>
              </p>
            </div>
          </div>
        </ScrollReveal>

        <div className="section-divider" />

        {/* FAQ */}
        <div className="mt-24">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-center mb-12">
              Häufige Fragen
            </h2>
          </ScrollReveal>

          <div className="flex flex-col gap-4">
            {FAQ.map((item, i) => (
              <ScrollReveal key={item.q} delay={i * 0.05}>
                <details className="glass rounded-xl group">
                  <summary className="px-6 py-4 cursor-pointer font-[family-name:var(--font-display)] font-medium text-sm list-none flex items-center justify-between">
                    {item.q}
                    <span className="text-[var(--color-licht)] transition-transform duration-300 group-open:rotate-45 text-lg">
                      +
                    </span>
                  </summary>
                  <div className="px-6 pb-4">
                    <p className="text-sm text-[var(--color-text-dim)] leading-relaxed">
                      {item.a}
                    </p>
                  </div>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

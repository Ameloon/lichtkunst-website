import { ScrollReveal } from "@/components/ScrollReveal";

const TICKETS = [
  {
    name: "Tagesticket",
    price: "15",
    features: [
      "Zugang zu allen Installationen",
      "Freier Rundgang",
      "Musikalische Untermalung",
    ],
    accent: false,
  },
  {
    name: "Festivalpass",
    price: "35",
    features: [
      "Alle 7 Tage Zugang",
      "Alle Installationen",
      "Exklusive Fuehrungen",
      "Priority Einlass",
    ],
    accent: true,
  },
  {
    name: "Familienticket",
    price: "25",
    features: [
      "2 Erwachsene + bis zu 3 Kinder",
      "Tagesticket",
      "Kinder-Workshop Zugang",
    ],
    accent: false,
  },
];

const FAQ = [
  {
    q: "Wann findet das Festival statt?",
    a: "24. April bis 02. Mai 2026, taeglich ab Einbruch der Dunkelheit bis ca. 23 Uhr.",
  },
  {
    q: "Wo findet das Festival statt?",
    a: "Schloss Hellenstein, 89518 Heidenheim an der Brenz. Parkplaetze sind ausgeschildert.",
  },
  {
    q: "Ist das Festival barrierefrei?",
    a: "Wir bemuehen uns um groesste Barrierefreiheit. Einzelne Bereiche des Schlosses sind jedoch nur ueber Treppen erreichbar.",
  },
  {
    q: "Gibt es Gastronomie vor Ort?",
    a: "Ja, diverse Food-Staende und eine Bar befinden sich auf dem Festivalgelaende.",
  },
  {
    q: "Sind Hunde erlaubt?",
    a: "Hunde sind leider nicht gestattet, da einige Installationen empfindliche Technik beinhalten.",
  },
];

export default function TicketsPage() {
  return (
    <div className="pt-28 pb-20 px-6">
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {TICKETS.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 0.1} direction="scale">
              <div
                className={`rounded-2xl p-8 h-full flex flex-col ${
                  t.accent
                    ? "glass-strong border border-[var(--color-licht)] border-opacity-30 glow-licht"
                    : "glass"
                }`}
              >
                {t.accent && (
                  <span className="self-start px-3 py-1 rounded-full bg-[var(--color-licht)] text-white text-[10px] font-[family-name:var(--font-display)] tracking-[0.15em] uppercase mb-4">
                    Empfohlen
                  </span>
                )}
                <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold mb-2">
                  {t.name}
                </h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="font-[family-name:var(--font-display)] text-4xl font-bold">
                    {t.price}
                  </span>
                  <span className="text-[var(--color-text-dim)] text-sm">&euro;</span>
                </div>
                <ul className="flex-1 flex flex-col gap-3 mb-8">
                  {t.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-start gap-2 text-sm text-[var(--color-text-dim)]"
                    >
                      <span className="text-[var(--color-teal)] mt-0.5">&#10003;</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="https://tickets.lichtkunst-festival-heidenheim.de"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center py-3 rounded-full font-[family-name:var(--font-display)] text-sm font-medium tracking-wide uppercase transition-all duration-300 ${
                    t.accent
                      ? "bg-[var(--color-licht)] text-white hover:bg-[var(--color-licht-glow)]"
                      : "border border-[var(--color-glass-border)] text-[var(--color-text-dim)] hover:border-[var(--color-teal)] hover:text-[var(--color-teal)]"
                  }`}
                >
                  Ticket kaufen
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="section-divider" />

        {/* FAQ */}
        <div className="mt-24">
          <ScrollReveal>
            <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold text-center mb-12">
              Haeufige Fragen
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

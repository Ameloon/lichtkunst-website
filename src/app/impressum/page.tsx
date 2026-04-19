import type { Metadata } from "next";
import { ScrollReveal } from "@/components/ScrollReveal";

export const metadata: Metadata = {
  title: "Impressum & Hausordnung",
  description:
    "Impressum und Hausordnung des Lichtkunst Festivals Heidenheim – Whild Stage e.V., Schloss Hellenstein, Heidenheim an der Brenz.",
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: false },
};

export default function ImpressumPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="page-container">
        {/* hidden for SEO breadcrumb */}
        <ScrollReveal>
          <div className="mb-16">
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl font-extrabold mb-6">
              Impressum & Rechtliches
            </h1>
          </div>
        </ScrollReveal>

        <div className="space-y-12">
          {/* Impressum */}
          <ScrollReveal delay={0.1}>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold mb-4">
                Impressum
              </h2>
              <div className="glass rounded-xl p-6 text-[var(--color-text-dim)] text-sm leading-relaxed space-y-2">
                <p className="font-bold text-[var(--color-text)]">Whild Stage e.V.</p>
                <p>Schloss Hellenstein</p>
                <p>89518 Heidenheim an der Brenz</p>
                <p>Deutschland</p>
                <p className="pt-2">E-Mail: kontakt@2takt-festival.de</p>
              </div>
            </section>
          </ScrollReveal>

          {/* Hausordnung */}
          <ScrollReveal delay={0.15}>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold mb-4">
                Hausordnung
              </h2>
              <div className="glass rounded-xl p-6 text-[var(--color-text-dim)] text-sm leading-relaxed space-y-6">

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">1. Einlass, Einlasskontrolle & verbotene Gegenstände</h3>
                  <p>Der Einlass ist Personen ab 18 Jahren erlaubt. Ein gültiger Lichtbildausweis ist mitzuführen. Die Sicherheitskontrolle umfasst Taschen- und Kleidungskontrolle, der die Besucher mit Betreten des Geländes zustimmen.</p>
                  <p className="mt-2">Der Veranstalter kann den Einlass aus wichtigem Grund verweigern, z.B. bei verbotenen Gegenständen, sichtbarer Berauschung, Drogeneinfluss oder diskriminierendem Verhalten. Bei Verstoß verfällt die Eintrittskarte ersatzlos.</p>
                  <p className="mt-2"><span className="text-[var(--color-licht)]">Verboten:</span> Glasbehälter, Kanister, harte Verpackungen, Kühlboxen, Fackeln, Pyrotechnik, Wunderkerzen, Waffen und gefährliche Gegenstände.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">2. Hausrecht & Verhaltensregeln</h3>
                  <p>Das Hausrecht wird vom Veranstalter sowie seinem Ordnungs- und Sicherheitspersonal ausgeübt. Anweisungen des Personals ist Folge zu leisten.</p>
                  <p className="mt-2"><span className="text-[var(--color-licht)]">Verboten:</span> Gegenstände auf Bühne/Personen werfen, Aufbauten erklettern, außerhalb der Toiletten urinieren, Sachbeschädigung, Rauchen auf Waldwegen, Feuer machen, unerlaubter Handel, Betreten gesperrter Bereiche, Toiletten verschmutzt hinterlassen.</p>
                  <p className="mt-2 text-[var(--color-text)]">Rassistische, sexistische, homophobe und andere Belästigungen werden nicht geduldet. Gäste werden ermutigt, Vorfälle dem Sicherheitspersonal zu melden.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">3. Lautstärke & Gehörschutz</h3>
                  <p>Festivals beinhalten hohe Lautstärken mit Risiko für Gehörschäden. Es wird dringend empfohlen, Ohrstöpsel zu verwenden — insbesondere in der Nähe von Lautsprechern.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">4. Bildrechte & Aufnahmen</h3>
                  <p>Der Veranstalter darf Besucher ohne Vergütung fotografieren/filmen und das Material für Werbezwecke nutzen. Urheberrechtlich geschützte Aufführungen sind zu respektieren. Drohnen sind verboten.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">5. Tiere</h3>
                  <p>Die Mitnahme von Haustieren ist während des Festivals untersagt (Menschenmenge und Lärmbelastung).</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">6. Ticketweiterverkauf</h3>
                  <p>Tickets sind nur für den privaten Gebrauch. Gewerblicher Weiterverkauf ist untersagt. Für Tickets von Drittanbietern wird keine Haftung übernommen.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">7. Barrierefreiheit</h3>
                  <p>Unser Veranstaltungsgelände ist leider nicht ebenerdig und somit nicht barrierefrei.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">8. Notausgänge</h3>
                  <p>Fluchtwege, Rettungswege und Entfluchtungsbereiche sind gekennzeichnet. Sämtliche Wege dorthin sind permanent freizuhalten.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">9. Fundsachen</h3>
                  <p>Fundgegenstände bitte am Eingang melden. Anfragen nach dem Festival an: kontakt@2takt-festival.de</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">10. Rauchverbot</h3>
                  <p>31. März bis 31. Oktober: Rauchen in Waldbereichen verboten (ForstBW). In offenen Bereichen ist Rauchen mit ordnungsgemäßer Entsorgung gestattet.</p>
                </div>

              </div>
            </section>
          </ScrollReveal>

          {/* AGB */}
          <ScrollReveal delay={0.2}>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold mb-4">
                Allgemeine Geschäftsbedingungen
              </h2>
              <div className="glass rounded-xl p-6 text-[var(--color-text-dim)] text-sm leading-relaxed">
                <p>Die AGB werden in Kürze veröffentlicht.</p>
              </div>
            </section>
          </ScrollReveal>

        </div>
      </div>
    </div>
  );
}

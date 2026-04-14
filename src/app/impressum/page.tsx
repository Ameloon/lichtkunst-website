import { ScrollReveal } from "@/components/ScrollReveal";

export default function ImpressumPage() {
  return (
    <div className="pt-28 pb-20">
      <div className="page-container">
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
                <p>Telefon: +49 1768 700 32 73</p>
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
                  <h3 className="font-bold text-[var(--color-text)] mb-2">1. Einlass, Einlasskontrolle & verbotene Gegenstaende</h3>
                  <p>Der Einlass ist Personen ab 18 Jahren erlaubt. Ein gueltiger Lichtbildausweis ist mitzufuehren. Die Sicherheitskontrolle umfasst Taschen- und Kleidungskontrolle, der die Besucher mit Betreten des Gelaendes zustimmen.</p>
                  <p className="mt-2">Der Veranstalter kann den Einlass aus wichtigem Grund verweigern, z.B. bei verbotenen Gegenstaenden, sichtbarer Berauschung, Drogeneinfluss oder diskriminierendem Verhalten. Bei Verstoss verfaellt die Eintrittskarte ersatzlos.</p>
                  <p className="mt-2"><span className="text-[var(--color-licht)]">Verboten:</span> Glasbehaelter, Kanister, harte Verpackungen, Kuehlboxen, Fackeln, Pyrotechnik, Wunderkerzen, Waffen und gefaehrliche Gegenstaende.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">2. Hausrecht & Verhaltensregeln</h3>
                  <p>Das Hausrecht wird vom Veranstalter sowie seinem Ordnungs- und Sicherheitspersonal ausgeuebt. Anweisungen des Personals ist Folge zu leisten.</p>
                  <p className="mt-2"><span className="text-[var(--color-licht)]">Verboten:</span> Gegenstaende auf Buehne/Personen werfen, Aufbauten erklettern, ausserhalb der Toiletten urinieren, Sachbeschaedigung, Rauchen auf Waldwegen, Feuer machen, unerlaubter Handel, Betreten gesperrter Bereiche, Toiletten verschmutzt hinterlassen.</p>
                  <p className="mt-2 text-[var(--color-text)]">Rassistische, sexistische, homophobe und andere Belaestigungen werden nicht geduldet. Gaeste werden ermutigt, Vorfaelle dem Sicherheitspersonal zu melden.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">3. Lautstaerke & Gehoerschutz</h3>
                  <p>Festivals beinhalten hohe Lautstaerken mit Risiko fuer Gehoerschaeden. Es wird dringend empfohlen, Ohrstoepsel zu verwenden — insbesondere in der Naehe von Lautsprechern.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">4. Bildrechte & Aufnahmen</h3>
                  <p>Der Veranstalter darf Besucher ohne Verguetung fotografieren/filmen und das Material fuer Werbezwecke nutzen. Urheberrechtlich geschuetzte Auffuehrungen sind zu respektieren. Drohnen sind verboten.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">5. Tiere</h3>
                  <p>Die Mitnahme von Haustieren ist waehrend des Festivals untersagt (Menschenmenge und Laermbelastung).</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">6. Ticketweiterverkauf</h3>
                  <p>Tickets sind nur fuer den privaten Gebrauch. Gewerblicher Weiterverkauf ist untersagt. Fuer Tickets von Drittanbietern wird keine Haftung uebernommen.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">7. Barrierefreiheit</h3>
                  <p>Unser Veranstaltungsgelaende ist leider nicht ebenerdig und somit nicht barrierefrei.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">8. Notausgaenge</h3>
                  <p>Fluchtwege, Rettungswege und Entfluchtungsbereiche sind gekennzeichnet. Saemtliche Wege dorthin sind permanent freizuhalten.</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">9. Fundsachen</h3>
                  <p>Fundgegenstaende bitte am Eingang melden. Anfragen nach dem Festival an: kontakt@2takt-festival.de</p>
                </div>

                <div>
                  <h3 className="font-bold text-[var(--color-text)] mb-2">10. Rauchverbot</h3>
                  <p>31. Maerz bis 31. Oktober: Rauchen in Waldbereichen verboten (ForstBW). In offenen Bereichen ist Rauchen mit ordnungsgemaesser Entsorgung gestattet.</p>
                </div>

              </div>
            </section>
          </ScrollReveal>

          {/* AGB */}
          <ScrollReveal delay={0.2}>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold mb-4">
                Allgemeine Geschaeftsbedingungen
              </h2>
              <div className="glass rounded-xl p-6 text-[var(--color-text-dim)] text-sm leading-relaxed">
                <p>Die AGB werden in Kuerze veroeffentlicht.</p>
              </div>
            </section>
          </ScrollReveal>

          {/* Website */}
          <ScrollReveal delay={0.25}>
            <section>
              <h2 className="font-[family-name:var(--font-display)] text-xl font-extrabold mb-4">
                Website
              </h2>
              <div className="glass rounded-xl p-6 text-[var(--color-text-dim)] text-sm leading-relaxed">
                <p>
                  Website-Redesign von{" "}
                  <span className="text-[var(--color-licht)]">Gregory Hedrich</span>{" "}
                  &mdash; Motion Designer & Kuenstler
                </p>
              </div>
            </section>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

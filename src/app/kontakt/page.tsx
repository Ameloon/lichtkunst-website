"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function KontaktPage() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="pt-28 pb-20">
      <div className="page-container">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-[var(--color-teal)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Schreib uns
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              Kontakt
            </h1>
            <p className="text-[var(--color-text-dim)] text-base max-w-2xl leading-relaxed">
              Moechtest du bei uns mitmachen, hast du Feedback fuer uns, gibt es
              Probleme mit deiner Bestellung oder willst du einfach mal{" "}
              <span className="text-white font-bold">Hallo</span> sagen? Dann
              bist du hier genau richtig.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Formular */}
          <ScrollReveal delay={0.1}>
            <div>
              {submitted ? (
                <div className="glass rounded-2xl p-12 text-center">
                  <span className="text-4xl mb-4 block">&#10003;</span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold mb-3">
                    Nachricht gesendet!
                  </h3>
                  <p className="text-[var(--color-text-dim)]">
                    Wir melden uns so schnell wie moeglich bei dir.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setSubmitted(true);
                  }}
                  className="flex flex-col gap-6"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-dim)]">
                        Dein Name
                      </label>
                      <input
                        type="text"
                        required
                        className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 placeholder:text-[var(--color-text-muted)]"
                        placeholder="Max Mustermann"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-dim)]">
                        Deine E-Mail-Adresse
                      </label>
                      <input
                        type="email"
                        required
                        className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 placeholder:text-[var(--color-text-muted)]"
                        placeholder="max@beispiel.de"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-dim)]">
                      Betreff
                    </label>
                    <input
                      type="text"
                      required
                      className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 placeholder:text-[var(--color-text-muted)]"
                      placeholder="Worum geht's?"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-dim)]">
                      Deine Nachricht
                    </label>
                    <textarea
                      rows={6}
                      className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 resize-y placeholder:text-[var(--color-text-muted)]"
                      placeholder="Schreib uns..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="self-start px-10 py-4 rounded-full bg-[var(--color-teal)] text-white font-[family-name:var(--font-display)] font-bold tracking-wide uppercase text-sm hover:bg-[var(--color-teal-glow)] transition-all duration-300 glow-teal"
                  >
                    Senden
                  </button>
                </form>
              )}
            </div>
          </ScrollReveal>

          {/* Kontakt-Info Sidebar */}
          <ScrollReveal delay={0.2}>
            <div className="flex flex-col gap-8">
              <div className="glass rounded-2xl p-8">
                <h3 className="font-[family-name:var(--font-display)] font-extrabold text-lg mb-4">
                  Direkt erreichen
                </h3>
                <div className="flex flex-col gap-4">
                  <div>
                    <p className="text-xs font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
                      E-Mail
                    </p>
                    <a
                      href="mailto:kontakt@2takt-festival.de"
                      className="text-[var(--color-teal)] hover:underline text-sm"
                    >
                      kontakt@2takt-festival.de
                    </a>
                  </div>
                  <div>
                    <p className="text-xs font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-muted)] mb-1">
                      Telefon
                    </p>
                    <a
                      href="tel:+4917687003273"
                      className="text-[var(--color-text-dim)] hover:text-white text-sm transition-colors"
                    >
                      +49 1768 700 32 73
                    </a>
                  </div>
                </div>
              </div>

              <div className="glass rounded-2xl p-8">
                <h3 className="font-[family-name:var(--font-display)] font-extrabold text-lg mb-4">
                  Veranstalter
                </h3>
                <div className="text-sm text-[var(--color-text-dim)] leading-relaxed">
                  <p className="font-bold text-[var(--color-text)]">
                    Whild Stage e.V.
                  </p>
                  <p>Schloss Hellenstein</p>
                  <p>89518 Heidenheim an der Brenz</p>
                  <p>Deutschland</p>
                </div>
              </div>

            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

const FORM_ENDPOINT =
  "https://formsubmit.co/ajax/kontakt@2takt-festival.de";

type Status = "idle" | "loading" | "success" | "error";

export default function KontaktClient() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          subject: data.get("subject"),
          message: data.get("message"),
          _subject: `Neue Nachricht von ${data.get("name")} – Lichtkunst Festival`,
          _template: "table",
          _captcha: "false",
        }),
      });

      if (!response.ok) throw new Error("Netzwerk-Fehler beim Senden.");
      const json = await response.json();
      if (json.success === "true" || json.success === true) {
        setStatus("success");
        form.reset();
      } else {
        throw new Error(json.message || "Unbekannter Fehler.");
      }
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : "Fehler beim Senden.");
      setStatus("error");
    }
  };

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
              Möchtest du bei uns mitmachen, hast du Feedback für uns, gibt es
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
              {status === "success" ? (
                <div className="glass rounded-2xl p-12 text-center">
                  <span className="text-4xl mb-4 block">&#10003;</span>
                  <h3 className="font-[family-name:var(--font-display)] text-2xl font-extrabold mb-3">
                    Nachricht gesendet!
                  </h3>
                  <p className="text-[var(--color-text-dim)]">
                    Wir melden uns so schnell wie möglich bei dir.
                  </p>
                  <button
                    onClick={() => setStatus("idle")}
                    className="mt-6 text-sm text-[var(--color-teal)] hover:underline"
                  >
                    Weitere Nachricht senden
                  </button>
                </div>
              ) : (
                <form onSubmit={onSubmit} className="flex flex-col gap-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-dim)]">
                        Dein Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        disabled={status === "loading"}
                        className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 placeholder:text-[var(--color-text-muted)] disabled:opacity-50"
                        placeholder="Max Mustermann"
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-dim)]">
                        Deine E-Mail-Adresse
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        disabled={status === "loading"}
                        className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 placeholder:text-[var(--color-text-muted)] disabled:opacity-50"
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
                      name="subject"
                      required
                      disabled={status === "loading"}
                      className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 placeholder:text-[var(--color-text-muted)] disabled:opacity-50"
                      placeholder="Worum geht's?"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-[var(--color-text-dim)]">
                      Deine Nachricht
                    </label>
                    <textarea
                      name="message"
                      rows={6}
                      required
                      disabled={status === "loading"}
                      className="bg-transparent border border-[var(--color-glass-border)] rounded-xl px-5 py-3.5 text-[var(--color-text)] focus:border-[var(--color-teal)] focus:outline-none transition-colors duration-300 resize-y placeholder:text-[var(--color-text-muted)] disabled:opacity-50"
                      placeholder="Schreib uns..."
                    />
                  </div>

                  {/* Honeypot */}
                  <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" />

                  {status === "error" && (
                    <div className="text-sm text-[var(--color-licht)] bg-[var(--color-licht)]/10 border border-[var(--color-licht)]/30 rounded-xl px-4 py-3">
                      Senden fehlgeschlagen: {errorMsg} &middot; Du kannst uns
                      direkt unter{" "}
                      <a
                        href="mailto:kontakt@2takt-festival.de"
                        className="underline"
                      >
                        kontakt@2takt-festival.de
                      </a>{" "}
                      schreiben.
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="self-start px-10 py-4 rounded-full bg-[var(--color-teal)] text-white font-[family-name:var(--font-display)] font-bold tracking-wide uppercase text-sm hover:bg-[var(--color-teal-glow)] transition-all duration-300 glow-teal disabled:opacity-60 disabled:cursor-wait"
                  >
                    {status === "loading" ? "Wird gesendet..." : "Senden"}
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

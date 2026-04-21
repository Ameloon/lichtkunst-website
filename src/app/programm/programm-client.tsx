"use client";

import { useState } from "react";
import Image from "next/image";
import { ScrollReveal } from "@/components/ScrollReveal";

interface ProgramItem {
  time: string;
  title: string;
  location?: string;
  highlight?: boolean;
}

interface Day {
  date: string;
  weekday: string;
  title: string;
  subtitle?: string;
  opening: string;
  ticket: string;
  image: string;
  program: ProgramItem[];
  lineup?: { stage: string; artists: string }[];
  extra?: string;
  noExhibition?: boolean;
}

const DAYS: Day[] = [
  {
    date: "24. April",
    weekday: "Freitag",
    title: "Vernissage",
    opening: "19 &ndash; 24 Uhr",
    ticket: "Tickets an der Abendkasse",
    image: "/images/programm/freitag-24-april.jpg",
    program: [
      { time: "19:00 &ndash; 22:00", title: "Moritz Langmaier Trio", location: "Jazz" },
      { time: "19:30 &ndash; 20:15", title: "Ansprache OB Salomo & 2Takt Kollektiv" },
      { time: "21:00 &ndash; 21:30", title: "KOLLAGE KOLLECTIV", highlight: true },
      { time: "21:00", title: "Führung", location: "Treffpunkt vor der Schlosskirche" },
    ],
  },
  {
    date: "25. April",
    weekday: "Samstag",
    title: "Auftakt",
    subtitle: "Auftakt Rave",
    opening: "20 &ndash; 05 Uhr",
    ticket: "18 EUR VVK / AK 20 EUR (Ab 18 Jahren, kein Muttizettel!)",
    image: "/images/programm/samstag-25-april.jpg",
    noExhibition: true,
    program: [],
    extra: "2 Indoor Floors",
    lineup: [
      { stage: "Marstall", artists: "DUMB `N BASS / VINNI5K / LORAW" },
      { stage: "Schlosskirche", artists: "AMIE HOLD / SEXY SECCO SUNDAY / SAND J" },
    ],
  },
  {
    date: "26. April",
    weekday: "Sonntag",
    title: "Regulär",
    opening: "18 &ndash; 24 Uhr",
    ticket: "Tickets an der Abendkasse",
    image: "/images/programm/sonntag-26-april.jpg",
    program: [
      { time: "20:00", title: "ObsydiAan Crew Dance Performance" },
      { time: "20:30 &ndash; 22:30", title: "Duo Chat Noir", location: "Brunnengarten", highlight: true },
      { time: "ca. 21:00", title: "Tanzperformance", location: "Obervogteisaal" },
      { time: "21:00", title: "Führung", location: "Treffpunkt vor der Schlosskirche" },
    ],
  },
  {
    date: "27. April",
    weekday: "Montag",
    title: "Regulär",
    opening: "18 &ndash; 24 Uhr",
    ticket: "Tickets am Eingang",
    image: "/images/programm/montag-27-april.jpg",
    program: [
      { time: "ca. 21:00", title: "Live Synth & Piano Jam", location: "Marstall" },
      { time: "21:00", title: "Führung", location: "Treffpunkt vor der Schlosskirche" },
    ],
  },
  {
    date: "28. April",
    weekday: "Dienstag",
    title: "Regulär",
    opening: "18 &ndash; 24 Uhr",
    ticket: "Tickets am Eingang",
    image: "/images/programm/dienstag-28-april.jpg",
    program: [
      { time: "21:00", title: "Führung", location: "Treffpunkt vor der Schlosskirche" },
      { time: "ca. 21:00", title: "Live Synth & Piano Jam", location: "Marstall" },
    ],
  },
  {
    date: "29. April",
    weekday: "Mittwoch",
    title: "Regulär",
    opening: "18 &ndash; 24 Uhr",
    ticket: "Tickets am Eingang",
    image: "/images/programm/mittwoch-29-april.jpg",
    program: [
      { time: "21:00", title: "Führung", location: "Treffpunkt vor der Schlosskirche" },
      { time: "ca. 21:00", title: "Live Synth & Piano Jam", location: "Marstall" },
    ],
  },
  {
    date: "30. April",
    weekday: "Donnerstag",
    title: "Red Hot `n Blues",
    opening: "18 &ndash; 24 Uhr",
    ticket: "Tickets am Eingang",
    image: "/images/programm/donnerstag-30-april.jpg",
    program: [
      { time: "18:30 &ndash; 22:30", title: "RED HOT `N BLUES", highlight: true },
      { time: "20:30 &ndash; 21:00", title: "Tanzperformance", location: "Obervogteisaal" },
      { time: "21:00", title: "Führung", location: "Treffpunkt vor der Schlosskirche" },
    ],
  },
  {
    date: "01. Mai",
    weekday: "Freitag",
    title: "Familientag",
    opening: "12 &ndash; 24 Uhr",
    ticket: "Tickets am Eingang",
    image: "/images/programm/freitag-01-mai.jpg",
    program: [
      { time: "ganztägig", title: "Dragon Skydancer", location: "Schlossgelände" },
      { time: "14:00 &ndash; 15:00", title: "Führung mit Kuno", location: "Treffpunkt vor der Schlosskirche" },
      { time: "14:00 &ndash; 17:30", title: "Kaffee und Kuchen", location: "Schlossinnenhof" },
      { time: "15:00 &ndash; 20:00", title: "Windlichter Basteln – Share your light", location: "vor dem Marstall" },
      { time: "15:30 &ndash; 17:00", title: "Antoniuk live", location: "Brunnengarten" },
      { time: "15:00 &ndash; 18:00", title: "Schwarzlicht Schminken", location: "vor dem Marstall" },
      { time: "17:00 &ndash; 18:00", title: "Führung mit Kuno", location: "Treffpunkt vor der Schlosskirche" },
      { time: "18:00 &ndash; 20:00", title: "Kinder Schwarzlicht Disko", location: "Marstall", highlight: true },
      { time: "19:30 &ndash; 22:30", title: "IKARUS live", location: "Brunnengarten", highlight: true },
      { time: "20:00 &ndash; 21:00", title: "Ballonglühen", location: "vor der Schlosskirche" },
      { time: "21:00 &ndash; 21:30", title: "Führung", location: "Treffpunkt vor der Schlosskirche" },
      { time: "21:00 &ndash; 23:00", title: "UV Seifenblasen Sandtogether e.V.", location: "Schlossinnenhof" },
      { time: "21:00 &ndash; 21:30", title: "Pimento", location: "im Innenhof" },
    ],
  },
  {
    date: "02. Mai",
    weekday: "Samstag",
    title: "Rave",
    opening: "19 &ndash; 05 Uhr",
    ticket: "25 EUR VVK / 28 EUR Abendkasse (Ab 18 Jahren, kein Muttizettel!)",
    image: "/images/programm/samstag-02-mai.jpg",
    noExhibition: true,
    program: [],
    extra: "2 Floors indoor / 1 Floor outdoor",
    lineup: [
      { stage: "Rittersaal", artists: "YANNEK MAUNZ B2B JONAS FRITZ / KONFUSIA" },
      { stage: "Marstall", artists: "ZINI / ELOISA / QUASISPAGHETTI" },
      { stage: "Schlosskirche", artists: "DANIEL PFISTERER / SUAY AENNA / ROB" },
    ],
  },
];

export default function ProgrammClient() {
  const [activeDay, setActiveDay] = useState(0);
  const day = DAYS[activeDay];

  return (
    <div className="pt-28 pb-20">
      <div className="page-container">
        {/* Header */}
        <ScrollReveal>
          <div className="mb-12">
            <p className="text-[var(--color-licht)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              24. April &ndash; 02. Mai 2026
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6">
              Programm
            </h1>
            <p className="text-[var(--color-text-dim)] text-base max-w-2xl">
              Neun Tage Lichtkunst, Musik, Performance und Rave auf dem Schloss
              Hellenstein. Wähle einen Tag um das Programm zu sehen.
            </p>
          </div>
        </ScrollReveal>

        {/* Day Tabs */}
        <ScrollReveal delay={0.1}>
          <div className="flex gap-2 overflow-x-auto pb-4 mb-8 -mx-6 px-6 snap-x snap-mandatory">
            {DAYS.map((d, i) => (
              <button
                key={d.date}
                onClick={() => setActiveDay(i)}
                className={`shrink-0 snap-start px-5 py-3 rounded-2xl font-[family-name:var(--font-display)] text-left transition-all duration-300 ${
                  activeDay === i
                    ? "bg-[var(--color-licht)] text-white glow-licht"
                    : "glass text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
                }`}
              >
                <div className="text-xs font-bold tracking-[0.15em] uppercase opacity-70">
                  {d.weekday}
                </div>
                <div className="text-sm font-bold whitespace-nowrap">
                  {d.date}
                </div>
                <div className={`text-xs mt-0.5 ${activeDay === i ? "text-white/80" : "text-[var(--color-licht)]"}`}>
                  {d.title}
                </div>
              </button>
            ))}
          </div>
        </ScrollReveal>

        {/* Day Content */}
        <ScrollReveal key={activeDay} delay={0.1}>
          <div className="glass-strong rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-[minmax(320px,1fr)_1.5fr]">
            {/* Day Image */}
            <div className="relative w-full aspect-[4/5] lg:aspect-auto lg:min-h-full bg-black/40">
              <Image
                src={day.image}
                alt={`${day.weekday} ${day.date} – ${day.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
                priority={activeDay === 0}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-black/30 pointer-events-none" />
            </div>

            {/* Day Content */}
            <div className="p-8 sm:p-12">
            {/* Day Header */}
            <div className="mb-8 pb-8 border-b border-white/5">
              <p className="text-[var(--color-text-dim)] text-sm font-[family-name:var(--font-display)] font-bold tracking-wide uppercase mb-2">
                {day.weekday}
              </p>
              <h2 className="font-[family-name:var(--font-display)] text-3xl sm:text-5xl md:text-6xl font-extrabold mb-2">
                <span className="text-white">{day.date}</span>
              </h2>
              <h3 className="font-[family-name:var(--font-display)] text-2xl sm:text-4xl md:text-5xl font-extrabold italic text-[var(--color-licht)]">
                {day.title}
              </h3>
            </div>

            {/* Opening */}
            <div className="mb-8">
              {day.noExhibition ? (
                <p className="text-[var(--color-gold)] font-[family-name:var(--font-display)] font-bold uppercase tracking-wide text-lg">
                  Heute keine reguläre Ausstellung!
                </p>
              ) : (
                <>
                  <p className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase text-[var(--color-licht)] mb-2">
                    Reguläre Ausstellung
                  </p>
                  <p
                    className="text-xl sm:text-2xl font-[family-name:var(--font-display)] font-extrabold mb-1"
                    dangerouslySetInnerHTML={{ __html: day.opening }}
                  />
                  <p className="text-[var(--color-text-dim)] text-sm">{day.ticket}</p>
                </>
              )}
            </div>

            {/* Rave/Event Info */}
            {day.noExhibition && (
              <div className="mb-8">
                <p className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase text-[var(--color-licht)] mb-3">
                  {day.subtitle || day.title}
                </p>
                <p
                  className="text-xl sm:text-2xl font-[family-name:var(--font-display)] font-extrabold mb-1"
                  dangerouslySetInnerHTML={{ __html: day.opening }}
                />
                <p className="text-[var(--color-text-dim)] text-sm mb-1">{day.ticket}</p>
                {day.extra && (
                  <p className="text-[var(--color-teal)] text-sm font-bold">{day.extra}</p>
                )}
              </div>
            )}

            {/* Program */}
            {day.program.length > 0 && (
              <div className="mb-8">
                <h4 className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase text-[var(--color-licht)] mb-4">
                  Programm
                </h4>
                <div className="flex flex-col gap-3">
                  {day.program.map((item, i) => (
                    <div
                      key={i}
                      className={`grid grid-cols-[120px_1fr] sm:grid-cols-[180px_1fr] gap-4 py-3 border-b border-white/5 last:border-0 ${
                        item.highlight ? "text-white" : ""
                      }`}
                    >
                      <div
                        className="text-sm sm:text-base font-[family-name:var(--font-display)] font-bold text-[var(--color-text-dim)]"
                        dangerouslySetInnerHTML={{ __html: item.time }}
                      />
                      <div>
                        <p
                          className={`font-[family-name:var(--font-display)] font-extrabold text-base sm:text-lg ${
                            item.highlight ? "text-[var(--color-licht)]" : "text-white"
                          }`}
                        >
                          {item.title}
                        </p>
                        {item.location && (
                          <p className="text-sm text-[var(--color-text-dim)]">
                            {item.location}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Lineup */}
            {day.lineup && (
              <div>
                <h4 className="font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase text-[var(--color-licht)] mb-4">
                  Lineup
                </h4>
                <div className="flex flex-col gap-4">
                  {day.lineup.map((l, i) => (
                    <div key={i}>
                      <p className="font-[family-name:var(--font-display)] font-extrabold text-[var(--color-teal)] uppercase tracking-wide text-sm mb-1">
                        {l.stage}
                      </p>
                      <p className="font-[family-name:var(--font-display)] font-bold text-white text-base sm:text-lg">
                        {l.artists}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

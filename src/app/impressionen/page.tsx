"use client";

import { useState } from "react";
import { ScrollReveal } from "@/components/ScrollReveal";

const ALL_IMAGES = [
  "/images/lkf-2024-samstag-83.jpg",
  "/images/lkf-2024-freitag-134.jpg",
  "/images/lkf-2024-samstag-99.jpg",
  "/images/lkf-2024-freitag-112.jpg",
  "/images/lkf-2024-samstag-57.jpg",
  "/images/lkf-2024-samstag-41.jpg",
  "/images/lkf-2024-samstag-79.jpg",
  "/images/lkf-2024-freitag-122.jpg",
  "/images/lkf-2024-samstag-130.jpg",
  "/images/lkf-2024-freitag-143.jpg",
  "/images/lkf-2024-freitag-153.jpg",
  "/images/lkf-installation-1245.jpg",
  "/images/lkf-installation-1233.jpg",
  "/images/lkf-installation-0695.jpg",
  "/images/lkf-2024-samstag-102.jpg",
  "/images/lkf-2024-samstag-159.jpg",
  "/images/lkf-2024-freitag-104.jpg",
  "/images/schloss-hellenstein-nacht.jpg",
  "/images/schloss-drohne.jpg",
];

export default function ImpressionenPage() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <div className="pt-28 pb-20">
      <div className="page-container">
        <ScrollReveal>
          <div className="mb-16">
            <p className="text-[var(--color-teal)] font-[family-name:var(--font-display)] text-xs font-bold tracking-[0.3em] uppercase mb-4">
              Rueckblick
            </p>
            <h1 className="font-[family-name:var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-extrabold">
              Impressionen
            </h1>
          </div>
        </ScrollReveal>

        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          {ALL_IMAGES.map((img, i) => (
            <ScrollReveal key={img} delay={i * 0.03} direction="scale">
              <div
                className="break-inside-avoid rounded-xl overflow-hidden cursor-pointer group relative"
                onClick={() => setLightbox(img)}
              >
                <img
                  src={img}
                  alt={`Impression ${i + 1}`}
                  className="w-full block transition-transform duration-700 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[var(--color-licht)] opacity-0 group-hover:opacity-10 transition-opacity duration-300" />
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 cursor-pointer"
          onClick={() => setLightbox(null)}
        >
          <img
            src={lightbox}
            alt="Lightbox"
            className="max-w-full max-h-[90vh] object-contain rounded-lg"
          />
          <button
            className="absolute top-6 right-6 text-white text-3xl hover:text-[var(--color-licht)] transition-colors"
            onClick={() => setLightbox(null)}
          >
            &times;
          </button>
        </div>
      )}
    </div>
  );
}

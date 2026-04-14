"use client";

import { useState } from "react";

interface Props {
  title: string;
  artist: string;
  category: string;
  image: string;
  description: string;
}

export function InstallationCard({ title, artist, category, image, description }: Props) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${image})` }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

      {/* Glow on hover */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          hovered ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(205, 84, 155, 0.15) 0%, transparent 70%)",
        }}
      />

      {/* Category Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="px-3 py-1 rounded-full bg-black/80 text-[10px] font-[family-name:var(--font-display)] font-bold tracking-[0.15em] uppercase text-[var(--color-teal)]">
          {category}
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold mb-1 leading-tight group-hover:text-[var(--color-licht)] transition-colors duration-300">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-text-dim)] mb-2">{artist}</p>

        {/* Description - shown on hover */}
        <div
          className={`overflow-hidden transition-all duration-500 ${
            hovered ? "max-h-20 opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </div>
  );
}

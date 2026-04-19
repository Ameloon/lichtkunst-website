"use client";

import { useEffect, useRef } from "react";

interface Props {
  src: string;
  poster: string;
  label?: string;
}

export function ImpressionTile({ src, poster, label }: Props) {
  const ariaLabel =
    label ||
    "Impression vom Lichtkunst Festival Heidenheim – Installation und Mapping auf Schloss Hellenstein";
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const tryPlay = () => {
      el.play().catch(() => {
        // Autoplay blocked — still shows poster
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            tryPlay();
          } else {
            el.pause();
          }
        });
      },
      { rootMargin: "200px 0px", threshold: 0.1 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <figure className="group relative aspect-square rounded-2xl overflow-hidden bg-black/40">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        autoPlay
        preload="metadata"
        aria-label={ariaLabel}
        title={ariaLabel}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
      <figcaption className="sr-only">{ariaLabel}</figcaption>
    </figure>
  );
}

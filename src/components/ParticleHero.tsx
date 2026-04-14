"use client";

import { useEffect, useRef, useCallback } from "react";
import Image from "next/image";
import { useLichtPulse, LichtPulseOverlay } from "@/components/LichtPulse";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  hue: number;
  life: number;
  maxLife: number;
}

export function ParticleHero() {
  const { pulseActive, pulseColor, triggerPulse } = useLichtPulse();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const particlesRef = useRef<Particle[]>([]);
  const rafRef = useRef<number>(0);
  const dprRef = useRef(1);
  const bgImgRef = useRef<HTMLImageElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const videoReadyRef = useRef(false);

  const createParticle = useCallback(
    (w: number, h: number): Particle => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4 - 0.15,
      size: Math.random() * 3 + 0.5,
      baseAlpha: Math.random() * 0.15 + 0.02,
      hue: Math.random() > 0.6 ? 320 : Math.random() > 0.3 ? 175 : 50,
      life: Math.random() * 1000,
      maxLife: 800 + Math.random() * 400,
    }),
    []
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    dprRef.current = Math.min(window.devicePixelRatio || 1, 2);

    // Load background video
    const video = document.createElement("video");
    video.src = "/images/hero-loop.mp4";
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "auto";
    video.oncanplaythrough = () => {
      videoReadyRef.current = true;
      video.play();
    };
    videoRef.current = video;

    // Fallback image while video loads
    const bgImg = new window.Image();
    bgImg.src = "/images/schloss-drohne.jpg";
    bgImg.onload = () => { bgImgRef.current = bgImg; };

    const resize = () => {
      const dpr = dprRef.current;
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(Math.floor((w * h) / 2000), 700);
      particlesRef.current = Array.from({ length: count }, () =>
        createParticle(w, h)
      );
    };

    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
    };

    const onLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
    };

    canvas.addEventListener("mousemove", onMove, { passive: true });
    canvas.addEventListener("mouseleave", onLeave);

    const animate = () => {
      const w = canvas.width / dprRef.current;
      const h = canvas.height / dprRef.current;
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Draw background image very dark
      ctx.fillStyle = "#050508";
      ctx.fillRect(0, 0, w, h);

      // Use video if ready, fallback to image
      const source: CanvasImageSource | null = videoReadyRef.current ? videoRef.current : bgImgRef.current;

      if (source) {
        const srcW = videoReadyRef.current
          ? (source as HTMLVideoElement).videoWidth
          : (source as HTMLImageElement).width;
        const srcH = videoReadyRef.current
          ? (source as HTMLVideoElement).videoHeight
          : (source as HTMLImageElement).height;
        const srcRatio = srcW / srcH;
        const canvasRatio = w / h;
        let drawW, drawH, drawX, drawY;
        if (canvasRatio > srcRatio) {
          drawW = w;
          drawH = w / srcRatio;
          drawX = 0;
          drawY = (h - drawH) / 2;
        } else {
          drawH = h;
          drawW = h * srcRatio;
          drawX = (w - drawW) / 2;
          drawY = 0;
        }

        // Draw dark base
        ctx.globalAlpha = 0.35;
        ctx.drawImage(source, drawX, drawY, drawW, drawH);
        ctx.globalAlpha = 1;

        // Flashlight: bright reveal where cursor is
        if (mx > 0 && my > 0) {
          ctx.save();
          ctx.beginPath();
          const flashRadius = 550;
          ctx.arc(mx, my, flashRadius, 0, Math.PI * 2);
          ctx.clip();

          ctx.globalAlpha = 1.0;
          ctx.drawImage(source, drawX, drawY, drawW, drawH);

          ctx.globalAlpha = 0.5;
          ctx.drawImage(source, drawX, drawY, drawW, drawH);
          ctx.globalAlpha = 1;

          const whiteGrad = ctx.createRadialGradient(mx, my, 0, mx, my, 200);
          whiteGrad.addColorStop(0, "rgba(255, 255, 255, 0.15)");
          whiteGrad.addColorStop(1, "transparent");
          ctx.fillStyle = whiteGrad;
          ctx.fillRect(mx - 200, my - 200, 400, 400);

          const tintGrad = ctx.createRadialGradient(mx, my, 0, mx, my, flashRadius);
          tintGrad.addColorStop(0, "rgba(205, 84, 155, 0.1)");
          tintGrad.addColorStop(0.5, "rgba(11, 180, 170, 0.06)");
          tintGrad.addColorStop(1, "transparent");
          ctx.fillStyle = tintGrad;
          ctx.fillRect(mx - flashRadius, my - flashRadius, flashRadius * 2, flashRadius * 2);

          ctx.restore();
        }
      }

      // Particles
      const particles = particlesRef.current;
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        if (p.life > p.maxLife) {
          Object.assign(p, createParticle(w, h));
          p.life = 0;
        }

        const dx = mx - p.x;
        const dy = my - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const flashRadius = 350;

        let alpha = p.baseAlpha;
        let size = p.size;
        let saturation = 70;
        let lightness = 60;

        if (dist < flashRadius) {
          const proximity = 1 - dist / flashRadius;
          const ease = proximity * proximity * proximity;
          alpha = p.baseAlpha + ease * 1.0;
          size = p.size + ease * 5;
          saturation = 70 + ease * 30;
          lightness = 60 + ease * 30;

          p.vx += (dx / dist) * 0.02 * ease;
          p.vy += (dy / dist) * 0.02 * ease;
        }

        p.vx *= 0.99;
        p.vy *= 0.99;

        const lifeFade =
          p.life < 60
            ? p.life / 60
            : p.life > p.maxLife - 60
              ? (p.maxLife - p.life) / 60
              : 1;

        alpha *= lifeFade;

        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, ${saturation}%, ${lightness}%, ${alpha})`;
        ctx.fill();

        if (alpha > 0.25) {
          ctx.beginPath();
          ctx.arc(p.x, p.y, size * 4, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(${p.hue}, ${saturation}%, ${lightness}%, ${alpha * 0.2})`;
          ctx.fill();
        }
      }

      // Connection lines near cursor
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        const da = Math.sqrt((mx - a.x) ** 2 + (my - a.y) ** 2);
        if (da > 250) continue;

        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const db = Math.sqrt((mx - b.x) ** 2 + (my - b.y) ** 2);
          if (db > 250) continue;

          const d = Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
          if (d < 100) {
            const lineAlpha = (1 - d / 100) * 0.2;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(205, 84, 155, ${lineAlpha})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMove);
      canvas.removeEventListener("mouseleave", onLeave);
      if (videoRef.current) { videoRef.current.pause(); videoRef.current.src = ""; }
    };
  }, [createParticle]);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0"
      />

      <div className="relative z-10 h-full flex flex-col items-center justify-center px-6 text-center">
        {/* Logo as Hero — KLICKBAR mit Lichtpuls */}
        <div
          className="relative mb-8 clickable"
          onClick={triggerPulse}
          style={{ cursor: "pointer" }}
        >
          <Image
            src="/images/logo-square.png"
            alt="Lichtkunst Festival Heidenheim — Klick fuer Lichtpuls!"
            width={500}
            height={500}
            className={`relative z-10 w-[200px] h-[200px] sm:w-[300px] sm:h-[300px] md:w-[400px] md:h-[400px] lg:w-[480px] lg:h-[480px] object-contain drop-shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-transform duration-300 ${
              pulseActive ? "scale-95" : "hover:scale-[1.02]"
            }`}
            priority
          />
          <div
            className={`absolute inset-0 -inset-x-8 -inset-y-8 blur-2xl transition-opacity duration-300 ${
              pulseActive ? "opacity-40" : "opacity-20 animate-pulse-glow"
            }`}
            style={{
              background: "radial-gradient(circle, rgba(205, 84, 155, 0.4) 0%, rgba(11, 180, 170, 0.2) 50%, transparent 70%)",
            }}
          />
        </div>

        {/* Lichtpuls Overlay */}
        <LichtPulseOverlay active={pulseActive} color={pulseColor} />

        {/* Subtitle — eine Zeile */}
        <p className="font-[family-name:var(--font-display)] font-extrabold text-[var(--color-text)] text-xs sm:text-base md:text-lg tracking-[0.05em] sm:tracking-[0.1em] uppercase mb-2 text-center px-4">
          Installationen, Interaktivitaet & Sound
        </p>
        <p className="text-[var(--color-text-dim)] text-sm sm:text-base font-[family-name:var(--font-display)] font-semibold tracking-wide uppercase mb-3">
          auf dem Schloss Hellenstein
        </p>

        {/* Datum */}
        <p className="text-white text-lg sm:text-2xl md:text-4xl font-[family-name:var(--font-display)] font-extrabold tracking-wide mb-6 sm:mb-10">
          24.04. &ndash; 02.05.2026
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="/programm"
            className="px-8 py-3.5 rounded-full bg-[var(--color-licht)] text-white font-[family-name:var(--font-display)] font-bold tracking-wide uppercase text-sm hover:bg-[var(--color-licht-glow)] transition-all duration-300 glow-licht"
          >
            Programm entdecken
          </a>
          <a
            href="/tickets"
            className="px-8 py-3.5 rounded-full border border-[var(--color-teal)] text-[var(--color-teal)] font-[family-name:var(--font-display)] font-bold tracking-wide uppercase text-sm hover:bg-[var(--color-teal)] hover:text-white transition-all duration-300"
          >
            Tickets sichern
          </a>
        </div>
      </div>

      {/* Scroll Indicator — hidden on mobile */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden sm:flex flex-col items-center gap-3 animate-float">
        <span className="text-[var(--color-text-muted)] text-[10px] tracking-[0.3em] uppercase font-[family-name:var(--font-display)] font-bold">
          Entdecken
        </span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="text-[var(--color-licht)]">
          <path d="M7.29 23.71a1 1 0 001.42 0l6.36-6.36a1 1 0 00-1.42-1.42L8 21.59l-5.65-5.66a1 1 0 00-1.42 1.42l6.36 6.36zM7 0v23h2V0H7z" fill="currentColor" opacity="0.6"/>
        </svg>
      </div>
    </section>
  );
}

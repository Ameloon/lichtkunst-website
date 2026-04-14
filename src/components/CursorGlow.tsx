"use client";

import { useEffect, useRef, useState } from "react";

export function CursorGlow() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const cursor = cursorRef.current;
    const glow = glowRef.current;
    if (!cursor || !glow) return;

    // Hide default cursor
    document.body.style.cursor = "none";

    const onMove = (e: MouseEvent) => {
      cursor.style.left = e.clientX - 10 + "px";
      cursor.style.top = e.clientY - 10 + "px";
      cursor.style.opacity = "1";

      glow.style.left = e.clientX + "px";
      glow.style.top = e.clientY + "px";
      glow.style.opacity = "1";
    };

    const onLeave = () => {
      cursor.style.opacity = "0";
      glow.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    // Hover detection for interactive elements
    const updateHovers = () => {
      const interactives = document.querySelectorAll(
        "a, button, [role='button'], .clickable, img[onClick]"
      );
      const onEnter = () => setHovering(true);
      const onOut = () => setHovering(false);
      interactives.forEach((el) => {
        el.addEventListener("mouseenter", onEnter);
        el.addEventListener("mouseleave", onOut);
      });
      return () => {
        interactives.forEach((el) => {
          el.removeEventListener("mouseenter", onEnter);
          el.removeEventListener("mouseleave", onOut);
        });
      };
    };

    const cleanHovers = updateHovers();
    const interval = setInterval(updateHovers, 3000);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
      document.body.style.cursor = "";
      cleanHovers();
      clearInterval(interval);
    };
  }, []);

  return (
    <>
      {/* Custom cursor dot */}
      <div
        ref={cursorRef}
        className={`custom-cursor hidden md:block ${hovering ? "hovering" : ""}`}
        style={{ opacity: 0 }}
      />
      {/* Glow behind cursor */}
      <div
        ref={glowRef}
        className="cursor-glow hidden md:block"
        style={{ opacity: 0 }}
      />
    </>
  );
}

"use client";

import { useState, useCallback } from "react";

const COLORS = ["color-pink", "color-teal", "color-gold", "color-white"];

export function useLichtPulse() {
  const [pulseActive, setPulseActive] = useState(false);
  const [pulseColor, setPulseColor] = useState("color-pink");

  const triggerPulse = useCallback(() => {
    // Random color each click
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];
    setPulseActive(false);
    setPulseColor(color);

    requestAnimationFrame(() => {
      setPulseActive(true);
    });

    setTimeout(() => {
      setPulseActive(false);
    }, 1500);
  }, []);

  return { pulseActive, pulseColor, triggerPulse };
}

export function LichtPulseOverlay({
  active,
  color,
}: {
  active: boolean;
  color: string;
}) {
  return (
    <div className={`licht-pulse ${active ? "active" : ""} ${color}`} />
  );
}

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/", label: "Home" },
  { href: "/programm", label: "Programm" },
  { href: "/impressionen", label: "Impressionen" },
  { href: "/mitmachen", label: "Mitmachen" },
];

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-black py-3 border-b border-white/5"
    >
      <nav className="page-container flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="group relative">
          <Image
            src="/images/logo-horizontal.png"
            alt="Lichtkunst Festival Heidenheim 2026 – Startseite"
            width={160}
            height={54}
            className="relative z-10 transition-all duration-500 group-hover:brightness-125 w-[84px] sm:w-[112px] h-auto"
            priority
          />
{/* kein glow auf nav logo */}
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-[family-name:var(--font-display)] font-bold tracking-wide uppercase transition-all duration-300 ${
                    isActive
                      ? "text-[var(--color-licht)]"
                      : "text-[var(--color-text-dim)] hover:text-[var(--color-text)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[var(--color-licht)]" />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/kontakt"
            className="px-5 py-2.5 rounded-full border border-[var(--color-teal)] text-[var(--color-teal)] text-sm font-[family-name:var(--font-display)] font-bold tracking-wide uppercase hover:bg-[var(--color-teal)] hover:text-white transition-all duration-300"
          >
            Kontakt
          </Link>
          <Link
            href="/tickets"
            className="px-5 py-2.5 rounded-full border border-[var(--color-licht)] text-[var(--color-licht)] text-sm font-[family-name:var(--font-display)] font-bold tracking-wide uppercase hover:bg-[var(--color-licht)] hover:text-white transition-all duration-300"
          >
            Tickets
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span
            className={`w-6 h-px bg-[var(--color-text)] transition-all duration-300 ${
              mobileOpen ? "rotate-45 translate-y-[3.5px]" : ""
            }`}
          />
          <span
            className={`w-6 h-px bg-[var(--color-text)] transition-all duration-300 ${
              mobileOpen ? "-rotate-45 -translate-y-[3.5px]" : ""
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          mobileOpen ? "max-h-[28rem] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 py-4 flex flex-col gap-2 bg-black">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="py-3 text-lg font-[family-name:var(--font-display)] font-bold tracking-wide uppercase text-[var(--color-text-dim)] hover:text-[var(--color-licht)] transition-colors"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/kontakt"
            className="py-3 text-lg font-[family-name:var(--font-display)] font-bold tracking-wide uppercase text-[var(--color-text-dim)] hover:text-[var(--color-licht)] transition-colors"
          >
            Kontakt
          </Link>
          <Link
            href="/tickets"
            className="mt-2 py-3 px-6 rounded-full bg-[var(--color-licht)] text-white text-center font-[family-name:var(--font-display)] font-bold tracking-wide uppercase"
          >
            Tickets sichern
          </Link>
        </div>
      </div>
    </header>
  );
}

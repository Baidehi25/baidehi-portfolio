"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const nav = [
  { href: "#work", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-5">
      <div
        className={`flex w-full max-w-3xl items-center justify-between rounded-full border px-5 py-2.5 transition-all duration-500 ${
          scrolled
            ? "border-[var(--color-border)] bg-[var(--color-bg)]/90 shadow-lg shadow-black/8 backdrop-blur-xl"
            : "border-transparent bg-transparent"
        }`}
      >
        <a
          href="#"
          className="font-[family-name:var(--font-display)] text-sm font-bold tracking-tight"
        >
          BS<span className="text-[var(--color-coral)]">.</span>
        </a>

        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-xs text-[var(--color-muted)] transition hover:bg-black/5 hover:text-[var(--color-text)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={`mailto:${profile.email}`}
          className="hidden rounded-full bg-[var(--color-coral)] px-4 py-1.5 text-xs font-semibold text-[var(--color-on-accent)] transition hover:brightness-110 md:inline-block"
        >
          Say hello
        </a>

        <button
          type="button"
          className="rounded-full border border-[var(--color-border)] px-3 py-1 text-xs md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="absolute left-4 right-4 top-16 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 md:hidden">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="block py-2.5 text-sm text-[var(--color-muted)]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            className="mt-2 block rounded-full bg-[var(--color-coral)] py-2.5 text-center text-sm font-semibold text-[var(--color-on-accent)]"
          >
            Say hello
          </a>
        </nav>
      )}
    </header>
  );
}

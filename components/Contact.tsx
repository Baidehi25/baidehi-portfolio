"use client";

import { useState } from "react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="relative z-10 scroll-mt-28 px-6 py-20 md:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-[var(--color-border)] bg-white p-10 shadow-lg shadow-black/5 md:p-16">
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--color-coral)]/10 via-transparent to-[var(--color-lime)]/10"
              aria-hidden
            />
            <p className="section-label relative">06 — Let&apos;s talk</p>
            <h2 className="relative mt-4 font-[family-name:var(--font-display)] text-3xl font-bold md:text-5xl">
              Got a role, project, or idea?
              <br />
              <span className="text-gradient">I&apos;d love to hear it.</span>
            </h2>

            <div className="relative mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href={`mailto:${profile.email}`}
                className="font-[family-name:var(--font-display)] text-xl font-bold text-[var(--color-coral)] transition hover:underline md:text-2xl"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="w-fit rounded-full border border-[var(--color-border)] bg-[var(--color-surface-2)] px-5 py-2 font-[family-name:var(--font-mono)] text-xs transition hover:bg-[var(--color-border)]"
              >
                {copied ? "Copied ✓" : "Copy email"}
              </button>
            </div>

            <p className="relative mt-6 font-[family-name:var(--font-mono)] text-sm text-[var(--color-muted)]">
              {profile.phone} · {profile.location}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

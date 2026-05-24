import { profile } from "@/data/profile";
import { RoleRotator } from "./RoleRotator";
import { Reveal } from "./Reveal";

const social = [
  { label: "LinkedIn", href: profile.links.linkedin },
  { label: "GitHub", href: profile.links.github },
  { label: "LeetCode", href: profile.links.leetcode },
  { label: "HackerRank", href: profile.links.hackerrank },
  { label: "Kaggle", href: profile.links.kaggle },
];

export function Hero() {
  const [first, ...rest] = profile.name.split(" ");

  return (
    <section className="relative z-10 min-h-[100dvh] px-6 pb-16 pt-28 md:pt-32">
      <div
        className="orb pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-[var(--color-coral)] opacity-[0.12] blur-[120px]"
        aria-hidden
      />
      <div
        className="orb pointer-events-none absolute -right-20 top-40 h-80 w-80 rounded-full bg-[var(--color-violet)] opacity-[0.1] blur-[100px]"
        style={{ animationDelay: "-3s" }}
        aria-hidden
      />

      <div className="relative mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-6 flex items-center gap-3">
            <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[var(--color-lime)]" />
            Available for internships · {profile.location}
          </p>
        </Reveal>

        <Reveal delay={80}>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(3rem,12vw,7.5rem)] font-extrabold leading-[0.92] tracking-tight">
            <span className="block text-[var(--color-text)]">{first}</span>
            <span className="block text-gradient">{rest.join(" ")}</span>
          </h1>
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-8 max-w-xl text-xl text-[var(--color-muted)] md:text-2xl">
            {profile.tagline}
          </p>
        </Reveal>

        <Reveal delay={240}>
          <p className="mt-4 font-[family-name:var(--font-mono)] text-sm text-[var(--color-muted)]">
            I&apos;m a <RoleRotator />
            <span className="text-[var(--color-muted)]"> — shipping from data to deploy.</span>
          </p>
        </Reveal>

        <Reveal delay={320}>
          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--color-coral)] px-7 py-3.5 text-sm font-semibold text-[var(--color-on-accent)] shadow-md shadow-[var(--color-coral)]/25 transition hover:gap-3"
            >
              See my work
              <span className="transition-transform group-hover:translate-x-0.5">→</span>
            </a>
            <a
              href="/baidehi_samantray_resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--color-border)] bg-white px-7 py-3.5 text-sm font-medium text-[var(--color-text)] transition hover:border-[var(--color-coral)] hover:bg-[var(--color-surface-2)]"
            >
              Resume PDF
            </a>
          </div>
        </Reveal>

        <Reveal delay={400}>
          <div className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {profile.stats.map((stat) => (
              <div
                key={stat.label}
                className="card-shine rounded-2xl border border-[var(--color-border)] bg-white p-4 md:p-5"
              >
                <p className="font-[family-name:var(--font-display)] text-2xl font-bold text-[var(--color-lime)] md:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider text-[var(--color-muted)] md:text-xs">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={480}>
          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {social.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)] transition hover:text-[var(--color-coral)]"
                >
                  {item.label} ↗
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

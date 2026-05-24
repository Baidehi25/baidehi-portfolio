import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Skills() {
  return (
    <Section id="skills" label="04 — Toolkit" title="Skills & stack.">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Object.entries(profile.skills).map(([category, items], i) => (
          <Reveal key={category} delay={i * 60}>
            <div className="card-shine h-full rounded-2xl border border-[var(--color-border)] bg-white p-6 transition hover:border-[var(--color-coral)]/25 hover:shadow-md hover:shadow-black/5">
              <h3 className="font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-widest text-[var(--color-coral)]">
                {category}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {items.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg bg-[var(--color-surface-2)] px-2.5 py-1 text-sm text-[var(--color-text)]"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

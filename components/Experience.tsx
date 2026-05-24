import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section id="experience" label="03 — Experience" title="Real-world impact.">
      <div className="relative">
        <div
          className="absolute left-[19px] top-0 hidden h-full w-px bg-gradient-to-b from-[var(--color-coral)] via-[var(--color-border)] to-transparent md:block"
          aria-hidden
        />
        {profile.experience.map((job, i) => (
          <Reveal key={job.company} delay={i * 120}>
            <article className="relative md:pl-14">
              <div
                className="absolute left-3 top-2 hidden h-3 w-3 rounded-full border-2 border-[var(--color-coral)] bg-[var(--color-bg)] md:block"
                aria-hidden
              />
              <div className="rounded-3xl border border-[var(--color-border)] bg-white p-8 shadow-sm md:p-10">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-coral)]">
                      {job.period}
                    </p>
                    <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-bold">
                      {job.role}
                    </h3>
                    <p className="mt-1 text-lg text-[var(--color-muted)]">{job.company}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {job.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full bg-[var(--color-lime)]/10 px-3 py-1 font-[family-name:var(--font-mono)] text-xs text-[var(--color-lime)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <ul className="mt-8 space-y-4">
                  {job.highlights.map((item) => (
                    <li
                      key={item}
                      className="border-l-2 border-[var(--color-border)] pl-4 text-sm text-[var(--color-muted)] transition hover:border-[var(--color-coral)] hover:text-[var(--color-text)]"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

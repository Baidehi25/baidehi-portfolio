import type { CSSProperties } from "react";
import { profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section id="work" label="02 — Selected work" title="Projects that ship.">
      <div className="flex flex-col gap-6">
        {profile.projects.map((project, i) => (
          <Reveal key={project.name} delay={i * 100}>
            <article
              className="card-shine group relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-white p-8 transition duration-500 hover:border-[var(--color-coral)]/30 hover:shadow-lg hover:shadow-black/5 md:p-10"
              style={
                {
                  "--project-accent": project.accent,
                } as CSSProperties
              }
            >
              <div
                className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full opacity-20 blur-[80px] transition group-hover:opacity-35"
                style={{ background: project.accent }}
                aria-hidden
              />

              <div className="relative flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
                <div className="flex gap-6">
                  <span
                    className="font-[family-name:var(--font-display)] text-5xl font-extrabold leading-none opacity-20 md:text-6xl"
                    style={{ color: project.accent }}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="font-[family-name:var(--font-display)] text-2xl font-bold md:text-3xl">
                      {project.name}
                    </h3>
                    <p className="mt-1 text-[var(--color-muted)]">{project.subtitle}</p>
                    <p
                      className="mt-3 inline-block rounded-full px-3 py-1 font-[family-name:var(--font-mono)] text-xs"
                      style={{
                        background: `${project.accent}22`,
                        color: project.accent,
                      }}
                    >
                      {project.metric}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 md:max-w-xs md:justify-end">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--color-border)] px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[var(--color-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="relative mt-8 grid gap-3 md:grid-cols-2">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex gap-3 text-sm text-[var(--color-muted)]"
                  >
                    <span style={{ color: project.accent }}>→</span>
                    {item}
                  </li>
                ))}
              </ul>

              {(project.links.live || project.links.github) && (
                <div className="relative mt-8 flex gap-6">
                  {project.links.live && (
                    <a
                      href={project.links.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold transition hover:underline"
                      style={{ color: project.accent }}
                    >
                      Live demo ↗
                    </a>
                  )}
                  {project.links.github && (
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[var(--color-muted)] hover:text-[var(--color-text)]"
                    >
                      Source ↗
                    </a>
                  )}
                </div>
              )}
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Section } from "@/components/Section";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { profile } from "@/data/profile";

export default function Home() {
  return (
    <>
      <Header />
      <main className="relative z-10">
        <Hero />
        <Marquee />

        <Section id="about" label="01 — About" title="Data in. Products out.">
          <Reveal>
            <p className="max-w-3xl text-lg leading-relaxed text-[var(--color-muted)] md:text-xl md:leading-relaxed">
              {profile.about}
            </p>
          </Reveal>

          <div className="mt-12 grid gap-4 md:grid-cols-3">
            <Reveal delay={80}>
              <div className="card-shine rounded-3xl border border-[var(--color-border)] bg-white p-8 md:col-span-2">
                <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-coral)]">
                  Education
                </p>
                <h3 className="mt-3 font-[family-name:var(--font-display)] text-2xl font-bold">
                  {profile.education.school}
                </h3>
                <p className="mt-2 text-[var(--color-muted)]">{profile.education.degree}</p>
                <div className="mt-6 flex flex-wrap gap-6">
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--color-muted)]">
                      Period
                    </p>
                    <p className="mt-1 font-semibold">{profile.education.period}</p>
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[10px] uppercase text-[var(--color-muted)]">
                      CGPA
                    </p>
                    <p className="mt-1 font-semibold text-[var(--color-lime)]">
                      {profile.education.gpa}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={160}>
              <div className="card-shine flex h-full flex-col justify-between rounded-3xl border border-[var(--color-coral)]/25 bg-gradient-to-br from-[var(--color-coral)]/10 to-[var(--color-surface-2)] p-8">
                <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-coral)]">
                  Latest win
                </p>
                <div>
                  <p className="font-[family-name:var(--font-display)] text-4xl font-extrabold text-[var(--color-lime)]">
                    2nd
                  </p>
                  <p className="mt-2 text-sm text-[var(--color-muted)]">
                    Zero Trust Hackathon
                    <br />
                    IIT Kharagpur · 2025
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={200}>
            <div className="mt-4 rounded-3xl border border-[var(--color-border)] bg-white p-8">
              <p className="font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)]">
                Coursework
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {profile.coursework.map((course) => (
                  <li
                    key={course}
                    className="rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-xs text-[var(--color-muted)]"
                  >
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Section>

        <Projects />
        <Experience />
        <Skills />

        <Section id="awards" label="05 — Recognition" title="Awards & certs.">
          <div className="grid gap-3 sm:grid-cols-2">
            {profile.awards.map((award, i) => (
              <Reveal key={award.title} delay={i * 40}>
                <div className="card-shine group flex gap-4 rounded-2xl border border-[var(--color-border)] bg-white px-5 py-4 transition hover:border-[var(--color-coral)]/25 hover:shadow-md">
                  <span className="shrink-0 font-[family-name:var(--font-mono)] text-sm font-bold text-[var(--color-coral)]">
                    {award.year}
                  </span>
                  <span className="text-sm text-[var(--color-muted)] transition group-hover:text-[var(--color-text)]">
                    {award.title}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        <Contact />
      </main>
      <Footer />
    </>
  );
}

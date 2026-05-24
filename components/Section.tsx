import { Reveal } from "./Reveal";

export function Section({
  id,
  label,
  title,
  children,
  className = "",
}: {
  id: string;
  label: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`relative z-10 scroll-mt-28 px-6 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="section-label mb-4">{label}</p>
          <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-5xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}

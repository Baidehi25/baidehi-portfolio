import { profile } from "@/data/profile";

const allSkills = Object.values(profile.skills).flat();

export function Marquee() {
  const items = [...allSkills, ...allSkills];

  return (
    <div className="relative overflow-hidden border-y border-[var(--color-border)] bg-[var(--color-surface-2)] py-4">
      <div className="animate-marquee flex w-max gap-8 whitespace-nowrap">
        {items.map((skill, i) => (
          <span
            key={`${skill}-${i}`}
            className="flex items-center gap-8 font-[family-name:var(--font-mono)] text-sm text-[var(--color-muted)]"
          >
            <span className="text-[var(--color-coral)]">◆</span>
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

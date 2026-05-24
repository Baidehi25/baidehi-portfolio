import { profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-[var(--color-border)] px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center font-[family-name:var(--font-mono)] text-xs text-[var(--color-muted)] md:flex-row md:text-left">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>
          Crafted with Next.js · update via{" "}
          <code className="text-[var(--color-coral)]">data/profile.ts</code>
        </p>
      </div>
    </footer>
  );
}

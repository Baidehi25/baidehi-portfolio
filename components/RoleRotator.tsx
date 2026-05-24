"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

export function RoleRotator() {
  const roles = profile.heroRoles;
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % roles.length);
        setVisible(true);
      }, 400);
    }, 2800);
    return () => clearInterval(interval);
  }, [roles.length]);

  return (
    <span
      className="inline-block min-w-[12ch] font-[family-name:var(--font-mono)] text-[var(--color-lime)] transition-all duration-400"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(12px)",
        transition: "opacity 0.4s ease, transform 0.4s ease",
      }}
    >
      {roles[index]}
    </span>
  );
}

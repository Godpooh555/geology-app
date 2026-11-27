"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Mountain } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { id: "rock-cycle", label: "Simulator" },
  { id: "identify-lab", label: "Rock Lab" },
  { id: "knowledge-hub", label: "Knowledge Hub" },
];

export default function SiteNav() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-35% 0px -60% 0px" },
    );
    LINKS.forEach((l) => {
      const el = document.getElementById(l.id);
      if (el) obs.observe(el);
    });
    const onScroll = () => window.scrollY < 200 && setActive(null);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      obs.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b border-limestone-300/70 bg-limestone-50/90 backdrop-blur dark:border-slate-850 dark:bg-slate-950/90">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-5 py-2 sm:flex-nowrap" aria-label="Main">
        <a href="#" className="flex items-center gap-2 font-display text-lg font-bold">
          <Mountain size={22} className="text-terracotta-500" /> StrataLab
        </a>
        <ul className="order-3 flex w-full gap-1 overflow-x-auto pb-1 sm:order-none sm:w-auto sm:pb-0">
          {LINKS.map((l) => (
            <li key={l.id} className="shrink-0">
              <a
                href={`#${l.id}`}
                onClick={() => setActive(l.id)}
                aria-current={active === l.id ? "true" : undefined}
                className={`relative block whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                  active === l.id ? "text-terracotta-600 dark:text-terracotta-400" : "hover:text-terracotta-500"
                }`}
              >
                {active === l.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-terracotta-500/15" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                )}
                <span className="relative">{l.label}</span>
              </a>
            </li>
          ))}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
}

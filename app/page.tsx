import { Mountain } from "lucide-react";
import Hero from "@/components/Hero";
import RockCycle from "@/components/RockCycle";
import RockIdLab from "@/components/RockIdLab";
import FieldGuides from "@/components/FieldGuides";
import ThemeToggle from "@/components/ThemeToggle";

const LINKS = [
  { href: "#rock-cycle", label: "Rock cycle" },
  { href: "#identify-lab", label: "Identify" },
  { href: "#field-guides", label: "Guides" },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-20 border-b border-limestone-300/70 bg-limestone-50/85 backdrop-blur dark:border-slate-850 dark:bg-slate-950/85">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3" aria-label="Main">
          <a href="#" className="flex items-center gap-2 font-display text-lg font-bold">
            <Mountain size={22} className="text-terracotta-500" /> StrataLab
          </a>
          <div className="flex items-center gap-3 text-sm font-medium sm:gap-5">
            {LINKS.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-terracotta-500">{l.label}</a>
            ))}
            <ThemeToggle />
          </div>
        </nav>
      </header>
      <main>
        <Hero />
        <RockCycle />
        <RockIdLab />
        <FieldGuides />
      </main>
      <footer className="mx-auto max-w-6xl px-5 py-10 text-sm opacity-60">StrataLab. Learn geology by poking at it.</footer>
    </>
  );
}

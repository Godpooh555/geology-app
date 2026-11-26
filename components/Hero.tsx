"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Gem, Layers3, Mountain } from "lucide-react";

const STRATA = [
  { name: "Topsoil", note: "Crumbly, dark and full of roots.", color: "#6B4A32", light: true, h: 48 },
  { name: "Sandstone", note: "Ancient beach sand, glued together.", color: "#C98B5A", light: false, h: 72 },
  { name: "Limestone", note: "Made from tiny shells. Fizzes in vinegar.", color: "#E2DCCB", light: false, h: 60 },
  { name: "Shale", note: "Compressed mud that splits into flakes.", color: "#566370", light: true, h: 66 },
  { name: "Granite", note: "Slow-cooled magma with visible crystals.", color: "#963E22", light: true, h: 88 },
];

const MODULES = [
  { icon: Mountain, title: "Rock cycle simulator", text: "Trigger heat, melting or weathering and watch rocks change.", ready: true },
  { icon: Gem, title: "Identify that rock", text: "Answer clue-by-clue questions to name a mystery specimen.", ready: false },
  { icon: Layers3, title: "Field guides", text: "Plate tectonics, layers and minerals in plain language.", ready: false },
];

export default function Hero() {
  const [open, setOpen] = useState(0);
  const start = () => document.getElementById("rock-cycle")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-10 md:grid-cols-[1.1fr_1fr] md:items-center md:pt-20">
      <div>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl"
        >
          The ground beneath you has a story. Learn to read it.
        </motion.h1>
        <p className="mt-5 max-w-prose text-lg leading-relaxed opacity-80">
          Geology for curious people with zero background. Play with the rock cycle, name mystery
          rocks from clues, and pick up the big ideas through everyday comparisons.
        </p>
        <button
          onClick={start}
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-6 py-3 font-semibold text-limestone-50 shadow-lg shadow-terracotta-500/20 transition hover:bg-terracotta-600 active:scale-95"
        >
          Start exploring
          <ArrowDown size={18} className="transition group-hover:translate-y-0.5" />
        </button>

        <ul className="mt-10 grid gap-3 sm:grid-cols-3">
          {MODULES.map(({ icon: Icon, title, text, ready }) => (
            <li key={title} className="rounded-xl border border-limestone-300 p-4 dark:border-slate-850">
              <Icon size={20} className="text-mineral-500 dark:text-mineral-300" />
              <p className="mt-2 text-sm font-semibold">{title}</p>
              <p className="mt-1 text-xs leading-snug opacity-75">{text}</p>
              {!ready && <p className="mt-2 text-xs font-medium text-terracotta-500">Arrives in the next release</p>}
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto w-full max-w-sm" role="group" aria-label="Interactive core sample of rock layers">
        <div className="overflow-hidden rounded-2xl border border-limestone-300 dark:border-slate-850">
          {STRATA.map((s, i) => (
            <motion.button
              key={s.name}
              onMouseEnter={() => setOpen(i)}
              onFocus={() => setOpen(i)}
              onClick={() => setOpen(i)}
              animate={{ height: open === i ? s.h + 56 : s.h }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              style={{ background: s.color }}
              className={`block w-full overflow-hidden px-5 text-left ${s.light ? "text-limestone-50" : "text-slate-950"}`}
              aria-expanded={open === i}
            >
              <span className="block pt-3 font-display text-lg font-semibold">{s.name}</span>
              <span className="block text-sm opacity-90">{s.note}</span>
            </motion.button>
          ))}
        </div>
        <p className="mt-3 text-center text-sm opacity-70">A core sample. Tap a layer to read it.</p>
      </div>
    </section>
  );
}

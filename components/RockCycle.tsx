"use client";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, Layers, Lightbulb, MapPin, Snowflake, Wind, type LucideIcon } from "lucide-react";
import { Glossed } from "@/components/GlossaryTerm";
import { PROCESSES, ROCKS, type ProcessId, type RockId } from "@/data/rockCycle";

const ICONS: Record<ProcessId, LucideIcon> = { cooling: Snowflake, weathering: Wind, heatPressure: Layers, melting: Flame };
type Focus = { kind: "process"; id: ProcessId } | { kind: "rock"; id: RockId } | null;

const R = 46;
const ON = "#B5502F";
const OFF = "#9AA4AD";

/** Curved arrow between two nodes, trimmed to stop at each node's edge. */
function edgePath(from: RockId, to: RockId) {
  const a = ROCKS[from], b = ROCKS[to];
  const dx = b.x - a.x, dy = b.y - a.y, len = Math.hypot(dx, dy);
  const ux = dx / len, uy = dy / len;
  const sx = a.x + ux * (R + 4), sy = a.y + uy * (R + 4);
  const ex = b.x - ux * (R + 12), ey = b.y - uy * (R + 12);
  const cx = (sx + ex) / 2 - uy * len * 0.16;
  const cy = (sy + ey) / 2 + ux * len * 0.16;
  return `M${sx},${sy} Q${cx},${cy} ${ex},${ey}`;
}

const ALL_EDGES = PROCESSES.flatMap((p) => p.transitions.map((t) => ({ ...t, process: p.id })));

export default function RockCycle() {
  const [focus, setFocus] = useState<Focus>(null);
  const activeProcess = focus?.kind === "process" ? PROCESSES.find((p) => p.id === focus.id)! : null;
  const activeRock = focus?.kind === "rock" ? ROCKS[focus.id] : null;

  const litRocks = useMemo(() => {
    const s = new Set<RockId>();
    activeProcess?.transitions.forEach((t) => { s.add(t.from); s.add(t.to); });
    if (activeRock) s.add(activeRock.id);
    return s;
  }, [activeProcess, activeRock]);

  const toggleProcess = (id: ProcessId) =>
    setFocus((f) => (f?.kind === "process" && f.id === id ? null : { kind: "process", id }));

  const panelAnim = { initial: { opacity: 0, x: 16 }, animate: { opacity: 1, x: 0 }, exit: { opacity: 0, x: -16 }, transition: { duration: 0.2 } };

  return (
    <section id="rock-cycle" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">The rock cycle simulator</h2>
      <p className="mt-3 max-w-prose leading-relaxed opacity-80">
        No rock is permanent. Pick a process to see which rocks it connects, or tap a rock to learn what it is.
      </p>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Rock cycle processes">
        {PROCESSES.map((p) => {
          const Icon = ICONS[p.id];
          const on = activeProcess?.id === p.id;
          return (
            <button
              key={p.id}
              onClick={() => toggleProcess(p.id)}
              aria-pressed={on}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition active:scale-95 ${
                on ? "border-terracotta-500 bg-terracotta-500 text-limestone-50"
                   : "border-limestone-300 hover:border-mineral-500 dark:border-slate-850 dark:hover:border-mineral-300"
              }`}
            >
              <Icon size={16} /> {p.label}
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <div className="min-w-0 rounded-2xl border border-limestone-300 bg-limestone-100 p-2 dark:border-slate-850 dark:bg-slate-850/60">
          <svg viewBox="0 0 600 420" className="w-full" role="img" aria-label="Diagram of the rock cycle">
            <defs>
              {[ON, OFF].map((c) => (
                <marker key={c} id={`ah-${c.slice(1)}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
                  <path d="M0,0 L10,5 L0,10 z" fill={c} />
                </marker>
              ))}
            </defs>

            {ALL_EDGES.map((e) => {
              const on = activeProcess?.id === e.process;
              const color = on ? ON : OFF;
              return (
                <motion.path
                  key={`${e.from}-${e.to}`}
                  d={edgePath(e.from, e.to)}
                  fill="none"
                  stroke={color}
                  markerEnd={`url(#ah-${color.slice(1)})`}
                  initial={false}
                  animate={{ strokeWidth: on ? 4 : 1.5, opacity: activeProcess && !on ? 0.12 : on ? 1 : 0.55 }}
                  strokeDasharray={on ? "10 6" : undefined}
                >
                  {on && <animate attributeName="stroke-dashoffset" from="32" to="0" dur="1s" repeatCount="indefinite" />}
                </motion.path>
              );
            })}

            {Object.values(ROCKS).map((r) => {
              const dim = (activeProcess || activeRock) && !litRocks.has(r.id);
              const selected = activeRock?.id === r.id;
              return (
                <motion.g
                  key={r.id}
                  tabIndex={0}
                  role="button"
                  aria-label={`${r.label}: show details`}
                  onClick={() => setFocus({ kind: "rock", id: r.id })}
                  onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && setFocus({ kind: "rock", id: r.id })}
                  className="cursor-pointer"
                  animate={{ opacity: dim ? 0.3 : 1, scale: selected ? 1.08 : 1 }}
                  whileHover={{ scale: 1.06 }}
                  style={{ transformOrigin: `${r.x}px ${r.y}px`, transformBox: "view-box" }}
                >
                  <circle cx={r.x} cy={r.y} r={R} fill={r.fill} stroke={selected ? "#FAF8F3" : "none"} strokeWidth={3} />
                  <text x={r.x} y={r.y + 5} textAnchor="middle" fontSize={r.label.length > 9 ? 13 : 15} fontWeight={600} fill={r.text}>
                    {r.label}
                  </text>
                </motion.g>
              );
            })}
          </svg>
        </div>

        <div className="min-w-0 min-h-[22rem] rounded-2xl border border-limestone-300 p-6 dark:border-slate-850" aria-live="polite">
          <AnimatePresence mode="wait">
            {activeProcess ? (
              <motion.div key={activeProcess.id} {...panelAnim}>
                <h3 className="font-display text-2xl font-bold"><Glossed text={activeProcess.label} /></h3>
                <p className="mt-2 leading-relaxed"><Glossed text={activeProcess.tagline} /></p>
                <p className="mt-3 flex gap-2 rounded-lg bg-mineral-500/10 p-3 text-sm text-mineral-700 dark:text-mineral-300">
                  <Lightbulb size={18} className="mt-0.5 shrink-0" /> <Glossed text={activeProcess.analogy} />
                </p>
                <ul className="mt-5 space-y-4">
                  {activeProcess.transitions.map((t) => (
                    <li key={`${t.from}-${t.to}`} className="border-l-4 pl-4" style={{ borderColor: ROCKS[t.to].fill }}>
                      <p className="font-semibold">{ROCKS[t.from].label} → {ROCKS[t.to].label}</p>
                      <p className="mt-1 flex gap-2 text-sm opacity-80">
                        <MapPin size={16} className="mt-0.5 shrink-0 text-terracotta-500" /> <Glossed text={t.example} />
                      </p>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ) : activeRock ? (
              <motion.div key={activeRock.id} {...panelAnim}>
                <h3 className="font-display text-2xl font-bold">{activeRock.label}</h3>
                <p className="mt-2 leading-relaxed"><Glossed text={activeRock.blurb} /></p>
                <p className="mt-5 text-sm font-semibold">Where you can see it</p>
                <ul className="mt-2 space-y-1 text-sm opacity-80">
                  {activeRock.examples.map((ex) => (
                    <li key={ex} className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-terracotta-500" /> {ex}</li>
                  ))}
                </ul>
                <p className="mt-5 text-sm font-semibold">What can happen next</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {PROCESSES.filter((p) => p.transitions.some((t) => t.from === activeRock.id)).map((p) => (
                    <button key={p.id} onClick={() => toggleProcess(p.id)} className="rounded-full border border-limestone-300 px-3 py-1 text-sm transition hover:border-terracotta-500 dark:border-slate-850">
                      {p.label}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div key="empty" {...panelAnim} className="grid h-full place-items-center text-center">
                <p className="max-w-xs opacity-70">Choose a process above, or tap any rock in the diagram, to see how rocks change into one another.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { FIELD_GUIDES, type DiagramId } from "@/data/rockLabData";
import { Glossed } from "@/components/GlossaryTerm";

const MOHS = ["Talc", "Gypsum", "Calcite", "Fluorite", "Apatite", "Orthoclase", "Quartz", "Topaz", "Corundum", "Diamond"];

function StrataDiagram() {
  const layers = [
    { c: "#6B4A32", l: "Newest layer", light: true },
    { c: "#C98B5A", l: "", light: false },
    { c: "#E2DCCB", l: "", light: false },
    { c: "#566370", l: "", light: true },
    { c: "#963E22", l: "Oldest layer", light: true },
  ];
  return (
    <svg viewBox="0 0 400 240" className="w-full" role="img" aria-label="Cross-section of five rock layers, oldest at the bottom, with a fossil and a crack cutting upward">
      {layers.map((x, i) => (
        <rect key={i} x="10" y={10 + i * 44} width="260" height="44" fill={x.c} />
      ))}
      <ellipse cx="110" cy="123" rx="18" ry="7" fill="#FAF8F3" stroke="#14615F" strokeWidth="2" />
      <path d="M170 10 L186 54 L172 98 L190 142 L176 186 L184 230" fill="none" stroke="#0E141E" strokeWidth="3" strokeDasharray="6 4" />
      <text x="282" y="36" fontSize="13" fill="currentColor">Newest layer</text>
      <text x="282" y="216" fontSize="13" fill="currentColor">Oldest layer</text>
      <text x="282" y="127" fontSize="12" fill="currentColor">Fossil: an age clue</text>
      <text x="282" y="75" fontSize="12" fill="currentColor">Crack: younger than</text>
      <text x="282" y="90" fontSize="12" fill="currentColor">the layers it cuts</text>
      <path d="M390 60 V190" stroke="currentColor" strokeWidth="2" markerEnd="url(#sa)" opacity=".5" />
      <defs><marker id="sa" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="currentColor" /></marker></defs>
    </svg>
  );
}

function TectonicsDiagram() {
  const Arrow = ({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#B5502F" strokeWidth="4" markerEnd="url(#ta)" />
  );
  return (
    <svg viewBox="0 0 420 200" className="w-full" role="img" aria-label="Three plate boundaries: plates colliding, pulling apart, and sliding past each other">
      <defs><marker id="ta" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="#B5502F" /></marker></defs>
      {/* Converging */}
      <rect x="5" y="100" width="62" height="40" fill="#566370" /><rect x="73" y="100" width="62" height="40" fill="#6E7B87" />
      <path d="M52 100 L70 62 L88 100 Z" fill="#963E22" />
      <Arrow x1={20} y1={80} x2={50} y2={80} /><Arrow x1={120} y1={80} x2={90} y2={80} />
      <text x="70" y="165" fontSize="12" textAnchor="middle" fill="currentColor">Push together</text>
      <text x="70" y="182" fontSize="11" textAnchor="middle" fill="currentColor" opacity=".7">mountains</text>
      {/* Diverging */}
      <rect x="145" y="100" width="48" height="40" fill="#566370" /><rect x="227" y="100" width="48" height="40" fill="#6E7B87" />
      <rect x="193" y="100" width="34" height="40" fill="#B5502F" />
      <Arrow x1={190} y1={80} x2={158} y2={80} /><Arrow x1={230} y1={80} x2={262} y2={80} />
      <text x="210" y="165" fontSize="12" textAnchor="middle" fill="currentColor">Pull apart</text>
      <text x="210" y="182" fontSize="11" textAnchor="middle" fill="currentColor" opacity=".7">new crust</text>
      {/* Transform (top-down view) */}
      <rect x="285" y="82" width="130" height="28" fill="#566370" /><rect x="285" y="114" width="130" height="28" fill="#6E7B87" />
      <Arrow x1={300} y1={68} x2={360} y2={68} /><Arrow x1={400} y1={156} x2={340} y2={156} />
      <text x="350" y="178" fontSize="12" textAnchor="middle" fill="currentColor">Slide past</text>
      <text x="350" y="194" fontSize="11" textAnchor="middle" fill="currentColor" opacity=".7">earthquakes</text>
    </svg>
  );
}

function MohsDiagram() {
  const h = (n: number) => 20 + n * 16;
  return (
    <svg viewBox="0 0 400 230" className="w-full" role="img" aria-label="Mohs hardness scale from talc (1) to diamond (10), with fingernail and steel knife markers">
      {MOHS.map((name, i) => {
        const x = 8 + i * 38, top = 210 - h(i + 1);
        return (
          <g key={name}>
            <rect x={x} y={top} width="34" height={h(i + 1)} rx="3" fill="#14615F" />
            <text x={x + 17} y={top - 4} fontSize="11" fontWeight="700" textAnchor="middle" fill="currentColor">{i + 1}</text>
            <text x={x + 21} y={204} fontSize="10" fill="#FAF8F3" transform={`rotate(-90 ${x + 21} 204)`}>{name}</text>
          </g>
        );
      })}
      <line x1="4" x2="396" y1={210 - h(2.5)} y2={210 - h(2.5)} stroke="#CF7A57" strokeWidth="2" strokeDasharray="5 4" />
      <text x="6" y={206 - h(2.5)} fontSize="11" fill="currentColor">Fingernail scratches below here</text>
      <line x1="4" x2="396" y1={210 - h(5.5)} y2={210 - h(5.5)} stroke="#CF7A57" strokeWidth="2" strokeDasharray="5 4" />
      <text x="6" y={206 - h(5.5)} fontSize="11" fill="currentColor">Steel knife scratches below here</text>
    </svg>
  );
}

const DIAGRAMS: Record<DiagramId, () => React.JSX.Element> = { strata: StrataDiagram, tectonics: TectonicsDiagram, mohs: MohsDiagram };

const slide = {
  enter: (d: number) => ({ opacity: 0, x: d * 32 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -32 }),
};

export default function FieldGuides() {
  const [[active, dir], setTab] = useState<[string, number]>([FIELD_GUIDES[0].id, 1]);
  const g = FIELD_GUIDES.find((x) => x.id === active)!;
  const Diagram = DIAGRAMS[g.diagram];
  const select = (id: string) => {
    const from = FIELD_GUIDES.findIndex((x) => x.id === active);
    const to = FIELD_GUIDES.findIndex((x) => x.id === id);
    if (from !== to) setTab([id, to > from ? 1 : -1]);
  };
  const List = g.ordered ? "ol" : "ul";

  return (
    <section id="field-guides" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Field guides</h2>
      <p className="mt-3 max-w-prose leading-relaxed opacity-80">Three big ideas, explained in under two minutes each.</p>

      <div role="tablist" aria-label="Field guide topics" className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {FIELD_GUIDES.map((x) => (
          <button
            key={x.id}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={active === x.id}
            aria-controls={`panel-${x.id}`}
            onClick={() => select(x.id)}
            className={`relative shrink-0 rounded-full border px-5 py-2 text-sm font-medium transition ${
              active === x.id ? "border-transparent text-limestone-50" : "border-limestone-300 hover:border-mineral-500 dark:border-slate-850 dark:hover:border-mineral-300"
            }`}
          >
            {active === x.id && <motion.span layoutId="guide-pill" className="absolute inset-0 rounded-full bg-mineral-700" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{x.tab}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" custom={dir} initial={false}>
        <motion.div
          key={g.id}
          custom={dir}
          role="tabpanel"
          id={`panel-${g.id}`}
          aria-labelledby={`tab-${g.id}`}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]"
        >
          <div className="min-w-0 rounded-2xl border border-limestone-300 p-6 dark:border-slate-850">
            <h3 className="font-display text-2xl font-bold"><Glossed text={g.title} /></h3>
            <p className="mt-2 leading-relaxed"><Glossed text={g.tagline} /></p>
            <p className="mt-3 flex gap-2 rounded-lg bg-mineral-500/10 p-3 text-sm text-mineral-700 dark:text-mineral-300">
              <Lightbulb size={18} className="mt-0.5 shrink-0" /> <Glossed text={g.analogy} />
            </p>
            <List className={`mt-5 space-y-4 ${g.ordered ? "list-decimal pl-5 marker:font-bold marker:text-terracotta-500" : ""}`}>
              {g.points.map((p, idx) => (
                <motion.li key={p.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + idx * 0.06 }} className={g.ordered ? "" : "border-l-4 border-terracotta-400 pl-4"}>
                  <b>{p.title}.</b> <span className="opacity-80"><Glossed text={p.text} /></span>
                </motion.li>
              ))}
            </List>
            <p className="mt-5 text-sm font-semibold text-terracotta-500">{g.takeaway}</p>
          </div>

          <div className="min-w-0 self-start rounded-2xl border border-limestone-300 bg-limestone-100 p-4 dark:border-slate-850 dark:bg-slate-850/60">
            <Diagram />
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

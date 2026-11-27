"use client";
import { useState, type KeyboardEvent, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, Lightbulb } from "lucide-react";
import { TOPICS, type DiagramId } from "@/data/earthScienceTopics";
import { commonsPage, commonsUrl } from "@/data/rockLabData";
import { Glossed } from "@/components/GlossaryTerm";

/* ---------- shared bits ---------- */
const slide = {
  enter: (d: number) => ({ opacity: 0, x: d * 32 }),
  center: { opacity: 1, x: 0 },
  exit: (d: number) => ({ opacity: 0, x: d * -32 }),
};

/** Keyboard + click handlers for SVG elements acting as buttons. */
const press = (fn: () => void) => ({
  role: "button" as const,
  tabIndex: 0,
  onClick: fn,
  onKeyDown: (e: KeyboardEvent) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), fn()),
  className: "cursor-pointer",
});

function PhotoCard({ file, caption }: { file: string; caption: string }) {
  const [state, setState] = useState<"loading" | "ok" | "fail">("loading");
  if (state === "fail") return null; // clean fallback: the schematic stands alone
  return (
    <figure className="mt-4 overflow-hidden rounded-2xl border border-limestone-300 dark:border-slate-850">
      <div className="relative aspect-video animate-pulse bg-limestone-100 dark:bg-slate-850/60" style={state === "ok" ? { animation: "none" } : undefined}>
        <Image
          src={commonsUrl(file)}
          alt={caption}
          fill
          unoptimized
          sizes="(min-width: 1024px) 560px, 100vw"
          onLoad={() => setState("ok")}
          onError={() => setState("fail")}
          className={`object-cover transition-opacity duration-500 ${state === "ok" ? "opacity-100" : "opacity-0"}`}
        />
      </div>
      <figcaption className="flex flex-wrap items-center justify-between gap-2 p-3 text-xs opacity-80">
        <span>{caption}</span>
        <a href={commonsPage(file)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-terracotta-500">
          Wikimedia Commons <ExternalLink size={12} />
        </a>
      </figcaption>
    </figure>
  );
}

const Caption = ({ children }: { children: ReactNode }) => (
  <p aria-live="polite" className="mt-3 min-h-[3.5rem] rounded-lg bg-mineral-500/10 p-3 text-sm text-mineral-700 dark:text-mineral-300">{children}</p>
);

/* ---------- 1. Thailand terrane map (schematic) ---------- */
function ThailandDiagram() {
  const outline = "150,14 210,10 250,50 300,60 330,110 380,140 370,190 320,200 270,170 245,160 238,200 228,248 208,250 196,196 172,132 160,72";
  return (
    <svg viewBox="0 0 440 270" className="w-full" role="img" aria-label="Schematic map of Thailand showing the Shan-Thai terrane in the west, the Indochina terrane in the east, a suture zone between them, the Khorat Plateau, limestone areas and Cenozoic basins">
      <defs>
        <clipPath id="th-clip"><polygon points={outline} /></clipPath>
        <pattern id="th-suture" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="3" height="6" fill="#0E141E" opacity=".4" /></pattern>
      </defs>
      <g clipPath="url(#th-clip)">
        <rect width="222" height="270" fill="#1F8A8A" />
        <rect x="222" width="22" height="270" fill="#C9C1A9" />
        <rect x="222" width="22" height="270" fill="url(#th-suture)" />
        <rect x="244" width="200" height="270" fill="#B5502F" />
        <ellipse cx="318" cy="124" rx="48" ry="28" fill="#963E22" stroke="#FAF8F3" strokeWidth="1.5" strokeDasharray="4 3" />
      </g>
      <polygon points={outline} fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text x="318" y="128" textAnchor="middle" fontSize="11" fill="#FAF8F3">Khorat Plateau</text>
      {[[196, 152], [206, 226], [262, 150]].map(([x, y]) => (
        <path key={`${x}${y}`} d={`M${x - 7} ${y + 7} L${x} ${y - 8} L${x + 7} ${y + 7}Z`} fill="#FAF8F3" stroke="#0E141E" />
      ))}
      <circle cx="190" cy="62" r="5" fill="#FAF8F3" stroke="#0E141E" />
      <circle cx="180" cy="28" r="5" fill="#FAF8F3" stroke="#0E141E" />
      <g fontSize="12" fill="currentColor">
        <text x="6" y="104" fontWeight="600">Shan-Thai</text><text x="6" y="119">(Sibumasu)</text>
        <text x="320" y="30" fontWeight="600">Indochina</text>
        <text x="6" y="176">Legend</text>
        <path d="M8 188 L15 176 L22 188Z" transform="translate(0 4)" fill="#FAF8F3" stroke="currentColor" /><text x="28" y="196" fontSize="11">Permian limestone</text>
        <circle cx="15" cy="212" r="5" fill="#FAF8F3" stroke="currentColor" /><text x="28" y="216" fontSize="11">Cenozoic basin</text>
        <rect x="9" y="226" width="12" height="10" fill="#C9C1A9" /><text x="28" y="235" fontSize="11">Suture zone</text>
        <text x="434" y="264" textAnchor="end" fontSize="10" opacity=".6">Schematic, not to scale</text>
      </g>
    </svg>
  );
}

/* ---------- 2. Interactive Mohs scale ---------- */
const MOHS: [string, string][] = [
  ["Talc", "A fingernail scratches it easily."],
  ["Gypsum", "A fingernail can scratch it."],
  ["Calcite", "A copper coin scratches it."],
  ["Fluorite", "A steel knife scratches it easily."],
  ["Apatite", "A steel knife scratches it."],
  ["Orthoclase", "It scratches glass, and a steel knife can't scratch it."],
  ["Quartz", "It scratches both glass and steel."],
  ["Topaz", "It scratches quartz."],
  ["Corundum", "It scratches topaz. Ruby and sapphire are corundum."],
  ["Diamond", "It scratches everything."],
];

function MohsDiagram() {
  const [sel, setSel] = useState<number | null>(null);
  const h = (n: number) => 20 + n * 16;
  return (
    <>
      <svg viewBox="0 0 400 230" className="w-full" role="group" aria-label="Mohs hardness scale from talc (1) to diamond (10). Select a bar for details.">
        {MOHS.map(([name], i) => {
          const x = 8 + i * 38, top = 210 - h(i + 1), on = sel === i;
          return (
            <g key={name} {...press(() => setSel(i))} aria-label={`${i + 1}: ${name}`} aria-pressed={on}>
              <motion.rect x={x} width="34" rx="3" fill={on ? "#B5502F" : "#14615F"} initial={false} animate={{ y: top, height: h(i + 1) }} whileHover={{ opacity: 0.85 }} />
              <text x={x + 17} y={top - 4} fontSize="11" fontWeight="700" textAnchor="middle" fill="currentColor">{i + 1}</text>
              <text x={x + 21} y={204} fontSize="10" fill="#FAF8F3" transform={`rotate(-90 ${x + 21} 204)`} pointerEvents="none">{name}</text>
            </g>
          );
        })}
        {[[2.5, "Fingernail"], [5.5, "Steel knife"]].map(([n, l]) => (
          <g key={l as string} pointerEvents="none">
            <line x1="4" x2="396" y1={210 - h(n as number)} y2={210 - h(n as number)} stroke="#CF7A57" strokeWidth="2" strokeDasharray="5 4" />
            <text x="6" y={206 - h(n as number)} fontSize="11" fill="currentColor">{l as string} (about {n as number})</text>
          </g>
        ))}
      </svg>
      <Caption>{sel === null ? "Select a bar to see how to test it." : <><b>{sel + 1}. {MOHS[sel][0]}.</b> {MOHS[sel][1]}</>}</Caption>
    </>
  );
}

/* ---------- 3. Rock texture and grain size ---------- */
function RocksDiagram() {
  const plutonic = [["0,0 60,0 50,40 0,50", "#E7B7A4"], ["60,0 120,0 130,35 50,40", "#F4F1EA"], ["120,0 190,0 190,45 130,35", "#3a3a3a"], ["0,50 50,40 70,80 0,90", "#F4F1EA"], ["50,40 130,35 150,80 70,80", "#C9B8A6"], ["130,35 190,45 190,100 150,80", "#E7B7A4"], ["0,90 70,80 90,112 0,112", "#3a3a3a"], ["70,80 150,80 140,112 90,112", "#F4F1EA"], ["150,80 190,100 190,112 140,112", "#C9B8A6"]];
  const panels = [
    { x: 5, y: 5, label: "Plutonic: big crystals", bg: "#999", body: plutonic.map(([p, f], i) => <polygon key={i} points={p} fill={f} stroke="#0E141E" strokeOpacity=".4" />) },
    { x: 205, y: 5, label: "Volcanic: tiny crystals", bg: "#2E3238", body: Array.from({ length: 70 }, (_, i) => <circle key={i} cx={(i * 37) % 186 + 2} cy={(i * 53) % 108 + 2} r="1.7" fill={i % 3 ? "#5a6068" : "#15181c"} />) },
    { x: 5, y: 125, label: "Clastic: cemented grains", bg: "#B9824F", body: Array.from({ length: 30 }, (_, i) => <circle key={i} cx={(i * 41) % 176 + 12} cy={(i * 29) % 92 + 10} r={6 + (i % 4) * 2} fill={i % 2 ? "#E2C08F" : "#D2A672"} stroke="#8A5F34" strokeOpacity=".5" />) },
    { x: 205, y: 125, label: "Foliated: aligned minerals", bg: "#566370", body: Array.from({ length: 28 }, (_, i) => { const cx = (i * 47) % 176 + 10, cy = (i * 31) % 100 + 8; return <ellipse key={i} cx={cx} cy={cy} rx="17" ry="3.2" transform={`rotate(-18 ${cx} ${cy})`} fill={i % 2 ? "#D8D2C8" : "#1d2430"} />; }) },
  ];
  return (
    <svg viewBox="0 0 400 245" className="w-full" role="img" aria-label="Four rock textures: plutonic with big interlocking crystals, volcanic with tiny crystals, clastic with cemented grains, and foliated with aligned minerals">
      {panels.map((p, i) => (
        <g key={p.label} transform={`translate(${p.x} ${p.y})`}>
          <clipPath id={`rp-${i}`}><rect width="190" height="112" rx="8" /></clipPath>
          <g clipPath={`url(#rp-${i})`}>
            <rect width="190" height="112" fill={p.bg} />
            {p.body}
            <rect y="90" width="190" height="22" fill="#0E141E" opacity=".72" />
            <text x="8" y="105" fontSize="11" fill="#FAF8F3">{p.label}</text>
          </g>
        </g>
      ))}
    </svg>
  );
}

/* ---------- 4. Geologic timescale with extinctions and index fossils ---------- */
const PERIODS: [string, number, number, string][] = [["Cm", 538.8, 485.4, "#5E8A5A"], ["O", 485.4, 443.8, "#2F7F8A"], ["S", 443.8, 419.2, "#5E9A86"], ["D", 419.2, 358.9, "#B5703F"], ["C", 358.9, 298.9, "#566370"], ["P", 298.9, 251.9, "#B5502F"], ["Tr", 251.9, 201.4, "#7A4B96"], ["J", 201.4, 145, "#1F8A8A"], ["K", 145, 66, "#5F8A3E"], ["Pg", 66, 23, "#A8843F"], ["N", 23, 2.6, "#9A7A2A"], ["Q", 2.6, 0, "#6E6A5A"]];
const EXTINCTIONS: [number, string][] = [[445, "End-Ordovician"], [372, "Late Devonian"], [252, "End-Permian"], [201, "End-Triassic"], [66, "End-Cretaceous"]];
const RANGES: [string, number, number, string][] = [["Trilobites", 521, 252, "#1F8A8A"], ["Fusulinids", 340, 252, "#B5502F"], ["Ammonites", 410, 66, "#7A4B96"]];
const X = (ma: number) => 10 + ((538.8 - ma) / 538.8) * 380;

function PaleoDiagram() {
  return (
    <>
      <svg viewBox="0 0 400 160" className="w-full" role="img" aria-label="Geologic timescale from the Cambrian to today, marking five mass extinctions and the time ranges of trilobites, fusulinids and ammonites">
        {[["Paleozoic", 538.8, 251.9], ["Mesozoic", 251.9, 66], ["Cenozoic", 66, 0]].map(([n, a, b]) => (
          <g key={n as string}>
            <rect x={X(a as number)} y="0" width={X(b as number) - X(a as number) - 1} height="14" fill="currentColor" opacity=".12" />
            <text x={(X(a as number) + X(b as number)) / 2} y="11" fontSize="10" textAnchor="middle" fill="currentColor">{n as string}</text>
          </g>
        ))}
        {PERIODS.map(([n, a, b, c]) => (
          <g key={n}>
            <rect x={X(a)} y="20" width={Math.max(X(b) - X(a) - 1, 2)} height="26" fill={c} />
            {X(b) - X(a) > 14 && <text x={(X(a) + X(b)) / 2} y="37" fontSize="10" textAnchor="middle" fill="#FAF8F3">{n}</text>}
          </g>
        ))}
        {EXTINCTIONS.map(([ma], i) => (
          <g key={ma}>
            <line x1={X(ma)} x2={X(ma)} y1="46" y2="58" stroke="#B5502F" strokeWidth="2" />
            <circle cx={X(ma)} cy="66" r="8" fill="#B5502F" />
            <text x={X(ma)} y="70" fontSize="11" fontWeight="700" textAnchor="middle" fill="#FAF8F3">{i + 1}</text>
          </g>
        ))}
        {RANGES.map(([n, a, b, c], i) => (
          <g key={n}>
            <text x={X(a)} y={96 + i * 22} fontSize="10" fill="currentColor">{n}</text>
            <rect x={X(a)} y={99 + i * 22} width={X(b) - X(a)} height="6" rx="3" fill={c} />
          </g>
        ))}
        <text x="396" y="156" fontSize="9" textAnchor="end" fill="currentColor" opacity=".6">Left = 539 million years ago, right = today</text>
      </svg>
      <p className="mt-2 text-sm">
        {EXTINCTIONS.map(([ma, n], i) => (
          <span key={n} className="mr-3 inline-block"><b className="text-terracotta-500">{i + 1}</b> {n} (~{ma} Ma)</span>
        ))}
      </p>
    </>
  );
}

/* ---------- 5. Interactive stratigraphic column ---------- */
const UNITS: Record<string, [string, string]> = {
  gravel: ["Gravel and soil (youngest)", "By superposition, the top layer was deposited last, so it is the youngest unit here."],
  sandstone: ["Flat sandstone with a fossil", "Original horizontality: these beds are still flat, so they were never tilted. An index fossil inside would tell you their age."],
  unconformity: ["Angular unconformity", "Missing time. The rocks below were tilted and eroded before the sandstone arrived on top."],
  tilted: ["Tilted limestone and shale", "These beds began flat and were tilted later. They are older than the unconformity that cuts across them."],
  dike: ["Granite dike", "Cross-cutting: the dike slices through the tilted beds but stops at the unconformity, so it is younger than the beds and older than the sandstone. A radiometric date on it would pin down that window."],
};

function StrataDiagram() {
  const [sel, setSel] = useState("dike");
  const ring = (id: string) => ({ stroke: sel === id ? "#FAF8F3" : "none", strokeWidth: 3 });
  return (
    <>
      <svg viewBox="0 0 400 270" className="w-full" role="group" aria-label="Stratigraphic column with flat layers on top of tilted layers, separated by an unconformity and cut by a dike. Select a part for details.">
        <defs>
          <pattern id="tilt" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)">
            <rect width="40" height="20" fill="#E2DCCB" /><rect y="20" width="40" height="20" fill="#566370" />
          </pattern>
        </defs>
        <g {...press(() => setSel("tilted"))} aria-label="Tilted limestone and shale"><rect x="10" y="150" width="380" height="120" fill="url(#tilt)" {...ring("tilted")} /></g>
        <g {...press(() => setSel("dike"))} aria-label="Granite dike"><polygon points="170,270 196,270 212,150 190,150" fill="#E7B7A4" stroke="#0E141E" strokeWidth="1.5" {...(sel === "dike" ? { stroke: "#FAF8F3", strokeWidth: 3 } : {})} /></g>
        <g {...press(() => setSel("sandstone"))} aria-label="Flat sandstone"><rect x="10" y="95" width="380" height="55" fill="#C98B5A" {...ring("sandstone")} /><ellipse cx="300" cy="123" rx="16" ry="6" fill="#FAF8F3" stroke="#14615F" strokeWidth="2" /></g>
        <g {...press(() => setSel("gravel"))} aria-label="Gravel and soil"><rect x="10" y="40" width="380" height="55" fill="#6B4A32" {...ring("gravel")} /></g>
        <g {...press(() => setSel("unconformity"))} aria-label="Unconformity"><path d="M10 150 Q70 143 120 151 T230 149 T390 151" fill="none" stroke="#B5502F" strokeWidth={sel === "unconformity" ? 7 : 4} strokeLinecap="round" /></g>
        <g fontSize="11" fill="#FAF8F3" pointerEvents="none"><text x="18" y="72">Gravel</text><text x="18" y="126">Sandstone</text></g>
        <text x="10" y="22" fontSize="11" fill="currentColor">Younger</text>
        <text x="390" y="22" fontSize="11" fill="currentColor" textAnchor="end">Older ↓</text>
      </svg>
      <Caption><b>{UNITS[sel][0]}.</b> {UNITS[sel][1]}</Caption>
    </>
  );
}

const DIAGRAMS: Record<DiagramId, () => ReactNode> = {
  thailand: ThailandDiagram, minerals: MohsDiagram, rocks: RocksDiagram, paleo: PaleoDiagram, strata: StrataDiagram,
};

/* ---------- Hub ---------- */
export default function KnowledgeHub() {
  const [[active, dir], setTab] = useState<[string, number]>([TOPICS[0].id, 1]);
  const t = TOPICS.find((x) => x.id === active)!;
  const Diagram = DIAGRAMS[t.diagram];

  const select = (id: string) => {
    const from = TOPICS.findIndex((x) => x.id === active);
    const to = TOPICS.findIndex((x) => x.id === id);
    if (from !== to) setTab([id, to > from ? 1 : -1]);
  };

  const onTabKey = (e: KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const n = (i + (e.key === "ArrowRight" ? 1 : TOPICS.length - 1)) % TOPICS.length;
    select(TOPICS[n].id);
    document.getElementById(`tab-${TOPICS[n].id}`)?.focus();
  };

  return (
    <section id="knowledge-hub" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Knowledge hub</h2>
      <p className="mt-3 max-w-prose leading-relaxed opacity-80">Five topics, each with a real photo and a diagram you can poke at. Start with Thailand or jump anywhere.</p>

      <div role="tablist" aria-label="Earth science topics" className="mt-8 flex gap-2 overflow-x-auto pb-1">
        {TOPICS.map((x, i) => (
          <button
            key={x.id}
            role="tab"
            id={`tab-${x.id}`}
            aria-selected={active === x.id}
            aria-controls={`panel-${x.id}`}
            tabIndex={active === x.id ? 0 : -1}
            onClick={() => select(x.id)}
            onKeyDown={(e) => onTabKey(e, i)}
            className={`relative shrink-0 rounded-full border px-5 py-2 text-sm font-medium transition ${
              active === x.id ? "border-transparent text-limestone-50" : "border-limestone-300 hover:border-mineral-500 dark:border-slate-850 dark:hover:border-mineral-300"
            }`}
          >
            {active === x.id && <motion.span layoutId="hub-pill" className="absolute inset-0 rounded-full bg-mineral-700" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
            <span className="relative">{x.tab}</span>
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait" custom={dir} initial={false}>
        <motion.div
          key={t.id}
          custom={dir}
          role="tabpanel"
          id={`panel-${t.id}`}
          aria-labelledby={`tab-${t.id}`}
          variants={slide}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28, ease: "easeOut" }}
          className="mt-6 grid gap-6 lg:grid-cols-2"
        >
          <div className="min-w-0 rounded-2xl border border-limestone-300 p-6 dark:border-slate-850">
            <h3 className="font-display text-2xl font-bold"><Glossed text={t.title} /></h3>
            <p className="mt-2 leading-relaxed"><Glossed text={t.tagline} /></p>
            <p className="mt-3 flex gap-2 rounded-lg bg-mineral-500/10 p-3 text-sm text-mineral-700 dark:text-mineral-300">
              <Lightbulb size={18} className="mt-0.5 shrink-0" /> <Glossed text={t.analogy} />
            </p>
            <ul className="mt-5 space-y-4">
              {t.points.map((p, idx) => (
                <motion.li key={p.title} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.12 + idx * 0.06 }} className="border-l-4 border-terracotta-400 pl-4">
                  <b>{p.title}.</b> <span className="opacity-80"><Glossed text={p.text} /></span>
                </motion.li>
              ))}
            </ul>
            <p className="mt-5 text-sm font-semibold text-terracotta-500"><Glossed text={t.takeaway} /></p>
          </div>

          <div className="min-w-0 self-start">
            <div className="rounded-2xl border border-limestone-300 bg-limestone-100 p-4 dark:border-slate-850 dark:bg-slate-850/60">
              <Diagram />
            </div>
            <PhotoCard key={t.photo.file} file={t.photo.file} caption={t.photo.caption} />
          </div>
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

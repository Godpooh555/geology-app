"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight, Camera, Check, ExternalLink, Eye, Flame, RotateCcw, Shapes, Trophy, X } from "lucide-react";
import { ROCK_TYPES, ROCK_TYPE_INFO, SPECIMENS, type RockType, type Specimen } from "@/data/rockLabData";

import { Glossed } from "@/components/GlossaryTerm";

type Phase = "type" | "name" | "result";
const MAX_POINTS = SPECIMENS.length * 5; // 1 (type) + 2 (name) + 2 (bonus for 1 clue)

const item = { hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } };

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function RockIdLab() {
  const [order, setOrder] = useState<Specimen[]>([]);
  const [i, setI] = useState(0);
  const [clues, setClues] = useState(1);
  const [phase, setPhase] = useState<Phase>("type");
  const [typeGuess, setTypeGuess] = useState<RockType | null>(null);
  const [nameGuess, setNameGuess] = useState<Specimen | null>(null);
  const [earned, setEarned] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState(0);
  const [done, setDone] = useState(false);
  const [view, setView] = useState<"photo" | "schematic">("photo");
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const [loaded, setLoaded] = useState<Record<string, boolean>>({});

  useEffect(() => setOrder(shuffle(SPECIMENS)), []);

  const s = order[i];

  const guessType = (t: RockType) => {
    setTypeGuess(t);
    if (t === s.rockType) {
      setScore((x) => x + 1);
      setEarned(1);
      setPhase("name");
    } else {
      setStreak(0);
      setEarned(0);
      setPhase("result");
    }
  };

  const guessName = (sp: Specimen) => {
    setNameGuess(sp);
    if (sp.id === s.id) {
      const pts = 2 + (3 - clues);
      setScore((x) => x + pts);
      setEarned((e) => e + pts);
      setStreak((x) => { setBest((b) => Math.max(b, x + 1)); return x + 1; });
    } else {
      setStreak(0);
    }
    setPhase("result");
  };

  const next = () => {
    if (i + 1 >= order.length) return setDone(true);
    setI(i + 1); setClues(1); setView("photo"); setPhase("type"); setTypeGuess(null); setNameGuess(null); setEarned(0);
  };

  const restart = () => {
    setOrder(shuffle(SPECIMENS));
    setI(0); setClues(1); setView("photo"); setPhase("type"); setTypeGuess(null); setNameGuess(null);
    setEarned(0); setScore(0); setStreak(0); setBest(0); setDone(false);
  };

  const feedback = () => {
    const info = ROCK_TYPE_INFO[s.rockType];
    if (typeGuess !== s.rockType)
      return { ok: false, head: `Not quite. This is ${s.rockType}, not ${typeGuess}.`, body: `${info.why} Look for ${s.tell}.` };
    if (nameGuess?.id === s.id)
      return { ok: true, head: `Correct! It's ${s.name}.`, body: `${info.why} The giveaway: ${s.tell}.` };
    return {
      ok: false,
      head: `Right family, wrong specimen. It's ${s.name}, not ${nameGuess?.name}.`,
      body: `${nameGuess?.name} is known for ${nameGuess?.tell}. This specimen shows ${s.tell}.`,
    };
  };

  const fb = phase === "result" && s ? feedback() : null;

  const stat = "rounded-xl border border-limestone-300 px-4 py-2 dark:border-slate-850";

  return (
    <section id="identify-lab" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-16">
      <h2 className="font-display text-3xl font-bold sm:text-4xl">Identify that rock</h2>
      <p className="mt-3 max-w-prose leading-relaxed opacity-80">
        A mystery specimen sits on your bench. Unlock clues one at a time, name its family, then name the rock.
        Fewer clues means more points.
      </p>

      <div className="mt-6 flex flex-wrap gap-3 text-sm" aria-label="Scoreboard">
        <div className={stat}><span className="opacity-70">Score</span> <b className="ml-1 text-lg">{score}</b></div>
        <div className={`${stat} flex items-center gap-1`}>
          <motion.span key={streak} initial={{ scale: 1.6 }} animate={{ scale: 1 }} className="inline-flex">
            <Flame size={18} className={streak > 0 ? "text-terracotta-500" : "opacity-40"} />
          </motion.span>
          <span className="opacity-70">Streak</span> <b className="ml-1 text-lg">{streak}</b>
        </div>
        <div className={stat}><span className="opacity-70">Best streak</span> <b className="ml-1 text-lg">{best}</b></div>
        <div className={stat}><span className="opacity-70">Specimen</span> <b className="ml-1 text-lg">{Math.min(i + 1, order.length)}/{SPECIMENS.length}</b></div>
      </div>

      {done ? (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-6 rounded-2xl border border-limestone-300 p-8 text-center dark:border-slate-850">
          <Trophy size={36} className="mx-auto text-terracotta-500" />
          <h3 className="mt-3 font-display text-2xl font-bold">Field trip complete</h3>
          <p className="mt-2 opacity-80">You scored {score} of {MAX_POINTS} with a best streak of {best}.</p>
          <button onClick={restart} className="mt-5 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-5 py-2.5 font-semibold text-limestone-50 transition hover:bg-terracotta-600 active:scale-95">
            <RotateCcw size={16} /> Play again
          </button>
        </motion.div>
      ) : !s ? (
        <div className="mt-6 h-80 animate-pulse rounded-2xl bg-limestone-100 dark:bg-slate-850/60" />
      ) : (
        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
          {/* Specimen + clues */}
          <div className="min-w-0 rounded-2xl border border-limestone-300 p-4 dark:border-slate-850">
            {(() => {
              const photoOk = !failed[s.id];
              const showPhoto = view === "photo" && photoOk;
              return (
                <>
                  <motion.div
                    key={s.id}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1, boxShadow: fb ? `0 0 0 4px ${fb.ok ? "#1F8A8A" : "#B5502F"}` : "0 0 0 0px rgba(0,0,0,0)" }}
                    transition={{ duration: 0.35 }}
                    role="img"
                    aria-label={showPhoto ? "Photograph of the mystery specimen" : "Texture schematic of the mystery specimen"}
                    className="relative h-52 overflow-hidden rounded-xl border border-black/10 shadow-inner sm:h-64"
                    style={s.cssPattern}
                  >
                    <AnimatePresence>
                      {showPhoto && (
                        <motion.div key="photo" className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: loaded[s.id] ? 1 : 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }}>
                          <Image
                            src={s.realImageUrl}
                            alt=""
                            fill
                            unoptimized
                            sizes="(min-width: 1024px) 480px, 100vw"
                            className="object-cover"
                            onLoad={() => setLoaded((l) => ({ ...l, [s.id]: true }))}
                            onError={() => setFailed((f) => ({ ...f, [s.id]: true }))}
                          />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>

                  <div className="mt-3 inline-flex rounded-full border border-limestone-300 p-1 text-sm dark:border-slate-850" role="group" aria-label="Specimen view">
                    {([["photo", "Hand sample photo", Camera], ["schematic", "Texture schematic", Shapes]] as const).map(([v, label, Icon]) => (
                      <button
                        key={v}
                        onClick={() => setView(v)}
                        disabled={v === "photo" && !photoOk}
                        aria-pressed={view === v || (v === "schematic" && !photoOk)}
                        className={`relative inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-medium transition disabled:opacity-40 ${
                          (view === v && (v === "schematic" || photoOk)) || (v === "schematic" && !photoOk) ? "text-limestone-50" : "hover:text-terracotta-500"
                        }`}
                      >
                        {((view === v && (v === "schematic" || photoOk)) || (v === "schematic" && !photoOk)) && (
                          <motion.span layoutId="specimen-view" className="absolute inset-0 rounded-full bg-mineral-700" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
                        )}
                        <Icon size={14} className="relative" /> <span className="relative">{label}</span>
                      </button>
                    ))}
                  </div>
                  {!photoOk && <p className="mt-2 text-xs opacity-70">The photo could not load, so the schematic is shown instead.</p>}
                  {fb && photoOk && (
                    <a href={s.photoPage} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs opacity-70 hover:text-terracotta-500 hover:opacity-100">
                      Photo: {s.photoCredit} <ExternalLink size={12} />
                    </a>
                  )}
                </>
              );
            })()}
            <p className="mt-4 text-sm font-semibold">Clues ({clues} of 3)</p>
            <ul className="mt-2 space-y-2">
              <AnimatePresence initial={false}>
                {s.visualClues.slice(0, clues).map((c, idx) => (
                  <motion.li key={`${s.id}-${idx}`} initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="flex gap-2 overflow-hidden text-sm leading-snug">
                    <Eye size={16} className="mt-0.5 shrink-0 text-mineral-500 dark:text-mineral-300" /> <Glossed text={c} />
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            {phase !== "result" && clues < 3 && (
              <button onClick={() => setClues((c) => c + 1)} className="mt-4 rounded-full border border-limestone-300 px-4 py-1.5 text-sm font-medium transition hover:border-mineral-500 active:scale-95 dark:border-slate-850 dark:hover:border-mineral-300">
                Reveal next clue (costs 1 bonus point)
              </button>
            )}
          </div>

          {/* Deduction steps */}
          <div className="min-w-0 rounded-2xl border border-limestone-300 p-6 dark:border-slate-850" aria-live="polite">
            <AnimatePresence mode="wait">
              {phase === "type" && (
                <motion.div key="type" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                  <h3 className="font-display text-xl font-bold">Step 1: Which rock family?</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {ROCK_TYPES.map((t) => (
                      <button key={t} onClick={() => guessType(t)} className="flex items-center gap-3 rounded-xl border border-limestone-300 p-4 text-left transition hover:border-terracotta-500 active:scale-[0.98] dark:border-slate-850">
                        <span className="h-4 w-4 shrink-0 rounded-full" style={{ background: ROCK_TYPE_INFO[t].color }} />
                        <span><b className="block">{t}</b><span className="text-sm opacity-75">{ROCK_TYPE_INFO[t].blurb}</span></span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {phase === "name" && (
                <motion.div key="name" initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }}>
                  <p className="flex items-center gap-2 text-sm font-medium text-mineral-700 dark:text-mineral-300"><Check size={16} /> Yes, it's {s.rockType}. +1 point.</p>
                  <h3 className="mt-2 font-display text-xl font-bold">Step 2: Which {s.rockType === "Mineral" ? "mineral" : `${s.rockType.toLowerCase()} rock`}?</h3>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {SPECIMENS.filter((x) => x.rockType === s.rockType).map((x) => (
                      <button key={x.id} onClick={() => guessName(x)} className="rounded-xl border border-limestone-300 p-4 font-semibold transition hover:border-terracotta-500 active:scale-[0.98] dark:border-slate-850">
                        {x.name}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {phase === "result" && fb && (
                <motion.div key="result" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.09 } } }}>
                  <motion.p variants={item} className={`flex items-start gap-2 font-display text-xl font-bold ${fb.ok ? "text-mineral-700 dark:text-mineral-300" : "text-terracotta-500"}`}>
                    <motion.span initial={{ scale: 0, rotate: -45 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: "spring", stiffness: 400, damping: 14 }} className="mt-1 inline-flex shrink-0">
                      {fb.ok ? <Check size={20} /> : <X size={20} />}
                    </motion.span>
                    {fb.head}
                  </motion.p>
                  <motion.p variants={item} className="mt-2 leading-relaxed"><Glossed text={fb.body} /></motion.p>
                  <motion.dl variants={item} className="mt-4 space-y-3 text-sm">
                    <div><dt className="font-semibold">How it formed</dt><dd className="opacity-80"><Glossed text={s.formationStory} /></dd></div>
                    <div><dt className="font-semibold">Where you meet it</dt><dd className="opacity-80">{s.realWorldUse}</dd></div>
                  </motion.dl>
                  <motion.p variants={item} className="mt-4 text-sm font-semibold">+{earned} points this round</motion.p>
                  <motion.button variants={item} onClick={next} className="mt-4 inline-flex items-center gap-2 rounded-full bg-terracotta-500 px-5 py-2.5 font-semibold text-limestone-50 transition hover:bg-terracotta-600 active:scale-95">
                    {i + 1 >= order.length ? "See results" : "Next specimen"} <ArrowRight size={16} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      )}
    </section>
  );
}

"use client";
import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { GLOSSARY, GLOSSARY_BY_ID } from "@/data/glossary";

interface Pos { left: number; width: number; top?: number; bottom?: number }

/**
 * Inline glossary term. Mouse: hover to preview, click to pin.
 * Touch/keyboard: tap, Enter or Space to toggle. Escape, outside tap or scroll closes.
 * The popover is portaled to <body> so animated parents can't clip or offset it.
 */
export default function GlossaryTerm({ id, children }: { id: string; children?: ReactNode }) {
  const entry = GLOSSARY_BY_ID[id];
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState<Pos | null>(null);
  const pinned = useRef(false);
  const btn = useRef<HTMLButtonElement>(null);
  const tipId = useId();

  useEffect(() => setMounted(true), []);

  const show = useCallback(() => {
    const el = btn.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const width = Math.min(280, window.innerWidth - 16);
    const left = Math.min(Math.max(8, r.left + r.width / 2 - width / 2), window.innerWidth - width - 8);
    const placeBelow = window.innerHeight - r.bottom > 150 || r.top < 150;
    setPos(placeBelow ? { left, width, top: r.bottom + 8 } : { left, width, bottom: window.innerHeight - r.top + 8 });
    setOpen(true);
  }, []);

  const hide = useCallback(() => {
    pinned.current = false;
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      const t = e.target as Element;
      if (!btn.current?.contains(t) && !t.closest("[data-glossary-tip]")) hide();
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
    };
  }, [open, hide]);

  if (!entry) return <>{children}</>;

  return (
    <>
      <button
        ref={btn}
        type="button"
        aria-describedby={open ? tipId : undefined}
        aria-expanded={open}
        onPointerEnter={(e) => e.pointerType === "mouse" && show()}
        onPointerLeave={(e) => e.pointerType === "mouse" && !pinned.current && setOpen(false)}
        onFocus={show}
        onBlur={() => !pinned.current && setOpen(false)}
        onClick={() => {
          if (open && pinned.current) return hide();
          pinned.current = true;
          show();
        }}
        className="inline cursor-help rounded-sm py-0.5 text-left underline decoration-terracotta-500 decoration-dotted decoration-2 underline-offset-4 transition hover:bg-terracotta-500/10"
      >
        {children ?? entry.term}
      </button>
      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && pos && (
              <motion.div
                key="tip"
                id={tipId}
                role="tooltip"
                data-glossary-tip
                initial={{ opacity: 0, y: pos.top !== undefined ? -4 : 4, scale: 0.97 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                style={{ position: "fixed", left: pos.left, top: pos.top, bottom: pos.bottom, width: pos.width }}
                className="z-50 rounded-xl border border-limestone-300 bg-limestone-50 p-3 text-sm leading-snug text-slate-850 shadow-xl dark:border-slate-850 dark:bg-slate-850 dark:text-limestone-100"
              >
                <b className="block font-display text-base text-terracotta-500">{entry.term}</b>
                {entry.definition}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

/* ---- Auto-link glossary words inside a plain string (first occurrence of each term) ---- */
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PATTERNS = GLOSSARY.flatMap((e) => e.match.map((m) => ({ m: m.toLowerCase(), id: e.id }))).sort((a, b) => b.m.length - a.m.length);
const LOOKUP = new Map(PATTERNS.map((p) => [p.m, p.id]));
const REGEX = new RegExp(`\\b(${PATTERNS.map((p) => esc(p.m)).join("|")})\\b`, "gi");

export function Glossed({ text }: { text: string }) {
  const seen = new Set<string>();
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(REGEX)) {
    const id = LOOKUP.get(m[0].toLowerCase());
    const at = m.index ?? 0;
    if (!id || seen.has(id)) continue;
    seen.add(id);
    if (at > last) out.push(text.slice(last, at));
    out.push(<GlossaryTerm key={at} id={id}>{m[0]}</GlossaryTerm>);
    last = at + m[0].length;
  }
  out.push(text.slice(last));
  return <span>{out}</span>;
}

import { useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { TextMorph } from "torph/react";
import { cn } from "@/lib/utils";

/* The three moves every component shares. Use these before writing a new animation. */
const OUT = [0.22, 1, 0.36, 1] as const;

/** A number or short label that changes in place. Only the characters that differ move. */
export const Morph = ({ children, className }: { children: string | number; className?: string }) => <TextMorph duration={350} className={className}>{String(children)}</TextMorph>;

/** Timing for width, height and position. Motion's own reduced-motion setting covers transforms only, so sizes ask here. */
export function useSize(duration = 0.25) {
  return { duration: useReducedMotion() ? 0 : duration, ease: OUT };
}

/** Opens and closes content on its real height, so what is below moves with it. */
export function Fold({ open, id, label, children }: { open: boolean; id?: string; label?: string; children: ReactNode }) {
  const t = useSize();
  return (
    <AnimatePresence initial={false}>
      {open && <motion.div id={id} role={label && "region"} aria-labelledby={label} transition={t} initial={{ height: 0, opacity: 0, overflow: "hidden" }} animate={{ height: "auto", opacity: 1, transitionEnd: { overflow: "visible" } }} exit={{ height: 0, opacity: 0, overflow: "hidden" }}>{children}</motion.div>}
    </AnimatePresence>
  );
}

/** Content that replaces other content: a tab, a view, a step. The old part goes at once and the new one floats up. Still on first load. */
export function FloatIn({ id, y = 8, delay = 0, className, children }: { id: string | number; y?: number; delay?: number; className?: string; children: ReactNode }) {
  const [first] = useState(id), [moved, setMoved] = useState(false);
  if (!moved && id !== first) setMoved(true);
  return <motion.div key={id} initial={moved ? { opacity: 0, y } : false} animate={{ opacity: 1, y: 0 }} transition={{ duration: y > 10 ? 0.35 : 0.25, delay, ease: OUT }} className={className}>{children}</motion.div>;
}

/** Turns an icon when something opens: 180 for a chevron down, 90 for a chevron right, 45 for a plus. */
export const Turn = ({ on, by = 180, className, children }: { on: boolean; by?: number; className?: string; children: ReactNode }) => (
  <motion.span aria-hidden initial={false} animate={{ rotate: on ? by : 0 }} transition={{ duration: 0.25, ease: OUT }} className={cn("inline-grid shrink-0 place-items-center", className)}>{children}</motion.span>
);

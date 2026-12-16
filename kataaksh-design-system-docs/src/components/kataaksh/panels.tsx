import { useEffect, useId, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { PanelLeft } from "lucide-react";
import { cn, dragLock } from "@/lib/utils";
import { motion } from "motion/react";
import { useSize } from "./motion";
import { IconButton } from "./kit";

/* ── Resizable panel: drag, double-click to reset, Ctrl + \ to close ── */
export function ResizablePanel({ side, children, label = "Sidebar", start = 220, min = 180, max = 320 }: { side: ReactNode; children: (toggle: ReactNode) => ReactNode; label?: string; start?: number; min?: number; max?: number }) {
  const [w, setW] = useState(start), [open, setOpen] = useState(true), [live, setLive] = useState(false), id = useId(), root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === "\\" && (e.ctrlKey || e.metaKey) && root.current?.matches(":hover, :focus-within")) { e.preventDefault(); setOpen((o) => !o); } };
    addEventListener("keydown", key); return () => removeEventListener("keydown", key);
  }, []);
  const size = useSize(0.2);
  const fit = (n: number) => Math.round(Math.min(max, Math.max(min, n)));
  const down = (e: PointerEvent<HTMLDivElement>) => {
    if (e.button) return;
    const x = e.clientX, from = w, el = e.currentTarget; el.setPointerCapture(e.pointerId); dragLock("col-resize"); setLive(true);
    const move = (m: Event) => { const n = from + (m as globalThis.PointerEvent).clientX - x; if (n < min - 70) setOpen(false); else { setOpen(true); setW(fit(n)); } };
    const end = () => { setLive(false); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", end); el.removeEventListener("pointercancel", end); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  };
  const key = (e: KeyboardEvent) => { const n = { ArrowLeft: w - 16, ArrowRight: w + 16, Home: min, End: max }[e.key]; if (n !== undefined) { e.preventDefault(); setOpen(true); setW(fit(n)); } if (e.key === "Enter") setOpen(!open); };
  return (
    <div ref={root} className="flex h-full min-h-0 w-full">
      <motion.div id={id} inert={!open} initial={false} animate={{ width: open ? w : 0 }} transition={live ? { duration: 0 } : size} className="shrink-0 overflow-hidden"><div className="h-full" style={{ width: w }}>{side}</div></motion.div>
      <div role="separator" aria-orientation="vertical" aria-label={`${label} width`} aria-controls={id} aria-valuemin={min} aria-valuemax={max} aria-valuenow={open ? w : min} aria-valuetext={open ? `${w} pixels` : "Closed"} tabIndex={0} onPointerDown={down} onKeyDown={key} onDoubleClick={() => { setOpen(true); setW(start); }} className="group/edge relative z-10 -mx-1.5 w-3 shrink-0 cursor-col-resize outline-none">
        <span className={cn("absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-[var(--k-line)] transition-[width,background-color] duration-150 group-hover/edge:w-[3px] group-hover/edge:bg-[var(--k-ink-disabled)] group-focus-visible/edge:w-[3px] group-focus-visible/edge:bg-[var(--k-blue)]", live && "!w-[3px] !bg-[var(--k-ink-disabled)]")} />
        {!live && <span aria-hidden className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-lg bg-[var(--k-ink)] px-2.5 py-1.5 text-xs leading-[18px] text-[var(--k-on-ink)] opacity-0 transition-opacity duration-150 group-hover/edge:opacity-100 group-hover/edge:delay-500 group-focus-visible/edge:opacity-100 [&_i]:not-italic [&_i]:opacity-65"><span className="block">Resize <i>Drag</i></span><span className="block">Reset <i>Double-click</i></span><span className="block">{open ? "Close" : "Open"} <i>Ctrl + \</i></span></span>}
      </div>
      <div className="min-w-0 flex-1">{children(<IconButton label={open ? `Close ${label.toLowerCase()}` : `Open ${label.toLowerCase()}`} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}><PanelLeft /></IconButton>)}</div>
    </div>
  );
}

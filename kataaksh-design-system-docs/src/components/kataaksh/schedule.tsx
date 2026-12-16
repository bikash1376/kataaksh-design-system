import { useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { cn, dragLock } from "@/lib/utils";
import { motion } from "motion/react";
import { useSize } from "./motion";

/** Where something stands now, and where it will be. `goal` is what was asked for. */
export function ChangeBar({ now, then, goal, label, color = "var(--k-indigo)" }: { now: number; then: number; goal: number; label: string; color?: string }) {
  const short = goal - then > 0.5, r = Math.round, size = useSize();
  return (
    <div role="img" aria-label={`${label}: ${r(now)}% now, ${r(then)}% then${short ? `, ${r(goal - then)}% under the ${r(goal)}% asked for` : ""}`} className="grid grid-cols-[34px_1fr_38px] items-center gap-2 text-[13px] tabular-nums">
      <span className="text-right text-[var(--k-ink-2)]">{r(now)}%</span>
      <span className="relative h-2.5 overflow-hidden rounded-full bg-[var(--k-bg-mute)]">
        <span className="absolute inset-y-0 left-0 bg-[var(--k-ink-faint)]" style={{ width: `${now}%` }} />
        <motion.span initial={false} animate={{ left: `${now}%`, width: `${then - now}%` }} transition={size} className="absolute inset-y-0 border-l-2 border-[var(--k-bg)]" style={{ background: color }} />
        {short && <motion.span initial={{ opacity: 0, left: `${then}%`, width: `${goal - then}%` }} animate={{ opacity: 1, left: `${then}%`, width: `${goal - then}%` }} transition={size} className="absolute inset-y-0 border-l-2 border-[var(--k-bg)]" style={{ background: "repeating-linear-gradient(135deg, var(--k-blocked-fill) 0 2px, transparent 2px 5px)" }} />}
      </span>
      <span className={cn("font-medium", short && "text-[var(--k-red-tx)]")}>{r(then)}%</span>
    </div>
  );
}

export type Slot = { id: string; title: string; note?: ReactNode; from: number; to: number; blocks: [number, number][]; bad?: boolean };
type Words = { span: string; block: string; end: string };

function End({ row, slots, clock, word, onMove }: { row: Slot; slots: number; clock: (i: number) => string; word: string; onMove?: (to: number) => void }) {
  const [live, setLive] = useState(false), fit = (n: number) => Math.min(slots, Math.max(row.from + 1, n)), left = `${(row.to / slots) * 100}%`;
  const time = <span className={cn("whitespace-nowrap text-[13px] tabular-nums", live ? "font-semibold" : "font-medium", row.bad && "text-[var(--k-red-tx)]")}>{clock(row.to)}</span>;
  if (!onMove) return <span className="absolute inset-y-0 flex items-center pl-2" style={{ left }}>{time}</span>;
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.button) return;
    const el = e.currentTarget, box = el.parentElement!.getBoundingClientRect(); el.setPointerCapture(e.pointerId); dragLock("ew-resize"); setLive(true);
    const move = (m: globalThis.PointerEvent) => onMove(fit(Math.round(((m.clientX - box.left) / box.width) * slots)));
    const end = () => { setLive(false); el.removeEventListener("pointermove", move); el.removeEventListener("pointerup", end); el.removeEventListener("pointercancel", end); };
    el.addEventListener("pointermove", move); el.addEventListener("pointerup", end); el.addEventListener("pointercancel", end);
  };
  const key = (e: KeyboardEvent) => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); onMove(fit(row.to + d)); } };
  return (
    <button type="button" role="slider" aria-label={`${row.title}, ${word.toLowerCase()}`} aria-valuemin={row.from + 1} aria-valuemax={slots} aria-valuenow={row.to} aria-valuetext={clock(row.to)} onPointerDown={down} onKeyDown={key} className="absolute inset-y-0 z-10 -ml-2.5 flex touch-none items-center gap-1 rounded-md pr-1 !cursor-ew-resize" style={{ left }}>
      <span aria-hidden className={cn("grid h-6 w-3 place-items-center rounded-[4px] border bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-raise)] transition-colors", live && "border-[var(--k-ink)]")}><span className="h-2.5 w-[3px] border-x border-[var(--k-ink-faint)]" /></span>{time}
    </button>
  );
}

/** One row per thing, hours across. Unbroken blocks, the hours on top, and a key that names every mark. */
export function Schedule({ rows, slots, clock, ticks, band, words, onEnd, onOpen, onHover, label }: { rows: Slot[]; slots: number; clock: (i: number) => string; ticks: number[]; band?: { from: number; to: number; label: string }; words: Words; onEnd?: (id: string, to: number) => void; onOpen?: (id: string) => void; onHover?: (id: string | null) => void; label: string }) {
  const size = useSize(0.2);
  const pc = (n: number) => `${(n / slots) * 100}%`, cols = "grid grid-cols-[132px_minmax(0,1fr)] sm:grid-cols-[168px_minmax(0,1fr)]";
  const long = ([a, b]: [number, number]) => { const h = (b - a) / 2; return `${h} h`; };
  return (
    <div>
      <ul aria-label="What the marks mean" className="mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] text-[var(--k-ink-2)]">
        <li className="flex items-center gap-1.5"><i className="h-3 w-5 rounded-[4px] bg-[var(--k-bg-mute)]" />{words.span}</li><li className="flex items-center gap-1.5"><i className="h-3 w-5 rounded-[4px] bg-[var(--k-indigo)]" />{words.block}</li>
        <li className="flex items-center gap-1.5"><i className="grid h-3.5 w-2 place-items-center rounded-[3px] border bg-[var(--k-bg-raise)]" />{words.end}{onEnd && ", drag to change"}</li>
      </ul>
      <div role="region" aria-label={label} tabIndex={0} className="overflow-x-auto"><div className="relative min-w-[620px]">
        <div aria-hidden className={cn(cols, "h-8 border-b")}><span className="sticky left-0 z-20 bg-[var(--k-bg)]" /><div className="relative mr-16">{ticks.map((t) => <span key={t} className={cn("absolute bottom-1.5 text-xs tabular-nums text-[var(--k-ink-2)]", t && "-translate-x-1/2")} style={{ left: pc(t) }}>{clock(t)}</span>)}</div></div>
        <div aria-hidden className={cn(cols, "pointer-events-none absolute inset-x-0 bottom-0 top-8")}><span /><div className="relative mr-16">{band && <span className="absolute inset-y-0 bg-[var(--k-bg-soft)]" style={{ left: pc(band.from), width: pc(band.to - band.from) }} />}{ticks.map((t) => <span key={t} className="absolute inset-y-0 w-px bg-[var(--k-line-soft)]" style={{ left: pc(t) }} />)}</div></div>
        {band && <div aria-hidden className={cn(cols, "relative h-7")}><span /><div className="relative mr-16"><span className="absolute top-1.5 px-2 text-xs font-medium text-[var(--k-ink-2)]" style={{ left: pc(band.from) }}>{band.label}</span></div></div>}
        <ul className="relative">{rows.map((r) => (
          <li key={r.id} onPointerEnter={() => onHover?.(r.id)} onPointerLeave={() => onHover?.(null)} className={cn(cols, "h-12 items-center border-b border-[var(--k-line-soft)]")}>
            <span className="sticky left-0 z-20 flex h-full items-center bg-[var(--k-bg)]"><button type="button" onClick={() => onOpen?.(r.id)} className="min-w-0 rounded py-1 pr-3 text-left text-sm hover:underline"><span className="block truncate font-medium">{r.title}</span>{r.note && <span className="block truncate text-[13px] leading-4 text-[var(--k-ink-2)]">{r.note}</span>}</button></span>
            <div className="relative mr-16 h-8">
              <motion.span initial={false} animate={{ left: pc(r.from), width: pc(r.to - r.from) }} transition={size} className="absolute inset-y-1 rounded-md bg-[var(--k-bg-mute)]" />
              {r.blocks.map((b, i) => <motion.span key={i} initial={false} animate={{ left: pc(b[0]), width: pc(b[1] - b[0]) }} transition={size} title={`${clock(b[0])} to ${clock(b[1])}`} className="absolute inset-y-1 flex items-center justify-center overflow-hidden rounded-md bg-[var(--k-indigo)] text-xs font-medium tabular-nums text-[var(--k-on-hue)]">{b[1] - b[0] > 2 && <span aria-hidden>{long(b)}</span>}</motion.span>)}
              <span className="sr-only">{words.block} {r.blocks.map(([a, b]) => `${clock(a)} to ${clock(b)}`).join(", ") || "never"}.</span>
              <End row={r} slots={slots} clock={clock} word={words.end} onMove={onEnd && ((t) => onEnd(r.id, t))} />
            </div>
          </li>))}</ul>
      </div></div>
    </div>
  );
}

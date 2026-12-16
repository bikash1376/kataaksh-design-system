import { useEffect, useId, useState } from "react";
import { Slider } from "@/components/ui/slider";
import { cn } from "@/lib/utils";

type Base = { label: string; unit?: string; min?: number; max?: number; step?: number; hint?: string; size?: "sm" | "lg"; format?: (n: number) => string };

/** One value: drag it, or click the number and type. `mark` points at a value worth choosing. */
export function SliderField({ label, value, onChange, unit = "", min = 0, max = 100, step = 1, hint, size = "sm", mark }: Base & { value: number; onChange: (n: number) => void; mark?: { value: number; label: string } }) {
  const id = useId(), [text, setText] = useState(String(value)), lg = size === "lg", thumb = lg ? 20 : 16;
  useEffect(() => setText(String(value)), [value]);
  const save = () => { const n = Number(text); if (text.trim() === "" || Number.isNaN(n)) return setText(String(value)); const fit = Math.min(max, Math.max(min, min + Math.round((n - min) / step) * step)); setText(String(fit)); if (fit !== value) onChange(fit); };
  return (
    <div className="w-full">
      <div className={cn("flex items-center justify-between gap-3", lg ? "text-base" : "text-sm")}>
        <label htmlFor={id} className="font-medium">{label}</label>
        <span className="flex h-7 items-center rounded-md border border-transparent px-1.5 tabular-nums transition-colors focus-within:border-[var(--k-blue)] hover:border-[var(--k-line-strong)] focus-within:hover:border-[var(--k-blue)]">
          <input id={id} inputMode="numeric" value={text} aria-label={`${label}, exact number${unit && ` in ${unit.trim()}`}`} onFocus={(e) => e.target.select()} onChange={(e) => setText(e.target.value)} onBlur={save} onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); if (e.key === "Escape") setText(String(value)); }} style={{ width: `${Math.max(2, text.length)}ch` }} className="bg-transparent text-right font-medium outline-none" />{unit && <span className="whitespace-pre text-[var(--k-ink-2)]">{unit}</span>}
        </span>
      </div>
      <div className="relative">
        <Slider size={size} value={value} min={min} max={max} step={step} thumbLabels={[label]} valueText={(n) => `${n}${unit}`} onValueChange={(v) => onChange(v as number)} />
        {mark && mark.value !== value && <span aria-hidden className="pointer-events-none absolute top-1/2 h-3 w-0.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--k-ink-2)]" style={{ left: `calc(${thumb / 2}px + ${(mark.value - min) / (max - min)} * (100% - ${thumb}px))` }} />}
      </div>
      {mark && mark.value !== value ? <button type="button" onClick={() => onChange(mark.value)} className="mt-0.5 rounded text-left text-[13px] leading-snug text-[var(--k-indigo-tx)] underline-offset-2 hover:underline">{mark.label}</button> : hint && <p className="mt-0.5 text-[13px] leading-snug text-[var(--k-ink-2)]">{hint}</p>}
    </div>
  );
}

/** Two values: the lowest and the highest allowed. */
export function RangeSlider({ label, value, onChange, min = 0, max = 100, step = 1, hint, size = "sm", format = String, ends = ["Lowest", "Highest"] }: Base & { value: [number, number]; onChange: (v: [number, number]) => void; ends?: [string, string] }) {
  return (
    <div className="w-full">
      <div className={cn("flex items-baseline justify-between gap-3", size === "lg" ? "text-base" : "text-sm")}><span className="font-medium">{label}</span><output className="font-medium tabular-nums">{format(value[0])} to {format(value[1])}</output></div>
      <Slider size={size} value={value} min={min} max={max} step={step} minStepsBetweenValues={1} thumbLabels={ends.map((e) => `${label}, ${e.toLowerCase()}`)} valueText={format} onValueChange={(v) => onChange([...(v as number[])] as [number, number])} className="mt-1" />
      {hint && <p className="mt-0.5 text-[13px] leading-snug text-[var(--k-ink-2)]">{hint}</p>}
    </div>
  );
}

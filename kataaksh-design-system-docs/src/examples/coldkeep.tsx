import { useEffect, useId, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, CircleAlert, CircleCheck, DoorOpen, Menu, Phone, Snowflake, TriangleAlert, Warehouse, X } from "lucide-react";
import { Button, Segmented, Tag } from "@/components/kataaksh/kit";
import { FeatureCard, SectionHeader, SplitSection } from "@/components/kataaksh/site";
import { ThemeToggle } from "@/components/docs/mode";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

/* ── Loads. Each is a list of [hour, °C] the trace passes through. Facts: FACTS.md ── */
type Load = { id: string; what: string; from: string; to: string; lo: number; hi: number; axis: [number, number]; hours: number; now: number; start: number; points: [number, number][]; stops: [number, string][]; doors: [number, number][]; state: "warming" | "arrived" | "moving"; note: string };
const LOADS: Load[] = [
  { id: "CK-204", what: "Vaccines", from: "Pune", to: "Nagpur", lo: 2, hi: 8, axis: [0, 12], hours: 14, now: 9.5, start: 18, state: "warming", note: "The cooler lost power at 02:10",
    points: [[0, 4.6], [1, 4.1], [2.5, 4.4], [4, 3.9], [5, 4.2], [5.4, 6.3], [6, 5.1], [7, 4.3], [8.1, 4.5], [8.6, 5.4], [9, 6.2], [9.5, 7.1], [10.4, 9.1], [12, 10.4], [14, 11.2]], stops: [[0, "Pune"], [5.2, "Aurangabad"], [10, "Akola"], [14, "Nagpur"]], doors: [[5, 14]] },
  { id: "CK-198", what: "Ice cream", from: "Mumbai", to: "Surat", lo: -30, hi: -18, axis: [-28, -12], hours: 6, now: 6, start: 5, state: "arrived", note: "Never above −19.1°",
    points: [[0, -22.4], [1, -23.2], [2, -22.6], [2.8, -23], [3.2, -19.1], [3.8, -21.6], [4.6, -22.8], [6, -22.3]], stops: [[0, "Mumbai"], [3, "Vapi"], [6, "Surat"]], doors: [[3, 9]] },
  { id: "CK-211", what: "Cut roses", from: "Nashik", to: "Hyderabad", lo: 1, hi: 4, axis: [-1, 7], hours: 13, now: 5.5, start: 21, state: "moving", note: "Above 4° for 20 minutes in Solapur",
    points: [[0, 2.4], [1.5, 2.1], [3, 2.6], [4.2, 2.3], [4.6, 4.9], [5, 3.6], [5.5, 2.7], [7, 2.4], [10, 2.2], [13, 2.4]], stops: [[0, "Nashik"], [4.4, "Solapur"], [13, "Hyderabad"]], doors: [[4.3, 26]] },
];
const STATE = { warming: { word: "Warming", Icon: TriangleAlert, bg: "var(--k-red-bg)", tx: "var(--k-red-tx)" }, arrived: { word: "Arrived cold", Icon: CircleCheck, bg: "var(--k-green-bg)", tx: "var(--k-green-tx)" }, moving: { word: "On the road", Icon: Snowflake, bg: "var(--k-blue-bg)", tx: "var(--k-blue-tx)" } };
const at = (l: Load, h: number) => { const i = Math.max(1, l.points.findIndex(([x]) => x >= h)), [a, u] = l.points[i - 1], [b, v] = l.points[i], k = Math.min(1, Math.max(0, (h - a) / (b - a))), s = k * k * (3 - 2 * k); return u + (v - u) * s; };
const deg = (n: number) => `${n.toFixed(1).replace("-", "−")}°`;
const time = (l: Load, h: number) => { const m = Math.round((l.start + h) * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };
const place = (l: Load, h: number) => { const i = l.stops.findIndex(([x]) => x > h), near = l.stops.find(([x]) => Math.abs(x - h) < 0.3); return near ? `At ${near[1]}` : i < 0 ? `At ${l.to}` : `${l.stops[i - 1][1]} to ${l.stops[i][1]}`; };
const safe = (l: Load, t: number) => t >= l.lo && t <= l.hi;

/** Width of an element, so the chart is drawn at its real size and text never stretches. */
export function useWidth() {
  const ref = useRef<HTMLDivElement>(null), [w, setW] = useState(800);
  useEffect(() => { const o = new ResizeObserver(([e]) => setW(Math.max(120, e.contentRect.width))); if (ref.current) o.observe(ref.current); return () => o.disconnect(); }, []);
  return [ref, w] as const;
}

/* ── The picture: one load, its whole road ── */
function Trace({ load, hour, onHour, height = 250 }: { load: Load; hour: number; onHour: (h: number) => void; height?: number }) {
  const [ref, w] = useWidth(), id = useId(), L = 38, R = 10, T = 12, B = 30, [lo, hi] = load.axis;
  const x = (h: number) => L + (h / load.hours) * (w - L - R), y = (t: number) => T + ((hi - t) / (hi - lo)) * (height - T - B);
  const line = (a: number, b: number) => Array.from({ length: 141 }, (_, i) => a + ((b - a) * i) / 140).map((h, i) => `${i ? "L" : "M"}${x(h).toFixed(1)} ${y(at(load, h)).toFixed(1)}`).join("");
  const top = y(Math.min(hi, load.hi)), low = y(Math.max(lo, load.lo)), t = at(load, hour), ok = safe(load, t), ahead = hour > load.now + 0.01;
  const pick = (e: PointerEvent) => { const r = ref.current!.getBoundingClientRect(); onHour(Math.min(load.hours, Math.max(0, ((e.clientX - r.left - L) / (w - L - R)) * load.hours))); };
  const key = (e: KeyboardEvent) => { const d = { ArrowRight: 0.25, ArrowUp: 0.25, ArrowLeft: -0.25, ArrowDown: -0.25, PageUp: 1, PageDown: -1, Home: -99, End: 99 }[e.key]; if (d) { e.preventDefault(); onHour(Math.min(load.hours, Math.max(0, hour + d))); } };
  return (
    <div ref={ref} role="slider" tabIndex={0} aria-label={`Temperature of ${load.what} from ${load.from} to ${load.to}`} aria-valuemin={0} aria-valuemax={load.hours} aria-valuenow={+hour.toFixed(2)} aria-valuetext={`${time(load, hour)}, ${deg(t)}, ${ok ? "inside" : "outside"} the limits, ${place(load, hour)}${ahead ? ", forecast" : ""}`}
      onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pick(e); }} onPointerMove={(e) => { if (e.pointerType === "mouse" || e.buttons) pick(e); }} onKeyDown={key} className="w-full cursor-ew-resize touch-pan-y select-none rounded-lg">
      <svg width={w} height={height} className="block overflow-visible" aria-hidden>
        <defs><clipPath id={`${id}in`}><rect x={0} y={top} width={w} height={low - top} /></clipPath><clipPath id={`${id}out`}><rect x={0} y={-20} width={w} height={top + 20} /><rect x={0} y={low} width={w} height={height} /></clipPath></defs>
        <rect x={L} y={top} width={w - L - R} height={low - top} fill="var(--k-green-bg)" rx={4} />
        {[load.hi, ...(load.lo > lo ? [load.lo] : [])].map((v) => <g key={v}><line x1={L} x2={w - R} y1={y(v)} y2={y(v)} stroke="var(--k-done-fill)" strokeDasharray="3 4" /><text x={L - 8} y={y(v) + 4} textAnchor="end" className="fill-[var(--k-ink-2)] text-xs tabular-nums">{String(v).replace("-", "−")}°</text></g>)}
        {load.stops.map(([h, n], i) => <g key={n}><circle cx={x(h)} cy={height - B + 8} r={3} fill="var(--k-ink-faint)" /><text x={x(h)} y={height - 5} textAnchor={i === 0 ? "start" : i === load.stops.length - 1 ? "end" : "middle"} className="fill-[var(--k-ink-2)] text-xs">{n}</text></g>)}
        <line x1={L} x2={w - R} y1={height - B + 8} y2={height - B + 8} stroke="var(--k-line-strong)" />
        {load.now < load.hours && <path d={line(load.now, load.hours)} fill="none" stroke="var(--k-ink-faint)" strokeWidth={2} strokeDasharray="2 6" strokeLinecap="round" />}
        {(["in", "out"] as const).map((k) => <path key={k} d={line(0, load.now)} clipPath={`url(#${id}${k})`} fill="none" stroke={k === "in" ? "var(--k-blue)" : "var(--k-blocked-fill)"} strokeWidth={2.5} strokeLinejoin="round" />)}
        {load.doors.map(([h, m]) => <g key={h}><line x1={x(h)} x2={x(h)} y1={T} y2={height - B} stroke="var(--k-ink-disabled)" strokeDasharray="2 3" />{w > 520 && <text x={x(h) + 6} y={T + 9} className="fill-[var(--k-ink-2)] text-xs">Doors open {m} min</text>}</g>)}
        <line x1={x(hour)} x2={x(hour)} y1={T} y2={height - B + 8} stroke="var(--k-ink)" />
        <circle cx={x(hour)} cy={y(t)} r={6} fill={ahead ? "var(--k-ink-faint)" : ok ? "var(--k-blue)" : "var(--k-blocked-fill)"} stroke="var(--k-bg-raise)" strokeWidth={2.5} />
      </svg>
    </div>
  );
}

function LoadFrame() {
  const [id, setId] = useState(LOADS[0].id), load = LOADS.find((l) => l.id === id)!, [hour, setHour] = useState(load.now), t = at(load, hour), ok = safe(load, t), ahead = hour > load.now + 0.01;
  return (
    <section aria-label="Loads on the road" className="@container overflow-hidden rounded-[20px] border bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-frame)]">
      <div className="grid @3xl:grid-cols-[264px_1fr]">
        <div role="group" aria-label="Choose a load" className="flex gap-1 overflow-x-auto border-b bg-[var(--k-bg-soft)] p-2 @3xl:flex-col @3xl:border-b-0 @3xl:border-r @3xl:p-3">
          {LOADS.map((l) => { const s = STATE[l.state], on = l.id === id; return (
            <button key={l.id} type="button" aria-pressed={on} onClick={() => { setId(l.id); setHour(l.now); }} className={cn("min-w-[200px] rounded-xl p-3 text-left text-sm transition-colors @3xl:min-w-0", on ? "bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-raise)]" : "hover:bg-[var(--k-bg-mute)]")}>
              <span className="flex items-center justify-between gap-2"><span className="font-semibold">{l.what}</span><span className="tabular-nums">{deg(at(l, l.now))}</span></span>
              <span className="mt-0.5 block text-[13px] text-[var(--k-ink-2)]">{l.from} to {l.to}</span>
              <span className="mt-2 inline-flex h-[22px] items-center gap-1 rounded-md px-1.5 text-[13px] font-medium" style={{ background: s.bg, color: s.tx }}><s.Icon aria-hidden className="size-3.5" />{s.word}</span>
            </button>); })}
        </div>
        <div className="min-w-0 p-4 @3xl:p-6">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
            <div><p className="text-[13px] text-[var(--k-ink-2)]">{time(load, hour)}, {place(load, hour)}</p><p className="flex items-baseline gap-2.5"><span className="font-display text-[40px] font-bold leading-tight tracking-[-.04em] tabular-nums">{deg(t)}</span><span className={cn("text-sm font-medium", ok ? "text-[var(--k-green-tx)]" : "text-[var(--k-red-tx)]")}>{ahead ? (ok ? "Expected, inside limits" : "Expected, too warm") : ok ? "Inside limits" : "Too warm"}</span></p></div>
            <p className="text-sm text-[var(--k-ink-2)]">{load.note}</p>
          </div>
          <Trace load={load} hour={hour} onHour={setHour} />
          <p className="mt-3 text-[13px] text-[var(--k-ink-3)]">Drag along the road. {load.now < load.hours && "The dotted line is what happens if nobody acts."}</p>
        </div>
      </div>
    </section>
  );
}

/* ── The change ── */
function TwoChecks() {
  const [view, setView] = useState<"At each end" | "All the way">("All the way"), [ref, w] = useWidth(), h = 240, all = view === "All the way";
  const pts: [number, number][] = [[0, 4.1], [2, 4.4], [4, 4], [5.5, 4.6], [6.5, 9.2], [7.4, 10.8], [8.4, 9], [9.6, 5.6], [11, 4.6], [14, 5.2]], l = { ...LOADS[0], points: pts }, x = (v: number) => 12 + (v / 14) * (w - 24), y = (t: number) => 14 + ((12 - t) / 12) * (h - 34);
  const d = Array.from({ length: 141 }, (_, i) => i / 10).map((v, i) => `${i ? "L" : "M"}${x(v).toFixed(1)} ${y(at(l, v)).toFixed(1)}`).join(""), clip = useId();
  return (
    <div className="mx-auto max-w-[860px] text-center"><Segmented id="checks" size="lg" label="How the load was checked" options={["At each end", "All the way"] as const} value={view} onChange={setView} />
      <div ref={ref} className="mt-8"><svg width={w} height={h} role="img" aria-label={all ? "Checked all the way: the load was above 8 degrees for nearly three hours in the middle" : "Checked at each end: 4.1 degrees on leaving and 5.2 on arrival, both fine"} className="block overflow-visible">
        <defs><clipPath id={clip}><rect x={0} y={-20} width={w} height={y(8) + 20} /></clipPath></defs>
        <rect x={0} y={y(8)} width={w} height={y(2) - y(8)} rx={8} fill="var(--k-green-bg)" /><text x={w / 2} y={y(2) - 9} textAnchor="middle" className="fill-[var(--k-green-tx)] text-[13px] font-medium">2° to 8°</text>
        <motion.g initial={false} animate={{ opacity: all ? 1 : 0 }} transition={{ duration: 0.2 }}>
          <motion.path d={d} fill="none" stroke="var(--k-blue)" strokeWidth={3} initial={false} animate={{ pathLength: all ? 1 : 0 }} transition={{ duration: all ? 0.9 : 0.2 }} />
          <g clipPath={`url(#${clip})`}><motion.path d={d} fill="none" stroke="var(--k-blocked-fill)" strokeWidth={3} initial={false} animate={{ pathLength: all ? 1 : 0 }} transition={{ duration: all ? 0.9 : 0.2 }} /></g>
          <text x={x(7.4)} y={y(10.8) - 12} textAnchor="middle" className="fill-[var(--k-red-tx)] text-sm font-semibold">10.8° at 01:24</text>
        </motion.g>
        {([[0, "start"], [14, "end"]] as const).map(([v, a]) => <g key={v}><circle cx={x(v)} cy={y(at(l, v))} r={7} fill="var(--k-blue)" stroke="var(--k-bg)" strokeWidth={3} /><text x={x(v) + (v ? 8 : -8)} y={y(at(l, v)) + 28} textAnchor={a} className="fill-[var(--k-ink)] text-sm font-medium">{v ? "5.2° on arrival" : "4.1° on leaving"}</text></g>)}
      </svg></div>
      <p aria-live="polite" className="mx-auto mt-4 max-w-[48ch] text-lg leading-snug text-[var(--k-ink-2)]">{all ? "The same load, read every minute. It was too warm for almost three hours and cooled down again." : "Two readings, both fine. The box is signed for and goes on the shelf."}</p>
    </div>
  );
}

/* ── The alert ── */
const MOVES = [
  { id: "call", Icon: Phone, name: "Call the driver", text: "Imran, 4 km before Akola", done: "Imran restarted the cooler. Cooling again at 03:36, highest reading 7.3°.", ok: true },
  { id: "store", Icon: Warehouse, name: "Send it to a cold store", text: "Akola, 11 minutes away", done: "The truck turns off at Akola. The load is back at 4° by 04:10.", ok: true },
  { id: "wait", Icon: CircleAlert, name: "Carry on to Nagpur", text: "4 hours 30 minutes left", done: "Passes 8° at 03:55 and reaches 11.2° in Nagpur. The load can't be used.", ok: false },
];
function AlertDemo() {
  const [pick, setPick] = useState<string | null>(null), m = MOVES.find((x) => x.id === pick);
  return (
    <div className="mx-auto w-full max-w-[440px] rounded-[20px] border bg-[var(--k-bg-raise)] p-5">
      <div className="flex gap-3"><span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[var(--k-red-bg)] text-[var(--k-red-tx)]"><TriangleAlert aria-hidden className="size-[18px]" /></span><div><p className="font-semibold">Vaccines will pass 8° in 25 minutes</p><p className="text-sm text-[var(--k-ink-2)]">CK-204, now 7.1° and rising</p></div></div>
      <div role="radiogroup" aria-label="What to do" className="mt-4 space-y-2">{MOVES.map((x) => <label key={x.id} className={cn("flex items-center gap-3 rounded-xl border p-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--k-blue)]", pick === x.id ? "border-[var(--k-ink)] bg-[var(--k-bg-soft)]" : "hover:border-[var(--k-ink-disabled)]")}><input type="radio" name="move" className="sr-only" checked={pick === x.id} onChange={() => setPick(x.id)} /><x.Icon aria-hidden className="size-[18px] shrink-0 text-[var(--k-ink-2)]" /><span className="text-sm"><span className="block font-medium">{x.name}</span><span className="block text-[13px] text-[var(--k-ink-2)]">{x.text}</span></span></label>)}</div>
      <div aria-live="polite" className="mt-4 min-h-[66px] border-t pt-4 text-sm leading-relaxed">{m ? <motion.p key={m.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="flex gap-2">{m.ok ? <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--k-green-tx)]" /> : <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0 text-[var(--k-red-tx)]" />}{m.done}</motion.p> : <p className="text-[var(--k-ink-2)]">Choose one to see how the night ends.</p>}</div>
    </div>
  );
}

/* ── Limits ── */
const GOODS = [{ name: "Ice cream", lo: -30, hi: -18, say: "Melts once and the texture never comes back." }, { name: "Cut roses", lo: 1, hi: 4, say: "Warm roses open on the road, not in the shop." }, { name: "Vaccines", lo: 2, hi: 8, say: "Freezing spoils many of them as surely as heat." }, { name: "Chocolate", lo: 12, hi: 18, say: "Too warm and it turns white. Too cold and it sweats." }];
function Limits() {
  const [i, setI] = useState(2), g = GOODS[i], pc = (t: number) => ((t + 30) / 60) * 100;
  return (
    <div className="grid gap-10 md:grid-cols-[1fr_1.5fr] md:items-center">
      <div><h2 className="k-h2">Cold isn't one number</h2><p className="mt-4 max-w-[40ch] text-lg leading-snug text-[var(--k-ink-2)]">Set the limits once for each product. Every truck that carries it follows them.</p></div>
      <div><div role="radiogroup" aria-label="Product" className="flex flex-wrap gap-2">{GOODS.map((x, n) => <label key={x.name} className={cn("flex h-11 items-center rounded-full border px-4 text-[15px] font-medium transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--k-blue)]", n === i ? "border-[var(--k-ink)] bg-[var(--k-ink)] text-[var(--k-on-ink)]" : "hover:border-[var(--k-ink-disabled)]")}><input type="radio" name="goods" className="sr-only" checked={n === i} onChange={() => setI(n)} />{x.name}</label>)}</div>
        <div className="mt-12"><div className="relative h-14 rounded-xl bg-[var(--k-bg-mute)]">
          <motion.div initial={false} animate={{ left: `${pc(g.lo)}%`, width: `${pc(g.hi) - pc(g.lo)}%` }} transition={{ type: "spring", bounce: 0.15, duration: 0.6 }} className="absolute inset-y-0 rounded-xl border border-[var(--k-done-fill)] bg-[var(--k-green-bg)]" />
          <motion.p initial={false} animate={{ left: `${Math.max(12, (pc(g.hi) + pc(g.lo)) / 2)}%` }} transition={{ type: "spring", bounce: 0.15, duration: 0.6 }} className="absolute -top-8 -translate-x-1/2 whitespace-nowrap text-sm font-semibold">{g.lo === -30 ? "−18° or colder" : `${g.lo}° to ${g.hi}°`}</motion.p></div>
          <div aria-hidden className="relative mt-2 h-5 text-[13px] tabular-nums text-[var(--k-ink-3)]">{[-30, -15, 0, 15, 30].map((t) => <span key={t} className={cn("absolute", t === -30 ? "left-0" : t === 30 ? "right-0" : "-translate-x-1/2")} style={Math.abs(t) === 30 ? undefined : { left: `${pc(t)}%` }}>{String(t).replace("-", "−")}°</span>)}</div></div>
        <p aria-live="polite" className="mt-4 text-[15px] text-[var(--k-ink-2)]">{g.say}</p></div>
    </div>
  );
}

const Report = () => <div className="mx-auto max-w-[360px] rounded-t-xl bg-[var(--k-bg-raise)] p-5 text-sm shadow-[var(--k-shadow-raise)]"><p className="flex items-center justify-between font-semibold">Release report<Tag hue="green">Release</Tag></p><p className="text-[13px] text-[var(--k-ink-2)]">CK-198, ice cream, Mumbai to Surat</p><dl className="mt-4 space-y-2.5 [&>div]:flex [&>div]:justify-between [&_dt]:text-[var(--k-ink-2)]"><div><dt>Warmest</dt><dd>−19.1° at 08:12</dd></div><div><dt>Above −18°</dt><dd>0 min</dd></div><div><dt>Doors open</dt><dd>9 min, Vapi</dd></div><div><dt>Signed by</dt><dd>Leela Menon</dd></div></dl></div>;
const DoorBars = () => { const xs: [string, number][] = [["Solapur", 26], ["Aurangabad", 14], ["Vapi", 9], ["Akola", 6]]; return <div className="mx-auto max-w-[380px] rounded-t-xl bg-[var(--k-bg-raise)] p-5 text-sm shadow-[var(--k-shadow-raise)]"><p className="flex items-center gap-2 font-semibold"><DoorOpen className="size-4" />Minutes with the doors open</p><div className="mt-4 space-y-3">{xs.map(([n, m], i) => <div key={n} className="grid grid-cols-[84px_1fr_24px] items-center gap-3"><span className="text-[var(--k-ink-2)]">{n}</span><span className="h-2.5 rounded-r" style={{ width: `${(m / 26) * 100}%`, background: i ? "var(--k-ink-disabled)" : "var(--k-blue)" }} /><span className="text-right tabular-nums">{m}</span></div>)}</div></div>; };

const QS = [["Who gets the alert?", "The people you name for that road. If nobody answers in five minutes, it goes to the next person on the list."], ["What if the truck loses signal?", "The sensor keeps recording and sends the missing part when the signal returns. The gap is drawn as a gap, not guessed."], ["Can a customer see their load?", "Yes. Share a link to one load. They see its road and its readings, and nothing else of yours."]];
function Questions() {
  const [open, setOpen] = useState<number | null>(0);
  return <div>{QS.map(([q, a], i) => { const on = open === i; return <div key={q} className="border-b"><h3><button id={`cq${i}`} type="button" aria-expanded={on} aria-controls={`ca${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium">{q}<ChevronDown aria-hidden className={cn("size-4 shrink-0 text-[var(--k-ink-2)] transition-transform duration-200", on && "rotate-180")} /></button></h3><AnimatePresence initial={false}>{on && <motion.div id={`ca${i}`} role="region" aria-labelledby={`cq${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="max-w-[62ch] pb-5 text-[15px] leading-relaxed text-[var(--k-ink-2)]">{a}</p></motion.div>}</AnimatePresence></div>; })}</div>;
}

/* ── The ask ── */
export function DemoDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (o: boolean) => void }) {
  const [mail, setMail] = useState(""), [goods, setGoods] = useState("Vaccines"), [err, setErr] = useState(""), [sent, setSent] = useState(false), box = useRef<HTMLInputElement>(null);
  const send = (e: FormEvent) => { e.preventDefault(); if (!/^\S+@\S+\.\S+$/.test(mail)) { setErr(mail ? "Check the address. It should look like name@company.com" : "Add your work email"); box.current?.focus(); return; } setSent(true); };
  return (
    <Dialog open={open} onOpenChange={(o) => { onOpenChange(o); if (!o) setTimeout(() => { setSent(false); setErr(""); }, 200); }}><DialogContent className="gap-0 rounded-[20px] p-6 sm:max-w-[440px]">
      {sent ? <div role="status" className="py-6 text-center"><span className="mx-auto grid size-11 place-items-center rounded-full bg-[var(--k-green-bg)] text-[var(--k-green-tx)]"><Check className="size-5" /></span><DialogTitle className="mt-4 font-display text-xl font-[650] tracking-[-.03em]">That's all we need</DialogTitle><DialogDescription className="mt-1.5 text-sm leading-relaxed">This is an example page, so nothing was sent to {mail}.</DialogDescription><Button variant="secondary" size="lg" className="mt-5" onClick={() => onOpenChange(false)}>Back to the page</Button></div>
        : <form noValidate onSubmit={send}><DialogTitle className="font-display text-xl font-[650] tracking-[-.03em]">Book a demo</DialogTitle><DialogDescription className="mt-1.5 text-sm leading-relaxed">Twenty minutes, using a road you already drive.</DialogDescription>
          <label htmlFor="ck-mail" className="mt-5 block text-sm font-medium">Work email</label><input ref={box} id="ck-mail" type="email" autoComplete="email" value={mail} aria-invalid={!!err || undefined} aria-describedby={err ? "ck-err" : undefined} onChange={(e) => { setMail(e.target.value); setErr(""); }} className="mt-1.5 h-10 w-full rounded-lg border border-[var(--k-line-strong)] bg-transparent px-3 text-base outline-none focus:border-[var(--k-blue)] focus:ring-3 focus:ring-[#0091ff33] aria-invalid:border-[var(--k-red-tx)] sm:text-sm" />{err && <p id="ck-err" role="alert" className="mt-1.5 text-[13px] text-[var(--k-red-tx)]">{err}</p>}
          <fieldset className="mt-5"><legend className="text-sm font-medium">What do you ship?</legend><div className="mt-2 flex flex-wrap gap-2">{["Vaccines", "Food", "Flowers", "Something else"].map((g) => <label key={g} className={cn("flex h-9 items-center rounded-full border px-3.5 text-sm transition-colors has-focus-visible:outline-2 has-focus-visible:outline-[var(--k-blue)]", goods === g ? "border-[var(--k-ink)] bg-[var(--k-bg-soft)] font-medium" : "text-[var(--k-ink-2)]")}><input type="radio" name="ship" className="sr-only" checked={goods === g} onChange={() => setGoods(g)} />{g}</label>)}</div></fieldset>
          <Button type="submit" size="lg" className="mt-6 w-full">Book a demo</Button></form>}
    </DialogContent></Dialog>
  );
}

/** Coldkeep's own mark: a reading that stays between two limits. */
export const Mark = ({ className }: { className?: string }) => <svg aria-hidden viewBox="0 0 24 24" className={cn("size-6", className)} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 4.5h18M3 19.5h18" /><path d="M3 13c3 0 3.5-3 6-3s3 4 6 4 3-2.5 6-2.5" /></svg>;
export const Brand = () => <span className="flex items-center gap-2 font-display text-xl font-bold tracking-[-.04em]"><Mark />coldkeep</span>;
const LINKS = [["#why", "Why all the way"], ["#alerts", "Alerts"], ["#limits", "Limits"], ["#questions", "Questions"]];
const Band = ({ children, id }: { children: ReactNode; id?: string }) => <section id={id} className="mx-auto max-w-[1120px] scroll-mt-16 px-5 pt-[var(--k-section)]">{children}</section>;

export function Coldkeep() {
  const [drawer, setDrawer] = useState(false), [ask, setAsk] = useState(false), book = () => { setDrawer(false); setAsk(true); };
  const year = useMemo(() => new Date().getFullYear(), []);
  useEffect(() => { document.title = "Coldkeep, know a load is warming while you can still save it"; window.scrollTo(0, 0); }, []);
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-lg bg-[var(--k-bg)] px-3 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--k-bg)_90%,transparent)] backdrop-blur" onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}><div className="mx-auto flex h-[60px] max-w-[1120px] items-center gap-2 px-5">
        <a href="#main" aria-label="Coldkeep, home" className="mr-5 rounded"><Brand /></a>
        <nav aria-label="Main" className="hidden font-display text-[15px] md:flex">{LINKS.map(([h, l]) => <a key={h} href={h} className="flex h-8 items-center rounded-lg px-2.5 hover:bg-[var(--k-bg-mute)]">{l}</a>)}</nav>
        <div className="ml-auto flex items-center gap-2"><ThemeToggle /><Button onClick={book}>Book a demo</Button><button type="button" aria-label="Menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)} className="grid size-9 place-items-center rounded-lg hover:bg-[var(--k-bg-mute)] md:hidden">{drawer ? <X className="size-5" /> : <Menu className="size-5" />}</button></div></div>
        {drawer && <nav aria-label="Main" className="absolute inset-x-0 top-[60px] border-b bg-[var(--k-bg)] px-5 pb-4 font-display text-lg md:hidden">{LINKS.map(([h, l]) => <a key={h} href={h} onClick={() => setDrawer(false)} className="flex h-12 items-center border-b border-[var(--k-line-soft)] last:border-0">{l}</a>)}</nav>}
      </header>
      <main id="main">
        <div className="mx-auto max-w-[1120px] px-5 pt-14 sm:pt-20">
          <h1 className="k-hero max-w-[16ch]">Catch the warm load while it's still moving</h1>
          <p className="k-lead mt-5 max-w-[42ch]">Coldkeep reads every box all the way down the road, and tells you before the cold runs out.</p>
          <div className="mt-8 flex flex-wrap gap-3"><Button size="xl" onClick={book}>Book a demo</Button><a href="#why" className="inline-flex h-[52px] items-center rounded-[15px] bg-[var(--k-bg-mute)] px-5 text-lg font-[650] tracking-[-.02em] transition-colors hover:bg-[var(--k-bg-press)]">See why it matters</a></div>
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }} className="mt-14"><LoadFrame /></motion.div>
        </div>
        <Band id="why"><SectionHeader title="Cold at both ends, warm in the middle" /><TwoChecks /></Band>
        <Band id="alerts"><SplitSection flip title="An alert that leaves you time to act" demo={<AlertDemo />}>It says which load, how long you have, and who is close enough to help. You choose what happens next.</SplitSection></Band>
        <Band id="limits"><Limits /></Band>
        <Band><h2 className="k-h2 mb-10 max-w-[18ch]">When the truck is empty, the record stays</h2><div className="grid gap-5 md:grid-cols-2"><FeatureCard wash="cool" title="Sign a load off in a minute" demo={<Report />}>The warmest moment, the time outside limits and who signed, on one page.</FeatureCard><FeatureCard wash="indigo" title="Find the stop that costs you" demo={<DoorBars />}>Compare how long the doors stay open at every stop, and start with the longest.</FeatureCard></div></Band>
        <Band id="questions"><div className="grid gap-8 md:grid-cols-[1fr_2fr]"><h2 className="k-h3">Before you ask</h2><Questions /></div></Band>
        <div className="mx-auto max-w-[1224px] px-3 py-[var(--k-section)]"><section className="relative isolate overflow-hidden rounded-[20px] bg-black px-6 py-20 text-center text-white sm:rounded-[35px] sm:py-28"><span aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-56 w-[80%] -translate-x-1/2 rounded-[50%] bg-[#0091ff] opacity-50 blur-[70px]" /><h2 className="k-h1 k-fade-night mx-auto max-w-[16ch]">Bring us your worst road</h2><Button variant="night" size="xl" className="mt-8" onClick={book}>Book a demo</Button></section></div>
      </main>
      <footer className="border-t"><div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-10 text-sm text-[var(--k-ink-2)] sm:flex-row sm:items-center sm:justify-between"><span className="text-[var(--k-ink)]"><Brand /></span><p>© {year} Coldkeep, a made-up company. <Link to="/" className="underline underline-offset-2 hover:text-[var(--k-ink)]">Built with Kataaksh</Link></p></div></footer>
      <DemoDialog open={ask} onOpenChange={setAsk} />
    </>
  );
}

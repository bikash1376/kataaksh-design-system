import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { TextMorph } from "torph/react";
import { ArrowUpToLine, RotateCcw } from "lucide-react";
import { Avatar, Button, Segmented, WorkIcon, type Hue } from "@/components/kataaksh/kit";
import { EmptyArt } from "@/components/kataaksh/product";
import { ResizablePanel } from "@/components/kataaksh/panels";
import { Schedule } from "@/components/kataaksh/schedule";
import { SliderField } from "@/components/kataaksh/slider";
import { ThemeToggle } from "@/components/docs/mode";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { clock, DEPOTS, need, plan, PRICE, rescue, SLOTS, windows, type Mode, type Van } from "./plan";

const MODES = ["Cheapest hours", "On arrival"] as const, SHOW = ["All vans", "Leaving short"] as const;
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`, pct = (i: number) => `${(i / SLOTS) * 100}%`;
const says = (row: number[]) => windows(row).map(([a, b]) => `${clock(a)} to ${clock(b)}`).join(", ") || "Not charging";
const ROW = "grid grid-cols-[minmax(0,1fr)_auto] @3xl:grid-cols-[168px_minmax(0,1fr)_64px]";
const hueOf = (i: number) => (["indigo", "teal", "orange", "blue", "plum", "green"] as Hue[])[i % 6];

/** Voltyard's own mark: a van bay with a charge in it. */
export const Mark = () => <svg aria-hidden viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4 3v15a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V3" /><path d="m13 4-4 7h6l-4 6" /></svg>;

export function useWide() { const q = "(min-width: 1024px)", [on, set] = useState(() => matchMedia(q).matches); useEffect(() => { const m = matchMedia(q), f = () => set(m.matches); m.addEventListener("change", f); return () => m.removeEventListener("change", f); }, []); return on; }

const Ready = ({ short }: { short: number }) => <span className={cn("inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium", short ? "text-[var(--k-red-tx)]" : "text-[var(--k-green-tx)]")}><WorkIcon name={short ? "blocked" : "done"} />{short ? `${Math.ceil(short)} kWh short` : "Ready"}</span>;

export function Voltyard() {
  const [id, setId] = useState(DEPOTS[0].id), [edits, setEdits] = useState<Record<string, Partial<Van>>>({}), [limits, setLimits] = useState<Record<string, number>>({}), [mode, setMode] = useState<Mode>("Cheapest hours");
  const [show, setShow] = useState<(typeof SHOW)[number]>("All vans"), [at, setAt] = useState<number | null>(null), [hot, setHot] = useState<string | null>(null), [open, setOpen] = useState<string | null>(null), [last, setLast] = useState(""), wide = useWide();
  useEffect(() => { document.title = "Voltyard, tonight's charging"; window.scrollTo(0, 0); }, []);
  const depot = DEPOTS.find((d) => d.id === id)!, limit = limits[id] ?? depot.limit;
  const vans = useMemo(() => depot.vans.map((v) => ({ ...v, ...edits[v.id] })).sort((a, b) => a.depart - b.depart || a.id.localeCompare(b.id)), [depot, edits]);
  const p = useMemo(() => plan(vans, depot.building, limit, mode), [vans, depot, limit, mode]);
  const other = useMemo(() => plan(vans, depot.building, limit, "On arrival"), [vans, depot, limit]);
  const late = vans.filter((v) => p.short[v.id]), fix = useMemo(() => (late.length ? rescue(depot, vans, mode) : null), [late.length, depot, vans, mode]);
  const edit = (v: string, e: Partial<Van>) => setEdits((x) => ({ ...x, [v]: { ...x[v], ...e } })), changed = limits[id] !== undefined || mode !== "Cheapest hours" || depot.vans.some((v) => edits[v.id]);
  const reset = () => { setLimits(({ [id]: _, ...r }) => r); setMode("Cheapest hours"); setEdits((x) => Object.fromEntries(Object.entries(x).filter(([k]) => !depot.vans.some((v) => v.id === k)))); };
  const saved = other.cost - p.cost, fair = Math.abs(other.energy - p.energy) < 0.5, top = Math.ceil((Math.max(limit, ...depot.building) * 1.12) / 10) * 10;
  const rows = show === "All vans" ? vans : late, sel = vans.find((v) => v.id === (open ?? last)), charging = at === null ? [] : vans.filter((v) => p.kw[v.id][at]);
  const peakAt = p.load.reduce((m, l, i) => (l + depot.building[i] > p.load[m] + depot.building[m] + 0.01 ? i : m), 0);
  const cheap = p.load.reduce((a, l, i) => a + (PRICE[i] === Math.min(...PRICE) ? l / 2 : 0), 0) / Math.max(1, p.energy);
  const finding = mode === "On arrival" ? "Vans charge as soon as they arrive" : cheap > 0.95 ? "Every van waits for the cheap hours after midnight" : cheap > 0.65 ? "Most charging waits for the cheap hours after midnight" : "The limit is tight, so vans charge all night";
  const go = (n: string) => { setId(n); setAt(null); setHot(null); setShow("All vans"); };

  const depots = <ul className="space-y-0.5">{DEPOTS.map((d) => { const n = Object.values(plan(d.vans.map((v) => ({ ...v, ...edits[v.id] })), d.building, limits[d.id] ?? d.limit, mode).short).filter(Boolean).length; return <li key={d.id}><button type="button" aria-current={d.id === id || undefined} onClick={() => go(d.id)} className={cn("flex h-9 w-full items-center gap-2 rounded-lg px-2 text-left text-sm transition-colors", d.id === id ? "bg-[var(--k-bg-select)] font-medium" : "text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)]")}><span className="truncate">{d.name}</span><span className="truncate text-[13px] font-normal text-[var(--k-ink-2)]">{d.city}</span><span className="ml-auto flex shrink-0 items-center gap-1 text-[13px] font-medium text-[var(--k-red-tx)]">{n > 0 && <><WorkIcon name="blocked" className="size-3.5" />{n}<span className="sr-only"> leaving short</span></>}</span></button></li>; })}</ul>;
  const rules = (
    <aside aria-label="Depots and rules" className="space-y-6 p-3 text-sm">
      <section><h2 className="px-2 pb-1.5 text-[13px] text-[var(--k-ink-3)]">Depots</h2>{depots}</section>
      <section className="space-y-5 px-2"><h2 className="text-[13px] text-[var(--k-ink-3)]">Tonight's rules</h2>
        <SliderField label="Site limit" unit=" kW" min={20} max={depot.max} step={5} value={limit} onChange={(n) => setLimits((x) => ({ ...x, [id]: n }))} hint="The most the depot may draw, building and vans together." mark={late.length && fix !== null ? { value: fix, label: `${fix} kW gets every van away` } : undefined} />
        <div><p className="mb-2 font-medium">When to charge</p><Segmented id="mode" label="When to charge" options={MODES} value={mode} onChange={setMode} /></div>
      </section>
    </aside>
  );

  const main = (toggle: ReactNode) => (
    <main id="main" className="@container relative h-full overflow-y-auto rounded-xl border bg-[var(--k-bg)]">
      <div className="flex min-h-[52px] flex-wrap items-center gap-2 border-b px-4 py-2">{toggle}<h1 className="text-base font-semibold">Tonight at {depot.name}</h1><span className="text-sm text-[var(--k-ink-3)]">18:00 to 08:00</span>
        {changed && <Button variant="ghost" size="sm" className="ml-auto" onClick={reset}><RotateCcw />Undo my changes</Button>}</div>
      <AnimatePresence initial={false}>{late.length > 0 && <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><div role="status" className="flex flex-wrap items-center gap-x-4 gap-y-2 bg-[var(--k-red-bg)] px-4 py-2.5 text-sm">
        <p className="flex min-w-0 flex-1 basis-60 items-start gap-2"><WorkIcon name="blocked" className="mt-0.5 text-[var(--k-red-tx)]" /><span><b className="font-semibold">{late.map((v) => v.id).join(", ")}</b> {late.length > 1 ? "leave" : "leaves"} without enough charge. {fix === null ? `More power won't fix it. Let ${late.length > 1 ? "one" : "it"} leave later, or charge it to less.` : ""}</span></p>
        {fix !== null && <Button variant="outline" onClick={() => setLimits((x) => ({ ...x, [id]: fix }))}><ArrowUpToLine />Raise limit to {fix} kW</Button>}</div></motion.div>}</AnimatePresence>

      <dl className="grid grid-cols-2 border-b @3xl:grid-cols-3 [&>div]:px-4 [&>div]:py-4 [&_dt]:text-[13px] [&_dt]:text-[var(--k-ink-2)]">
        <div><dt>Ready on time</dt><dd className="font-display text-[28px] font-[650] leading-tight tracking-[-.035em] tabular-nums"><TextMorph>{`${vans.length - late.length} of ${vans.length}`}</TextMorph></dd><dd className="text-[13px] text-[var(--k-ink-2)]">First van leaves {clock(vans[0].depart)}</dd></div>
        <div className="border-l"><dt>Cost tonight</dt><dd className="font-display text-[28px] font-[650] leading-tight tracking-[-.035em] tabular-nums"><TextMorph>{rupees(p.cost)}</TextMorph></dd><dd className="text-[13px] text-[var(--k-ink-2)]">{mode === "On arrival" ? `${Math.round(p.energy)} kWh into the vans` : fair && saved > 1 ? `${rupees(saved)} less than on arrival` : `₹${(p.cost / Math.max(1, p.energy)).toFixed(2)} a unit on average`}</dd></div>
        <div className="col-span-2 border-t @3xl:col-span-1 @3xl:border-l @3xl:border-t-0"><dt>Highest draw</dt><dd className="font-display text-[28px] font-[650] leading-tight tracking-[-.035em] tabular-nums"><TextMorph>{`${Math.round(p.peak)} kW`}</TextMorph></dd><dd className="text-[13px] text-[var(--k-ink-2)]">{p.peak > limit ? "The building alone is over the limit" : `At ${clock(peakAt)}, ${Math.max(0, Math.round(limit - p.peak))} kW to spare`}</dd></div>
      </dl>

      <section aria-label="Power through the night" className="px-4 pt-4" onPointerLeave={() => setAt(null)}>
        <div className="mb-2 flex min-h-10 flex-wrap items-baseline gap-x-4 gap-y-0.5 text-sm">{at === null ? <><h2 className="font-semibold">{finding}</h2><span className="flex items-center gap-3 text-[13px] text-[var(--k-ink-2)]"><span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] bg-[var(--k-indigo)]" />Vans</span><span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] bg-[var(--k-ink-disabled)]" />Building</span></span></>
          : <><span className="font-semibold tabular-nums">{clock(at)}</span><span className="tabular-nums">{Math.round(p.load[at] + depot.building[at])} of {limit} kW</span><span className="tabular-nums">₹{PRICE[at].toFixed(2)} a unit</span><span className="text-[var(--k-ink-2)]">{charging.length ? `Charging ${charging.map((v) => v.id).join(", ")}` : "No vans charging"}</span></>}</div>
        <div className={ROW}>
          <div className="hidden flex-col justify-between pb-6 text-[13px] text-[var(--k-ink-2)] @3xl:flex"><span>Power</span><span>Price a unit</span></div>
          <div className="col-span-2 @3xl:col-span-1">
            <div role="slider" tabIndex={0} aria-label="Look at one half hour" aria-valuemin={0} aria-valuemax={SLOTS - 1} aria-valuenow={at ?? peakAt} aria-valuetext={`${clock(at ?? peakAt)}, ${Math.round(p.load[at ?? peakAt] + depot.building[at ?? peakAt])} of ${limit} kilowatts`} onBlur={() => setAt(null)}
              onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); setAt(Math.min(SLOTS - 1, Math.max(0, (at ?? peakAt) + d))); } if (e.key === "Escape") setAt(null); }}
              onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.min(SLOTS - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * SLOTS)))); }} onPointerDown={(e) => { const r = e.currentTarget.getBoundingClientRect(); setAt(Math.min(SLOTS - 1, Math.max(0, Math.floor(((e.clientX - r.left) / r.width) * SLOTS)))); }} className="cursor-ew-resize touch-pan-y select-none rounded">
              <div className="relative h-[168px] border-b">
                {p.load.map((l, i) => { const mine = hot ? p.kw[hot][i] : 0; return <div key={i} className={cn("absolute bottom-0 flex h-full flex-col justify-end gap-0.5 px-px", at === i && "bg-[var(--k-bg-mute)]")} style={{ left: pct(i), width: pct(1) }}>
                  {l > 0 && <div className={cn("flex shrink-0 flex-col justify-end overflow-hidden rounded-t transition-[height,background-color] duration-200", hot ? "bg-[color-mix(in_srgb,var(--k-indigo)_28%,var(--k-bg))]" : "bg-[var(--k-indigo)]")} style={{ height: `calc(${(l / top) * 100}% - 2px)` }}><div className="bg-[var(--k-indigo)]" style={{ height: `${(mine / l) * 100}%` }} /></div>}
                  <div className={cn("shrink-0 bg-[var(--k-ink-disabled)]", !l && "rounded-t")} style={{ height: `${(depot.building[i] / top) * 100}%` }} /></div>; })}
                <div className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[var(--k-ink)] transition-[bottom] duration-200" style={{ bottom: `${(limit / top) * 100}%` }}><span className="absolute bottom-0.5 left-0 bg-[var(--k-bg)] pr-1.5 text-[13px] font-medium">Limit {limit} kW</span></div>
              </div>
              <div className="relative mt-3 h-9">{PRICE.map((c, i) => <div key={i} className={cn("absolute bottom-0 px-px", at === i && "bg-[var(--k-bg-mute)]")} style={{ left: pct(i), width: pct(1), height: "100%" }}><div className="absolute inset-x-px bottom-0 rounded-t-sm bg-[var(--k-ink-faint)]" style={{ height: `${(c / 9.2) * 55}%` }} /></div>)}
                {[[0, "₹9.20"], [8, "₹7.10"], [12, "₹5.40"], [24, "₹7.10"]].map(([i, t]) => <span key={i} className="pointer-events-none absolute top-0 text-xs tabular-nums text-[var(--k-ink-2)]" style={{ left: pct(+i) }}>{t}</span>)}</div>
            </div>
            <div aria-hidden className="relative mt-1 h-5 text-xs tabular-nums text-[var(--k-ink-3)]">{[0, 6, 12, 18, 24].map((i) => <span key={i} className={cn("absolute", i && "-translate-x-1/2")} style={{ left: pct(i) }}>{clock(i)}</span>)}</div>
          </div>
        </div>
        <table className="sr-only"><caption>Power by half hour</caption><thead><tr><th scope="col">Time</th><th scope="col">Vans, kW</th><th scope="col">Building, kW</th><th scope="col">Price</th></tr></thead><tbody>{p.load.map((l, i) => <tr key={i}><th scope="row">{clock(i)}</th><td>{Math.round(l)}</td><td>{depot.building[i]}</td><td>₹{PRICE[i]}</td></tr>)}</tbody></table>
      </section>

      <section aria-label="Vans" className="mt-4 border-t px-4 pb-6 pt-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2"><h2 className="text-sm font-semibold">Vans, first to leave at the top</h2><Segmented id="show" label="Which vans" options={SHOW} value={show} onChange={setShow} /></div>
        {!rows.length && <div className="py-10 text-center"><EmptyArt kind="tasks" /><p className="mt-3 font-semibold">Every van leaves full enough</p><p className="mt-1 text-sm text-[var(--k-ink-2)]">Change a rule or a departure and this list will tell you.</p></div>}
        {rows.length > 0 && <Schedule label="When each van charges" slots={SLOTS} clock={clock} ticks={[0, 4, 8, 12, 16, 20, 24, 28]} band={{ from: 12, to: 24, label: "Cheapest power" }} words={{ span: "Parked", block: "Charging", end: "Leaves" }} onEnd={(v, depart) => edit(v, { depart })} onOpen={(v) => { setOpen(v); setLast(v); }} onHover={setHot}
          rows={rows.map((v) => ({ id: v.id, title: `${v.id} ${v.route}`, note: p.short[v.id] ? <span className="text-[var(--k-red-tx)]">{Math.ceil(p.short[v.id])} kWh short</span> : "Ready", from: v.arrive, to: v.depart, blocks: windows(p.kw[v.id]), bad: !!p.short[v.id] }))} />}
      </section>
    </main>
  );

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--k-bg-app)] lg:h-dvh">
      <a href="#main" className="sr-only z-50 rounded-lg bg-[var(--k-bg)] px-3 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to the plan</a>
      <header className="flex h-12 shrink-0 items-center gap-3 px-4"><span className="flex items-center gap-2 font-display text-lg font-bold tracking-[-.04em]"><Mark />voltyard</span><span className="hidden text-[13px] text-[var(--k-ink-3)] sm:block">Example with sample data. <Link to="/" className="underline underline-offset-2 hover:text-[var(--k-ink)]">Built with Kataaksh</Link></span><span className="ml-auto"><ThemeToggle /></span></header>
      <div className="min-h-0 flex-1 px-2 pb-2">{wide ? <ResizablePanel side={<div className="h-full overflow-y-auto">{rules}</div>} start={264} min={232} max={360}>{main}</ResizablePanel> : <>{rules}{main(null)}</>}</div>

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}><SheetContent className="w-full gap-0 overflow-y-auto p-5 sm:max-w-[400px]">{sel && <>
        <SheetTitle className="font-display text-xl font-[650] tracking-[-.03em]">{sel.id}, {sel.route}</SheetTitle><SheetDescription className="mt-1 text-sm">{Math.round(need(sel))} kWh to go from {sel.now}% to {sel.target}%</SheetDescription>
        <div className="mt-4"><Ready short={p.short[sel.id]} /></div>
        <dl className="mt-5 grid grid-cols-[110px_1fr] items-center gap-y-4 text-sm [&_dt]:text-[var(--k-ink-2)]"><dt>Driver</dt><dd className="flex items-center gap-2"><Avatar person={{ name: sel.driver, role: "Driver", hue: hueOf(sel.driver.length) }} size={22} />{sel.driver}</dd><dt>Arrives</dt><dd className="tabular-nums">{clock(sel.arrive)}</dd>
          <dt>Leaves</dt><dd className="flex items-center gap-2"><Button variant="outline" size="sm" aria-label="Leave half an hour earlier" disabled={sel.depart <= sel.arrive + 1} onClick={() => edit(sel.id, { depart: sel.depart - 1 })}>−</Button><span aria-live="polite" className="w-11 text-center font-medium tabular-nums">{clock(sel.depart)}</span><Button variant="outline" size="sm" aria-label="Leave half an hour later" disabled={sel.depart >= SLOTS} onClick={() => edit(sel.id, { depart: sel.depart + 1 })}>+</Button></dd>
          <dt>Charge to</dt><dd><Segmented id="target" label="Charge to" options={["80%", "90%", "100%"] as const} value={`${sel.target}%` as "90%"} onChange={(t) => edit(sel.id, { target: parseInt(t) })} /></dd>
          <dt>Charges</dt><dd className="tabular-nums">{says(p.kw[sel.id])}</dd><dt>Cost</dt><dd className="tabular-nums">{rupees(p.kw[sel.id].reduce((a, k, i) => a + (k / 2) * PRICE[i], 0))}</dd></dl>
        <label className="mt-6 flex items-center justify-between gap-4 border-t pt-5 text-sm"><span><span className="block font-medium">Charge this van first</span><span className="block text-[13px] text-[var(--k-ink-2)]">It takes the best hours before the others.</span></span><Switch checked={!!sel.first} onCheckedChange={(c) => edit(sel.id, { first: c })} /></label></>}
      </SheetContent></Sheet>
    </div>
  );
}

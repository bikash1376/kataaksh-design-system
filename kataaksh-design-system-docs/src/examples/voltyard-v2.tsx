import { Morph } from "@/components/kataaksh/motion";
import { useEffect, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { TextMorph } from "torph/react";
import { ArrowUpToLine, CircleCheck, RotateCcw, TriangleAlert } from "lucide-react";
import { Avatar, Button, Segmented, type Hue } from "@/components/kataaksh/kit";
import { ResizablePanel } from "@/components/kataaksh/panels";
import { ChangeBar, Schedule } from "@/components/kataaksh/schedule";
import { SliderField } from "@/components/kataaksh/slider";
import { ThemeToggle } from "@/components/docs/mode";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Mark, useWide } from "./voltyard";
import { clock, DEPOTS, plan, PRICE, rescue, SLOTS, windows, type Mode, type Van } from "./plan";

const MODE: Record<"Cheapest" | "Soonest", { mode: Mode; say: string }> = { Cheapest: { mode: "Cheapest hours", say: "Vans wait for the ₹5.40 power after midnight." }, Soonest: { mode: "On arrival", say: "Each van starts as soon as it parks." } };
const rupees = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`, pc = (i: number) => `${(i / SLOTS) * 100}%`;
const and = (xs: string[]) => xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
const says = (row: number[]) => { const w = windows(row); return !w.length ? "Doesn't charge" : w.length > 2 ? `${clock(w[0][0])} to ${clock(w[w.length - 1][1])}, in ${w.length} parts` : and(w.map(([a, b]) => `${clock(a)} to ${clock(b)}`)); };
const HUES: Hue[] = ["teal", "orange", "blue", "plum", "green"];

/** The depot's power through the night. The finding is the title, worked out from the data. */
function Night({ load, building, limit, title, mine }: { load: number[]; building: number[]; limit: number; title: string; mine: number[] | null }) {
  const [at, setAt] = useState<number | null>(null), top = Math.max(limit, ...building) * 1.3, peak = load.reduce((m, l, i) => (l + building[i] > load[m] + building[m] + 0.01 ? i : m), 0), i = at ?? peak;
  const pick = (x: number, el: HTMLElement) => { const r = el.getBoundingClientRect(); setAt(Math.min(SLOTS - 1, Math.max(0, Math.floor(((x - r.left) / r.width) * SLOTS)))); };
  return (
    <section aria-label="Power tonight" className="border-t px-5 py-5">
      <h2 className="text-[15px] font-semibold">{title}</h2>
      <div className="mt-1 flex min-h-5 flex-wrap gap-x-4 text-[13px] text-[var(--k-ink-2)]">{at === null
        ? <><span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] bg-[var(--k-indigo)]" />Vans</span><span className="flex items-center gap-1.5"><i className="size-2.5 rounded-[3px] bg-[var(--k-ink-disabled)]" />Building</span></>
        : <span className="tabular-nums"><b className="font-semibold text-[var(--k-ink)]">{clock(at)}</b>, vans {Math.round(load[at])} kW and building {building[at]} kW, at ₹{PRICE[at].toFixed(2)} a unit</span>}</div>
      <div className="mt-4 flex gap-3">
        <div className="min-w-0 flex-1">
          <div role="slider" tabIndex={0} aria-label="Look at one half hour" aria-valuemin={0} aria-valuemax={SLOTS - 1} aria-valuenow={i} aria-valuetext={`${clock(i)}, ${Math.round(load[i] + building[i])} of ${limit} kilowatts`}
            onPointerMove={(e) => pick(e.clientX, e.currentTarget)} onPointerDown={(e) => pick(e.clientX, e.currentTarget)} onPointerLeave={() => setAt(null)} onBlur={() => setAt(null)} onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); setAt(Math.min(SLOTS - 1, Math.max(0, i + d))); } }} className="relative h-[132px] cursor-crosshair touch-pan-y select-none rounded border-b">
            <span className="absolute inset-y-0 bg-[var(--k-bg-soft)]" style={{ left: pc(12), width: pc(12) }}><span className="absolute left-2 top-1 whitespace-nowrap text-xs text-[var(--k-ink-2)]">Cheapest power</span></span>
            {load.map((l, n) => <span key={n} className={cn("absolute bottom-0 flex h-full flex-col justify-end gap-0.5 px-px", at === n && "bg-[var(--k-bg-select)]")} style={{ left: pc(n), width: pc(1) }}>
              {l > 0 && <span className={cn("block rounded-t-[3px] transition-[height,opacity] duration-200", mine && !mine[n] && "opacity-30")} style={{ height: `calc(${(l / top) * 100}% - 2px)`, background: "var(--k-indigo)" }} />}
              <span className={cn("block bg-[var(--k-ink-disabled)] transition-[height] duration-200", !l && "rounded-t-[3px]")} style={{ height: `${(building[n] / top) * 100}%` }} /></span>)}
            <span className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[var(--k-ink)] transition-[bottom] duration-200" style={{ bottom: `${(limit / top) * 100}%` }} />
          </div>
          <div aria-hidden className="relative mt-1.5 h-4 text-xs tabular-nums text-[var(--k-ink-2)]">{[0, 6, 12, 18, 24].map((n) => <span key={n} className={cn("absolute", n && "-translate-x-1/2")} style={{ left: pc(n) }}>{clock(n)}</span>)}</div>
        </div>
        <div className="relative h-[132px] w-12 text-xs font-medium tabular-nums"><span className="absolute -translate-y-1/2 leading-tight transition-[top] duration-200" style={{ top: `${100 - (limit / top) * 100}%` }}>Limit<br />{limit} kW</span></div>
      </div>
      <table className="sr-only"><caption>Power by half hour</caption><thead><tr><th scope="col">Time</th><th scope="col">Vans, kW</th><th scope="col">Building, kW</th><th scope="col">Price a unit</th></tr></thead><tbody>{load.map((l, n) => <tr key={n}><th scope="row">{clock(n)}</th><td>{Math.round(l)}</td><td>{building[n]}</td><td>₹{PRICE[n]}</td></tr>)}</tbody></table>
    </section>
  );
}

const Time = ({ van, onMove, big }: { van: Van; onMove: (n: number) => void; big?: boolean }) => (
  <span className="inline-flex items-center rounded-lg border">
    <button type="button" aria-label={`${van.id} leaves half an hour earlier`} disabled={van.depart <= van.arrive + 1} onClick={() => onMove(van.depart - 1)} className={cn("grid place-items-center rounded-l-lg text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)] disabled:opacity-40", big ? "size-9" : "h-8 w-7")}>−</button>
    <span aria-live="polite" className="w-12 text-center text-sm font-medium tabular-nums">{clock(van.depart)}</span>
    <button type="button" aria-label={`${van.id} leaves half an hour later`} disabled={van.depart >= SLOTS} onClick={() => onMove(van.depart + 1)} className={cn("grid place-items-center rounded-r-lg text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)] disabled:opacity-40", big ? "size-9" : "h-8 w-7")}>+</button>
  </span>
);

export function VoltyardV2() {
  const [id, setId] = useState(DEPOTS[0].id), [edits, setEdits] = useState<Record<string, Partial<Van>>>({}), [limits, setLimits] = useState<Record<string, number>>({}), [when, setWhen] = useState<keyof typeof MODE>("Cheapest");
  const [view, setView] = useState<"List" | "Hours">("List"), [hot, setHot] = useState<string | null>(null), [open, setOpen] = useState<string | null>(null), [last, setLast] = useState(""), wide = useWide();
  useEffect(() => { document.title = "Voltyard, tonight's charging"; window.scrollTo(0, 0); }, []);
  const depot = DEPOTS.find((d) => d.id === id)!, limit = limits[id] ?? depot.limit, mode = MODE[when].mode;
  const all = useMemo(() => depot.vans.map((v) => ({ ...v, ...edits[v.id] })), [depot, edits]);
  const p = useMemo(() => plan(all, depot.building, limit, mode), [all, depot, limit, mode]), soon = useMemo(() => plan(all, depot.building, limit, "On arrival"), [all, depot, limit]), cheap = useMemo(() => plan(all, depot.building, limit, "Cheapest hours"), [all, depot, limit]);
  const vans = useMemo(() => [...all].sort((a, b) => Number(!!p.short[b.id]) - Number(!!p.short[a.id]) || a.depart - b.depart || a.id.localeCompare(b.id)), [all, p]);
  const late = vans.filter((v) => p.short[v.id]), fix = useMemo(() => (late.length ? rescue(depot, all, mode) : null), [late.length, depot, all, mode]);
  const edit = (v: string, e: Partial<Van>) => setEdits((x) => ({ ...x, [v]: { ...x[v], ...e } })), setLimit = (n: number) => setLimits((x) => ({ ...x, [id]: n })), show = (v: string) => { setOpen(v); setLast(v); };
  const changed = limits[id] !== undefined || when !== "Cheapest" || depot.vans.some((v) => edits[v.id]), reset = () => { setLimits(({ [id]: _, ...r }) => r); setWhen("Cheapest"); setEdits((x) => Object.fromEntries(Object.entries(x).filter(([k]) => !depot.vans.some((v) => v.id === k)))); };
  const then = (v: Van) => v.target - (p.short[v.id] / v.pack) * 100, first = [...all].sort((a, b) => a.depart - b.depart)[0], sel = all.find((v) => v.id === (open ?? last)), other = Object.values((when === "Cheapest" ? soon : cheap).short).filter(Boolean), gap = soon.cost - cheap.cost;
  const low = Math.min(...PRICE), share = p.load.reduce((a, l, i) => a + (PRICE[i] === low ? l / 2 : 0), 0) / Math.max(1, p.energy);
  const finding = p.peak > limit ? "The building alone goes over the limit" : `${Math.round(share * 100)}% of the charging uses the cheapest power`;

  const title = (toggle: ReactNode) => (
    <section aria-label="Tonight" className="px-5 py-6">
      <div className="flex items-start gap-3">{toggle}{late.length ? <TriangleAlert aria-hidden className="mt-1.5 size-5 shrink-0 text-[var(--k-red-tx)]" /> : <CircleCheck aria-hidden className="mt-1.5 size-5 shrink-0 text-[var(--k-green-tx)]" />}
        <div role="status" className="min-w-0"><h1 className="font-display text-2xl font-[650] leading-tight tracking-[-.03em]"><Morph>{late.length ? `${all.length - late.length} of ${all.length} vans will be ready` : `All ${all.length} vans will be ready`}</Morph></h1>
          <p className="mt-1.5 max-w-[62ch] text-sm leading-relaxed text-[var(--k-ink-2)]">{late.length ? `${and(late.map((v) => v.id))} ${late.length > 1 ? "leave" : "leaves"} without enough charge. ${fix !== null ? `A limit of ${fix} kW would fix it.` : `More power won't help. Let ${late.length > 1 ? "one of them" : "it"} leave later, or ask for less charge.`}` : `${first.id} goes first, at ${clock(first.depart)}.`}</p></div></div>
      {fix !== null && <Button className={cn("mt-4", wide ? "ml-[72px]" : "ml-8")} onClick={() => setLimit(fix)}><ArrowUpToLine />Raise the limit to {fix} kW</Button>}
    </section>
  );
  const rules = (
    <aside aria-label="Tonight's plan" className="space-y-7 px-4 py-5 text-sm">
      <div className="flex h-7 items-center justify-between"><h2 className="whitespace-nowrap text-[15px] font-semibold">Tonight</h2>{changed && <Button variant="ghost" size="sm" className="-mr-2" onClick={reset}><RotateCcw />Start over</Button>}</div>
      <SliderField label="Power limit" unit=" kW" min={20} max={depot.max} step={5} value={limit} onChange={setLimit} hint="For the building and the vans together." mark={fix !== null ? { value: fix, label: `${fix} kW gets every van away` } : undefined} />
      <div><p className="mb-2 font-medium">Charge at the</p><Segmented id="when" label="When to charge" options={["Cheapest", "Soonest"] as const} value={when} onChange={setWhen} /><p className="mt-2 text-[13px] leading-snug text-[var(--k-ink-2)]">{MODE[when].say}</p></div>
      <dl className="border-t pt-5 tabular-nums"><dt className="text-[var(--k-ink-2)]">Cost tonight</dt><dd className="font-display text-[32px] font-[650] leading-tight tracking-[-.035em]"><TextMorph>{rupees(p.cost)}</TextMorph></dd>
        <dd className="mt-1 text-[13px] leading-snug text-[var(--k-ink-2)]">{other.length ? `${when === "Cheapest" ? "Charging soonest" : "Waiting for cheap power"} would leave ${other.length} ${other.length > 1 ? "vans" : "van"} short at this limit.` : late.length ? "Some vans are short, so this will rise when you fix it." : gap < 1 ? "Both choices cost the same tonight." : when === "Cheapest" ? `Charging soonest would cost ${rupees(gap)} more.` : `Waiting for cheap power would save ${rupees(gap)}.`}</dd></dl>
    </aside>
  );
  const chart = <Night load={p.load} building={depot.building} limit={limit} title={finding} mine={hot ? p.kw[hot] : null} />;
  const list = (
    <section aria-label="Vans" className="border-t px-5 pb-8 pt-5">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 className="text-[15px] font-semibold">Vans</h2><Segmented id="view" label="View" options={["List", "Hours"] as const} value={view} onChange={setView} /></div>
      {view === "Hours" ? <Schedule label="Vans by the hour" slots={SLOTS} clock={clock} ticks={[0, 4, 8, 12, 16, 20, 24, 28]} band={{ from: 12, to: 24, label: "Cheapest power" }} words={{ span: "Parked", block: "Charging", end: "Leaves" }} onEnd={(v, depart) => edit(v, { depart })} onOpen={show} onHover={setHot}
          rows={[...all].sort((a, b) => a.id.localeCompare(b.id)).map((v) => ({ id: v.id, title: `${v.id} ${v.route}`, note: p.short[v.id] ? <span className="text-[var(--k-red-tx)]">{Math.ceil(p.short[v.id])} kWh short</span> : "Ready", from: v.arrive, to: v.depart, blocks: windows(p.kw[v.id]), bad: !!p.short[v.id] }))} />
        : <><div aria-hidden className="hidden grid-cols-[150px_minmax(150px,1fr)_170px_110px_96px] gap-x-5 border-b pb-2 text-[13px] text-[var(--k-ink-2)] @3xl:grid"><span>Van</span><span className="pl-[42px]">Battery, now and when it leaves</span><span>Charges</span><span>Leaves</span><span /></div>
          <ul>{vans.map((v) => { const bad = p.short[v.id]; return (
            <motion.li layout="position" key={v.id} transition={{ duration: 0.25 }} onPointerEnter={() => setHot(v.id)} onPointerLeave={() => setHot(null)} className="grid grid-cols-[1fr_auto] items-center gap-x-5 gap-y-2 border-b border-[var(--k-line-soft)] bg-[var(--k-bg)] py-3 text-sm transition-colors hover:bg-[var(--k-bg-soft)] @3xl:h-14 @3xl:grid-cols-[150px_minmax(150px,1fr)_170px_110px_96px] @3xl:py-0">
              <button type="button" onClick={() => show(v.id)} className="min-w-0 rounded text-left hover:underline"><span className="block truncate font-medium">{v.route}</span><span className="block text-[13px] leading-4 text-[var(--k-ink-2)]">{v.id}{v.first && ", charges first"}</span></button>
              <div className="order-3 col-span-2 @3xl:order-none @3xl:col-span-1"><ChangeBar label={`${v.id} battery`} now={v.now} then={then(v)} goal={v.target} /></div>
              <span className="order-4 pl-[42px] text-[13px] leading-[17px] tabular-nums text-[var(--k-ink-2)] @3xl:order-none @3xl:pl-0"><span className="@3xl:hidden">Charges {says(p.kw[v.id])}</span><span className="hidden @3xl:block">{windows(p.kw[v.id]).length === 2 ? windows(p.kw[v.id]).map(([a, b]) => <span key={a} className="block">{clock(a)} to {clock(b)}</span>) : says(p.kw[v.id])}</span></span>
              <span className="order-5 justify-self-end @3xl:order-none @3xl:justify-self-start"><Time van={v} onMove={(n) => edit(v.id, { depart: n })} /></span>
              <span className={cn("whitespace-nowrap text-right font-medium", bad ? "text-[var(--k-red-tx)]" : "text-[var(--k-green-tx)]")}>{bad ? `${Math.ceil(bad)} kWh short` : "Ready"}</span>
            </motion.li>); })}</ul></>}
    </section>
  );

  return (
    <div className="flex min-h-dvh flex-col bg-[var(--k-bg-app)] lg:h-dvh">
      <a href="#main" className="sr-only z-50 rounded-lg bg-[var(--k-bg)] px-3 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to the plan</a>
      <header className="flex h-[52px] shrink-0 items-center gap-3 px-4"><span className="flex items-center gap-2 font-display text-lg font-bold tracking-[-.04em]"><Mark /><span className="hidden sm:inline">voltyard</span></span>
        <div className="min-w-0 sm:ml-4"><Segmented id="depot" label="Depot" options={DEPOTS.map((d) => d.name)} value={depot.name} onChange={(n) => { setId(DEPOTS.find((d) => d.name === n)!.id); setHot(null); }} /></div>
        <span className="ml-auto hidden text-[13px] text-[var(--k-ink-3)] md:block">Sample data. <Link to="/" className="underline underline-offset-2 hover:text-[var(--k-ink)]">Built with Kataaksh</Link></span><span className="max-md:ml-auto"><ThemeToggle /></span></header>
      <div className="min-h-0 flex-1 px-2 pb-2">{wide
        ? <ResizablePanel label="Tonight's plan" side={<div className="h-full overflow-y-auto">{rules}</div>} start={288} min={216} max={380}>{(toggle) => <main id="main" className="@container relative h-full overflow-y-auto rounded-xl border bg-[var(--k-bg)]">{title(toggle)}{chart}{list}</main>}</ResizablePanel>
        : <main id="main" className="@container rounded-xl border bg-[var(--k-bg)]">{title(null)}<div className="border-t">{rules}</div>{chart}{list}</main>}</div>

      <Sheet open={!!open} onOpenChange={(o) => !o && setOpen(null)}><SheetContent className="w-full gap-0 overflow-y-auto p-5 sm:max-w-[400px]">{sel && <>
        <SheetTitle className="font-display text-xl font-[650] tracking-[-.03em]">{sel.route}</SheetTitle><SheetDescription className="mt-1 text-sm">{sel.id}, parked from {clock(sel.arrive)}</SheetDescription>
        <p className={cn("mt-5 font-medium", p.short[sel.id] ? "text-[var(--k-red-tx)]" : "text-[var(--k-green-tx)]")}>{p.short[sel.id] ? `${Math.ceil(p.short[sel.id])} kWh short when it leaves` : "Ready when it leaves"}</p>
        <div className="mt-3"><ChangeBar label={`${sel.id} battery`} now={sel.now} then={then(sel)} goal={sel.target} /></div>
        <div className="mt-7"><SliderField label="Charge to" unit="%" min={Math.ceil(sel.now / 5) * 5} max={100} step={5} value={sel.target} onChange={(t) => edit(sel.id, { target: t })} hint="Less charge leaves power for the other vans." /></div>
        <dl className="mt-7 grid grid-cols-[110px_1fr] items-center gap-y-4 border-t pt-6 text-sm [&_dt]:text-[var(--k-ink-2)]"><dt>Leaves</dt><dd><Time big van={sel} onMove={(n) => edit(sel.id, { depart: n })} /></dd><dt>Charges</dt><dd className="tabular-nums">{says(p.kw[sel.id])}</dd><dt>Cost</dt><dd className="tabular-nums">{rupees(p.kw[sel.id].reduce((a, k, i) => a + (k / 2) * PRICE[i], 0))}</dd>
          <dt>Driver</dt><dd className="flex items-center gap-2"><Avatar person={{ name: sel.driver, role: "Driver", hue: HUES[sel.driver.length % HUES.length] }} size={22} />{sel.driver}</dd></dl>
        <label className="mt-6 flex items-center justify-between gap-4 border-t pt-5 text-sm"><span><span className="block font-medium">Charge this van first</span><span className="block text-[13px] text-[var(--k-ink-2)]">It gets power before the others.</span></span><Switch checked={!!sel.first} onCheckedChange={(c) => edit(sel.id, { first: c })} /></label></>}
      </SheetContent></Sheet>
    </div>
  );
}

import { useId, useRef, useState, type ReactNode } from "react";
import { Building2, Check, ChevronLeft, LayoutTemplate, Search, SlidersHorizontal, Star } from "lucide-react";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from "@/lib/utils";
import { AppIcon, type AppName } from "./icons";
import { Button } from "./kit";
import { EmptyArt } from "./product";

/* ── Facet list ── */
export type Facet = { name: string; options: { value: string; count: number }[] };
export function FacetList({ facets, picked, onChange }: { facets: Facet[]; picked: string[]; onChange: (v: string[]) => void }) {
  const id = useId();
  return (
    <div className="space-y-5">{facets.map((f) => (
      <fieldset key={f.name}><legend className="mb-1 px-2 text-[13px] text-[var(--k-ink-3)]">{f.name}</legend>{f.options.map((o) => { const on = picked.includes(o.value), none = !o.count && !on; return (
        <label key={o.value} htmlFor={`${id}-${o.value}`} aria-disabled={none || undefined} className={cn("flex h-8 items-center gap-2.5 rounded-lg px-2 text-sm transition-colors", none ? "text-[var(--k-ink-3)]" : "hover:bg-[var(--k-bg-mute)]")}>
          <Checkbox id={`${id}-${o.value}`} checked={on} disabled={none} onCheckedChange={(c) => onChange(c ? [...picked, o.value] : picked.filter((x) => x !== o.value))} />{o.value}<span className="ml-auto text-[13px] tabular-nums text-[var(--k-ink-3)]">{o.count}</span></label>); })}</fieldset>))}</div>
  );
}

/* ── Template library ── */
type Kind = "List" | "Board" | "Doc" | "Whiteboard";
type Template = { name: string; kind: Kind; level: "Beginner" | "Advanced"; star?: boolean; own?: boolean; hue: string; text: string; has: string[] };
const ICON: Record<Kind, AppName> = { List: "list", Board: "board", Doc: "docs", Whiteboard: "whiteboard" };
const ALL: Template[] = [
  { name: "Product launch", kind: "List", level: "Beginner", star: true, hue: "indigo", text: "Every job between the idea and the announcement, in order.", has: ["24 tasks in four groups", "A timeline view", "A launch brief"] },
  { name: "Bug tracker", kind: "Board", level: "Beginner", star: true, hue: "red", text: "Reports come in on the left and leave fixed on the right.", has: ["Five statuses", "A report form", "A view of what is blocked"] },
  { name: "Priority matrix", kind: "Whiteboard", level: "Beginner", star: true, hue: "amber", text: "Sort work by how urgent it is and how much it matters.", has: ["Four areas", "Sticky notes that turn into tasks"] },
  { name: "Content calendar", kind: "List", level: "Beginner", star: true, hue: "teal", text: "What goes out, where, and who is writing it.", has: ["12 sample posts", "A calendar view", "A field for the channel"] },
  { name: "Meeting notes", kind: "Doc", level: "Beginner", hue: "blue", text: "Decisions first, then who does what.", has: ["One page", "Tasks made from each action"] },
  { name: "Hiring pipeline", kind: "Board", level: "Advanced", hue: "plum", text: "One card for each person, from first note to offer.", has: ["Six stages", "A private view for pay"] },
  { name: "Journey map", kind: "Whiteboard", level: "Advanced", hue: "orange", text: "What someone does, thinks and needs at each step.", has: ["Five columns", "A legend"] },
  { name: "Studio brief", kind: "Doc", level: "Beginner", own: true, hue: "green", text: "How Lantern Studio starts a project.", has: ["Three pages", "Kabir's checklist"] },
];
/** A small, whole drawing of what the template looks like. */
const Cover = ({ kind, hue, className }: { kind: Kind; hue: string; className?: string }) => { const c = `var(--k-app-${hue})`, q = "var(--k-bg-select)", line = (x: number, y: number, w: number, f = q) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height="6" rx="3" fill={f} />; return (
  <svg aria-hidden viewBox="0 0 240 132" className={cn("block w-full", className)} style={{ background: `color-mix(in srgb, ${c} 14%, var(--k-bg-raise))` }}><rect x="28" y="20" width="184" height="92" rx="8" fill="var(--k-bg-raise)" stroke="var(--k-line)" />
    {kind === "List" && [0, 1, 2, 3].map((i) => <g key={i}><circle cx="44" cy={39 + i * 18} r="4" fill={i < 2 ? c : q} />{line(56, 36 + i * 18, [84, 66, 92, 58][i])}{line(176, 36 + i * 18, 22)}</g>)}
    {kind === "Board" && [0, 1, 2].map((i) => <g key={i}>{line(42 + i * 56, 32, 24, c)}{Array.from({ length: [3, 2, 1][i] }, (_, j) => <rect key={j} x={42 + i * 56} y={45 + j * 19} width="44" height="14" rx="4" fill={q} />)}</g>)}
    {kind === "Doc" && <>{line(52, 36, 62, c)}{[52, 64, 76, 88].map((y, i) => line(52, y, [136, 124, 132, 72][i]))}</>}
    {kind === "Whiteboard" && <>{[[46, 32], [124, 32], [46, 69], [124, 69]].map(([x, y], i) => <rect key={i} x={x} y={y} width="70" height="31" rx="5" fill={i === 1 ? c : q} />)}</>}</svg>); };

const SOURCES = [{ id: "Featured", icon: Star, test: (t: Template) => !!t.star }, { id: "Lantern Studio", icon: Building2, test: (t: Template) => !!t.own }, { id: "All templates", icon: LayoutTemplate, test: () => true }];
export function TemplateLibrary() {
  const [src, setSrc] = useState("Featured"), [picked, setPicked] = useState<string[]>([]), [q, setQ] = useState(""), [open, setOpen] = useState<Template | null>(null), [used, setUsed] = useState(""), [side, setSide] = useState(false), back = useRef("");
  const base = ALL.filter((t) => SOURCES.find((s) => s.id === src)!.test(t) && `${t.name} ${t.text} ${t.kind}`.toLowerCase().includes(q.trim().toLowerCase()));
  const any = (opts: string[], v: string) => { const on = opts.filter((o) => picked.includes(o)); return !on.length || on.includes(v); };
  const kinds = Object.keys(ICON), levels = ["Beginner", "Advanced"];
  const hits = base.filter((t) => any(kinds, t.kind) && any(levels, t.level));
  const facets: Facet[] = [
    { name: "Type", options: kinds.map((k) => ({ value: k, count: base.filter((t) => t.kind === k && any(levels, t.level)).length })) },
    { name: "Level", options: levels.map((l) => ({ value: l, count: base.filter((t) => t.level === l && any(kinds, t.kind)).length })) },
  ];
  const clear = () => { setPicked([]); setQ(""); };
  const shut = () => { setOpen(null); requestAnimationFrame(() => document.getElementById(back.current)?.focus()); };
  const grid = (xs: Template[]) => <ul className="grid gap-4 @lg:grid-cols-2 @4xl:grid-cols-3">{xs.map((t) => <li key={t.name}><button type="button" id={`tpl-${t.name.replace(/\W/g, "")}`} onClick={(e) => { back.current = e.currentTarget.id; setUsed(""); setOpen(t); }} className="relative block w-full overflow-hidden rounded-xl border bg-[var(--k-bg-raise)] text-left transition-[border-color,box-shadow] duration-200 hover:border-[var(--k-line-strong)] hover:shadow-[var(--k-shadow-card)]">
    <Cover kind={t.kind} hue={t.hue} />{t.star && <span className="absolute left-2 top-2 grid size-6 place-items-center rounded-full bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-raise)]"><Star aria-label="Featured" className="size-3.5 fill-[var(--k-high)] text-[var(--k-high)]" /></span>}
    <span className="flex h-12 items-center gap-2.5 border-t px-3 text-sm font-medium"><AppIcon name={ICON[t.kind]} size={18} /><span className="truncate">{t.name}</span></span></button></li>)}</ul>;
  const row = (on: boolean) => cn("flex h-9 w-full items-center gap-2.5 rounded-lg px-2 text-left text-sm transition-colors", on ? "bg-[var(--k-bg-select)] font-medium" : "text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)]");
  let body: ReactNode;
  if (open) body = <div><button type="button" autoFocus onClick={shut} className="-ml-1 mb-4 flex h-8 items-center gap-1 rounded-lg pr-2 text-sm text-[var(--k-ink-2)] hover:text-[var(--k-ink)]"><ChevronLeft className="size-4" />All results</button>
    <div className="grid gap-6 @2xl:grid-cols-2"><div className="self-start overflow-hidden rounded-xl border"><Cover kind={open.kind} hue={open.hue} /></div><div><h4 className="font-display text-xl font-[650] tracking-[-.03em]">{open.name}</h4><p className="mt-1.5 text-sm leading-relaxed text-[var(--k-ink-2)]">{open.text}</p><p className="mt-4 text-sm font-semibold">What you get</p><ul className="mt-2 space-y-1.5 text-sm text-[var(--k-ink-2)]">{open.has.map((h) => <li key={h} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-4 shrink-0" />{h}</li>)}</ul>
      <div className="mt-5" role="status">{used ? <p className="flex h-10 items-center gap-2 text-sm font-medium text-[var(--k-green-tx)]"><Check className="size-4" />Added to the Website space</p> : <Button size="lg" onClick={() => setUsed(open.name)}>Use this template</Button>}</div></div></div></div>;
  else if (!hits.length) body = <div className="py-12 text-center"><EmptyArt kind="search" /><h4 className="mt-3 font-semibold">No templates match</h4><p className="mt-1 text-sm text-[var(--k-ink-2)]">Try another word, or fewer filters.</p><Button variant="outline" className="mt-4" onClick={clear}>Clear search and filters</Button></div>;
  else if (src === "All templates" && !picked.length && !q) body = <div className="space-y-8">{[["Featured", ALL.filter((t) => t.star)], ["Everything else", ALL.filter((t) => !t.star)]].map(([h, xs]) => <section key={h as string}><h4 className="mb-3 text-[15px] font-semibold">{h as string}</h4>{grid(xs as Template[])}</section>)}</div>;
  else body = <><div className="mb-3 flex items-center justify-between"><h4 className="text-[15px] font-semibold">{src}</h4>{src === "Featured" && <button type="button" onClick={() => setSrc("All templates")} className="text-sm text-[var(--k-ink-2)] hover:text-[var(--k-ink)]">See {ALL.length - ALL.filter((t) => t.star).length} more</button>}</div>{grid(hits)}</>;
  return (
    <section aria-label="Templates" className="@container w-full overflow-hidden rounded-[20px] bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-pop)]"><div className="flex flex-col @2xl:h-[560px] @2xl:flex-row">
      <div className="shrink-0 border-b bg-[var(--k-bg-soft)] p-3 @2xl:w-[216px] @2xl:overflow-y-auto @2xl:border-b-0 @2xl:border-r"><h3 className="px-2 pb-3 pt-1 text-[15px] font-semibold">Templates</h3>
        <div role="group" aria-label="From">{SOURCES.map(({ id, icon: I, test }) => <button key={id} type="button" aria-pressed={src === id} onClick={() => { setSrc(id); setOpen(null); }} className={row(src === id)}><I className={cn("size-4", id === "Featured" && "fill-[var(--k-high)] text-[var(--k-high)]")} />{id}<span className="ml-auto text-[13px] font-normal tabular-nums text-[var(--k-ink-2)]">{ALL.filter(test).length}</span></button>)}</div>
        <button type="button" aria-expanded={side} onClick={() => setSide(!side)} className={cn(row(side), "mt-1 @2xl:hidden")}><SlidersHorizontal className="size-4" />Filters{picked.length > 0 && <span className="ml-auto tabular-nums">{picked.length}</span>}</button>
        <div className={cn("mt-3 border-t pt-4 @2xl:block", !side && "hidden")}><FacetList facets={facets} picked={picked} onChange={(v) => { setPicked(v); setOpen(null); }} /></div></div>
      <div className="flex min-w-0 flex-1 flex-col"><div className="flex items-center gap-2 border-b p-3"><label className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-[var(--k-line-strong)] px-3 focus-within:border-[var(--k-blue)] focus-within:ring-3 focus-within:ring-[#0091ff33]"><Search className="size-4 shrink-0 text-[var(--k-ink-3)]" /><input type="search" aria-label="Search templates" placeholder="Search templates" value={q} onChange={(e) => { setQ(e.target.value); setOpen(null); }} className="min-w-0 flex-1 bg-transparent text-base outline-none sm:text-sm" /></label>{(picked.length > 0 || q) && <Button variant="ghost" onClick={clear}>Clear</Button>}</div>
        <p className="sr-only" role="status">{hits.length} templates</p><div className="k-scroll-fade min-h-0 flex-1 p-4 @2xl:overflow-y-auto">{body}</div></div>
    </div></section>
  );
}

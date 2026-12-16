import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, ChevronLeft, ChevronRight, CircleCheck, Clock, Flag, GripVertical, Layers, ListTree, Plus, RefreshCw, Rows3, Search, UserPlus, Users, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { SliderField } from "./slider";
import { cn } from "@/lib/utils";
import { Morph, Turn, useSize } from "./motion";
import { AppIcon, type AppName } from "./icons";
import { Avatar, BRAND, AiMark, BrandMark, Button, CopyButton, IconButton, PRIORITIES, PriorityFlag, STATUS, StatusIcon, StatusPill, type Priority, type Status } from "./kit";
import { PEOPLE, TASKS } from "./work";

const spring = { type: "spring", bounce: 0.12, duration: 0.4 } as const;

/* ── Skeleton. One sweep, every shape. ── */
export type SkeletonShape = "rows" | "card" | "text" | "board";
const Bar = ({ w, h = 12, r = 4 }: { w: number | string; h?: number; r?: number }) => <span className="k-sheen block shrink-0" style={{ width: w, height: h, borderRadius: r }} />;
export function Skeleton({ shape = "rows", label = "Loading" }: { shape?: SkeletonShape; label?: string }) {
  return (
    <div role="status" aria-busy="true" className="w-full"><span className="sr-only">{label}</span><div aria-hidden>
      {shape === "rows" && [60, 44, 52, 38].map((w) => <div key={w} className="flex h-9 items-center gap-3 border-b border-[var(--k-line-soft)]"><Bar w={16} h={16} r={8} /><div className="flex-1"><Bar w={`${w}%`} /></div><Bar w={20} h={20} r={10} /></div>)}
      {shape === "text" && <div className="space-y-3"><Bar w="45%" h={20} /><div className="space-y-2.5 pt-2"><Bar w="100%" /><Bar w="94%" /><Bar w="68%" /></div></div>}
      {shape === "card" && <div className="space-y-3.5">{[72, 54, 64].map((w) => <div key={w} className="flex items-center gap-3"><Bar w={24} h={24} r={6} /><div className="flex-1"><Bar w={`${w}%`} /></div></div>)}</div>}
      {shape === "board" && <div className="flex gap-3">{[3, 2].map((n) => <div key={n} className="flex-1 space-y-2 rounded-xl bg-[var(--k-bg-soft)] p-2"><Bar w={88} h={22} r={6} />{Array.from({ length: n }, (_, i) => <div key={i} className="space-y-3 rounded-lg border bg-[var(--k-bg-raise)] p-3"><Bar w="80%" /><Bar w="40%" h={10} /></div>)}</div>)}</div>}
    </div></div>
  );
}

/* ── Choice pills ── */
export function ChoicePills({ name, options, value, onChange, multiple, label }: { name: string; options: string[]; value: string[]; onChange: (v: string[]) => void; multiple?: boolean; label: string }) {
  return (
    <div role={multiple ? "group" : "radiogroup"} aria-label={label} className="flex flex-wrap gap-2.5">{options.map((o) => { const on = value.includes(o); return (
      <label key={o} className={cn("inline-flex h-12 items-center rounded-full border px-5 text-base font-medium transition-colors duration-200 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[var(--k-blue)]", on ? "border-[var(--k-ink)] bg-[var(--k-ink)] text-[var(--k-on-ink)]" : "border-[var(--k-line-strong)] text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)]")}>
        <input type={multiple ? "checkbox" : "radio"} name={name} checked={on} onChange={() => onChange(multiple ? (on ? value.filter((x) => x !== o) : [...value, o]) : [o])} className="sr-only" />{o}
      </label>); })}</div>
  );
}

/* ── Onboarding flow ── */
const STEPS = [
  { q: "What will you use Kataaksh for?", options: ["Work", "Personal", "School"] },
  { q: "What do you want to keep track of?", hint: "Pick any that fit. We'll add a list for each.", multiple: true, options: ["Launches", "Design work", "Support", "Hiring", "Events", "Content", "Bugs", "Budgets", "Something else"] },
  { q: "How do you like to see your work?", hint: "You can switch at any time.", options: ["List", "Board", "Timeline"] },
];
export function OnboardingFlow() {
  const [at, setAt] = useState(0), [dir, setDir] = useState(1), [picked, setPicked] = useState<string[][]>([[], [], []]), [note, setNote] = useState("");
  const head = useRef<HTMLHeadingElement>(null), moved = useRef(false), timer = useRef(0);
  const step = STEPS[at], busy = at === STEPS.length, done = at > STEPS.length;
  const go = (d: number) => { moved.current = true; setDir(d); setAt((x) => x + d); };
  useEffect(() => { if (moved.current) head.current?.focus({ preventScroll: true }); }, [at]);
  useEffect(() => {
    if (!busy) return;
    setNote("Adding your lists");
    const a = window.setTimeout(() => setNote("Setting up your first view"), 1300);
    timer.current = window.setTimeout(() => setAt(STEPS.length + 1), 2600);
    return () => { clearTimeout(a); clearTimeout(timer.current); };
  }, [busy]);
  const lists = picked[1].length || 1;
  return (
    <section aria-label="Set up your workspace" className="relative isolate flex min-h-[500px] w-full flex-col overflow-hidden rounded-[20px] bg-[var(--k-bg)] p-5 shadow-[var(--k-shadow-pop)] sm:p-8">
      <span aria-hidden className="absolute inset-x-0 top-0 -z-10 h-40" style={{ background: "var(--k-wash-top)" }} />
      <span className="flex items-center gap-2 font-display text-lg font-[650] tracking-[-.03em]"><BrandMark className="size-6" />{BRAND}</span>
      {step ? <>
        <div className="flex flex-1 items-center py-8"><AnimatePresence mode="wait" initial={false} custom={dir}>
          <motion.div key={at} initial={{ opacity: 0, x: dir * 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: dir * -24 }} transition={{ duration: 0.2 }} className="w-full">
            <h3 ref={head} tabIndex={-1} className="font-display text-[26px] font-[650] leading-tight tracking-[-.035em] outline-none sm:text-[30px]">{step.q}</h3>
            <p className="mb-6 mt-2 min-h-6 text-[15px] text-[var(--k-ink-2)]">{step.hint}</p>
            <ChoicePills name={`ob-${at}`} label={step.q} options={step.options} multiple={step.multiple} value={picked[at]} onChange={(v) => setPicked((p) => p.map((x, i) => (i === at ? v : x)))} />
          </motion.div></AnimatePresence></div>
        <div role="progressbar" aria-label="Setup" aria-valuemin={0} aria-valuemax={STEPS.length} aria-valuenow={at + 1} aria-valuetext={`Question ${at + 1} of ${STEPS.length}`} className="h-1 overflow-hidden rounded-full bg-[var(--k-bg-mute)]"><motion.span initial={false} animate={{ scaleX: (at + 1) / STEPS.length }} transition={spring} className="block h-full origin-left rounded-full bg-[var(--k-ink)]" /></div>
        <div className="mt-5 flex h-10 items-center justify-between">{at > 0 ? <Button variant="outline" size="lg" onClick={() => go(-1)}><ChevronLeft />Back</Button> : <span />}
          <Button size="lg" disabled={!picked[at].length} onClick={() => go(1)}>{at === STEPS.length - 1 ? "Finish" : "Next"}<ChevronRight /></Button></div>
      </> : <div role="status" className="grid flex-1 place-items-center text-center"><div>
        <motion.span animate={busy ? { opacity: [1, 0.4, 1] } : { opacity: 1 }} transition={busy ? { duration: 1.6, repeat: Infinity, ease: "easeInOut" } : { duration: 0.2 }} className="block"><BrandMark className="mx-auto size-11" /></motion.span>
        <h3 ref={head} tabIndex={-1} className="mt-5 font-display text-xl font-[650] tracking-[-.03em] outline-none">{done ? "Your workspace is ready" : <span className="k-text-sheen">{note}</span>}</h3>
        {done && <><p className="mt-1.5 text-sm text-[var(--k-ink-2)]">{lists} {lists === 1 ? "list" : "lists"}, opening in {picked[2][0]} view.</p><Button variant="outline" className="mt-5" onClick={() => { setPicked([[], [], []]); setDir(-1); setAt(0); }}>Start again</Button></>}
      </div></div>}
    </section>
  );
}

/* ── Setup checklist ── */
const SETUP = [{ id: "task", icon: CircleCheck, name: "Add your first task", text: "Something you're working on today.", act: "Add a task" }, { id: "team", icon: UserPlus, name: "Invite your team", text: "They see only the spaces you share.", act: "Invite people" }, { id: "view", icon: Rows3, name: "Choose a view", text: "List, board or timeline.", act: "Open views" }];
export function SetupChecklist() {
  const [all, setAll] = useState(true), [open, setOpen] = useState("task"), [done, setDone] = useState<string[]>([]), [gone, setGone] = useState(false);
  const size = useSize();
  const finish = (id: string) => { const d = [...done, id]; setDone(d); setOpen(SETUP.find((s) => !d.includes(s.id))?.id ?? ""); };
  if (gone) return <Button variant="outline" onClick={() => { setGone(false); setDone([]); setOpen("task"); setAll(true); }}>Show the checklist again</Button>;
  return (
    <section aria-label="Getting started" className="w-full max-w-[280px] overflow-hidden rounded-xl border bg-[var(--k-bg-raise)]">
      <div className="flex h-10 items-center pr-1.5"><button type="button" aria-expanded={all} onClick={() => setAll(!all)} className="flex h-full flex-1 items-center gap-2 pl-3 text-left text-sm font-semibold"><Flag className="size-4 text-[var(--k-ink-2)]" />Getting started<span className="font-normal tabular-nums text-[var(--k-ink-3)]"><Morph>{`${done.length} of ${SETUP.length}`}</Morph></span><Turn on={!all} by={-90} className="ml-auto mr-1 text-[var(--k-ink-3)]"><ChevronDown className="size-4" /></Turn></button>
        {done.length === SETUP.length && <IconButton label="Remove checklist" size={24} onClick={() => setGone(true)}><X /></IconButton>}</div>
      <div aria-hidden className="h-0.5 bg-[var(--k-bg-mute)]"><motion.span initial={false} animate={{ scaleX: done.length / SETUP.length }} transition={spring} className="block h-full origin-left bg-[var(--k-done-fill)]" /></div>
      <motion.div initial={false} animate={{ height: all ? "auto" : 0 }} transition={size} className="overflow-hidden" inert={!all}><ul>{SETUP.map(({ id, icon: I, ...s }) => { const on = open === id, ok = done.includes(id); return (
        <li key={id} className="border-t first:border-0"><button type="button" aria-expanded={on} disabled={ok} onClick={() => setOpen(on ? "" : id)} className="flex h-10 w-full items-center gap-2 px-3 text-left text-sm font-medium">
          {ok ? <motion.span initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.4, duration: 0.4 }} className="grid size-4 place-items-center rounded-full bg-[var(--k-done-solid)] text-white"><Check className="size-2.5" strokeWidth={3.5} /></motion.span> : <I className="size-4 text-[var(--k-ink-2)]" />}
          <span className={cn("flex-1", ok && "text-[var(--k-ink-3)] line-through")}>{s.name}{ok && <span className="sr-only">, done</span>}</span>{!ok && <Turn on={on} by={90} className="text-[var(--k-ink-3)]"><ChevronRight className="size-4" /></Turn>}</button>
          <motion.div initial={false} animate={{ height: on && !ok ? "auto" : 0 }} transition={size} className="overflow-hidden" inert={!on || ok}><div className="pb-3 pl-9 pr-3"><p className="text-[13px] leading-[18px] text-[var(--k-ink-2)]">{s.text}</p><Button size="sm" className="mt-2.5" onClick={() => finish(id)}>{s.act}</Button></div></motion.div>
        </li>); })}</ul></motion.div>
    </section>
  );
}

/* ── Page notice ── */
export function PageNotice({ children, action, onAction, onClose }: { children: ReactNode; action?: string; onAction?: () => void; onClose: () => void }) {
  const size = useSize();
  return (
    <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} transition={size} className="overflow-hidden"><div role="status" className="flex min-h-11 items-center gap-3 bg-[var(--k-indigo-bg)] py-2 pl-4 pr-2 text-sm">
      <p className="flex-1 sm:text-center">{children} {action && <button type="button" onClick={onAction} className="font-semibold underline underline-offset-2">{action}</button>}</p><IconButton label="Close notice" onClick={onClose}><X /></IconButton></div></motion.div>
  );
}

/* ── Empty-state drawings: one outline, one small mark ── */
export function EmptyArt({ kind, className }: { kind: "doc" | "tasks" | "search" | "people"; className?: string }) {
  const p = { fill: "none", stroke: "var(--k-line-strong)", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const, ink = { ...p, stroke: "var(--k-ink-disabled)" };
  return (
    <svg aria-hidden viewBox="0 0 72 72" className={cn("mx-auto size-[72px]", className)}>
      {kind === "doc" ? <><path {...p} fill="var(--k-bg-soft)" d="M20 8h21l15 15v31a10 10 0 0 1-10 10H20a10 10 0 0 1-10-10V18A10 10 0 0 1 20 8Z" /><path {...p} d="M41 8v10a5 5 0 0 0 5 5h10" /><path {...ink} d="M22 36h22M22 43h22M22 50h13" /></> : <><rect {...p} fill="var(--k-bg-soft)" x="8" y="8" width="54" height="54" rx="16" />
        {kind === "tasks" && <path {...ink} d="M21 26l3 3 5-6M36 26h13M21 42l3 3 5-6M36 42h13" />}
        {kind === "search" && <><circle {...ink} cx="33" cy="33" r="10" /><path {...ink} d="M41 41l8 8" /></>}
        {kind === "people" && <><circle {...ink} cx="35" cy="29" r="7" /><path {...ink} d="M22 48c1-7 6-10 13-10s12 3 13 10" /></>}</>}
      <circle cx="58" cy="58" r="9.500" fill="var(--k-ink-3)" stroke="var(--k-bg)" strokeWidth="3" />{kind === "search" ? <path d="M55 55l6 6M61 55l-6 6" stroke="var(--k-bg)" strokeWidth="1.750" strokeLinecap="round" /> : <path d="M58 54v8M54 58h8" stroke="var(--k-bg)" strokeWidth="1.750" strokeLinecap="round" />}
    </svg>
  );
}

/* ── Dashboard grid ── */
const COUNT = (["open", "progress", "review", "done", "blocked"] as Status[]).map((s) => [s, TASKS.filter((t) => t.status === s).length] as const).filter(([, n]) => n);
function Donut() {
  const total = COUNT.reduce((a, [, n]) => a + n, 0), C = 2 * Math.PI * 38; let from = 0;
  return <div className="flex h-full items-center gap-5"><svg role="img" aria-label={`${total} tasks by status`} viewBox="0 0 100 100" className="size-[112px] shrink-0 -rotate-90">{COUNT.map(([s, n]) => { const len = (n / total) * C, el = <circle key={s} cx="50" cy="50" r="38" fill="none" stroke={STATUS[s].fill} strokeWidth="14" strokeDasharray={`${len - 2} ${C}`} strokeDashoffset={-from} />; from += len; return el; })}</svg>
    <ul className="space-y-1.5 text-[13px]">{COUNT.map(([s, n]) => <li key={s} className="flex items-center gap-2"><StatusIcon status={s} className="size-3.5" />{STATUS[s].label}<span className="tabular-nums text-[var(--k-ink-3)]">{n}</span></li>)}</ul></div>;
}
const LATE = TASKS.filter((t) => t.status === "blocked" || t.late);
const CARDS: Record<string, () => ReactNode> = {
  "Needs you": () => <div className="flex h-full flex-col"><p className="font-display text-[40px] font-[650] leading-none tracking-[-.04em] tabular-nums">{LATE.length}</p><p className="mt-1.5 text-[13px] text-[var(--k-ink-2)]">late or blocked</p><ul className="mt-auto">{LATE.map((t) => <li key={t.id} className="flex h-9 items-center gap-2.5 text-sm"><StatusIcon status={t.status} className="size-4 shrink-0" /><span className="truncate">{t.name}</span><span className="ml-auto"><Avatar person={t.who} size={20} /></span></li>)}</ul></div>,
  "By status": () => <Donut />,
  "Due next": () => <ul tabIndex={0} aria-label="Due next" className="k-scroll-fade h-full overflow-y-auto">{TASKS.map((t) => <li key={t.id} className="flex h-9 items-center gap-2.5 border-b border-[var(--k-line-soft)] text-sm last:border-0"><StatusIcon status={t.status} className="size-4 shrink-0" /><span className="min-w-0 flex-1 truncate">{t.name}</span><span className={cn("text-[13px]", t.late ? "text-[var(--k-red-tx)]" : "text-[var(--k-ink-3)]")}>{t.due}</span></li>)}</ul>,
  Docs: () => <div className="grid h-full place-items-center text-center"><div><EmptyArt kind="doc" className="!size-14" /><p className="mb-2.5 mt-2 text-[13px] text-[var(--k-ink-2)]">No docs here yet</p><Button size="sm" variant="outline"><Plus />Add a doc</Button></div></div>,
};
export function DashboardGrid() {
  const [order, setOrder] = useState(Object.keys(CARDS)), [held, setHeld] = useState(""), [busy, setBusy] = useState(false), [said, setSaid] = useState(""), [notice, setNotice] = useState(true), [fresh, setFresh] = useState("Updated 4 min ago"), t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const put = (a: string, i: number) => setOrder((o) => { const r = o.filter((x) => x !== a); r.splice(i, 0, a); return r; });
  const key = (e: KeyboardEvent, name: string) => { const d = /Right|Down/.test(e.key) ? 1 : /Left|Up/.test(e.key) ? -1 : 0, i = order.indexOf(name) + d; if (e.key.startsWith("Arrow") && d) { e.preventDefault(); if (i >= 0 && i < order.length) { put(name, i); setSaid(`${name}, position ${i + 1} of ${order.length}`); } } };
  return (
    <div className="@container bg-[var(--k-bg-app)]"><p className="sr-only" aria-live="polite">{said}</p>
      <AnimatePresence initial={false}>{notice && <PageNotice onClose={() => setNotice(false)}>Drag a card by its handle to move it.</PageNotice>}</AnimatePresence>
      <div className="flex h-12 items-center justify-end gap-2 px-4"><button type="button" disabled={busy} onClick={() => { setBusy(true); t.current = window.setTimeout(() => { setBusy(false); setFresh("Updated just now"); }, 1500); }} className="flex h-7 items-center gap-1.5 rounded-full border bg-[var(--k-bg-raise)] px-2.5 text-[13px] text-[var(--k-ink-2)] transition-colors hover:text-[var(--k-ink)]"><RefreshCw className={cn("size-3.5", busy && "animate-spin motion-reduce:animate-none")} />{busy ? "Updating" : fresh}</button></div>
      <div className="grid gap-3 px-4 pb-4 @2xl:grid-cols-2 @6xl:grid-cols-4">{order.map((name) => (
        <motion.article layout key={name} transition={spring} onDragOver={(e) => { e.preventDefault(); if (held && held !== name) put(held, order.indexOf(name)); }} onDrop={(e) => e.preventDefault()} className={cn("group/card flex h-[240px] flex-col rounded-xl border border-[var(--k-line-soft)] bg-[var(--k-bg-raise)] p-4 shadow-[var(--k-shadow-raise)] transition-[border-color,opacity] hover:border-[var(--k-line-strong)]", held === name && "opacity-50")}>
          <header className="-ml-4 mb-3 flex h-6 items-center"><button type="button" draggable aria-label={`Move ${name}. Use the arrow keys.`} onKeyDown={(e) => key(e, name)} onDragStart={(e) => { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", name); setHeld(name); }} onDragEnd={() => setHeld("")} className="!cursor-grab rounded text-[var(--k-ink-3)] opacity-0 transition-opacity focus-visible:opacity-100 active:!cursor-grabbing group-hover/card:opacity-100 pointer-coarse:opacity-100"><GripVertical className="size-4" /></button><h3 className="text-sm font-semibold">{name}</h3></header>
          <div className="min-h-0 flex-1">{busy ? <Skeleton shape="card" label={`Loading ${name}`} /> : CARDS[name]()}</div>
        </motion.article>))}</div>
    </div>
  );
}

/* ── Property list ── */
const cell = "flex h-8 items-center gap-2 rounded-lg px-2 text-left text-sm transition-colors hover:bg-[var(--k-bg-mute)] aria-expanded:bg-[var(--k-bg-mute)]";
const None = () => <span className="text-[var(--k-ink-3)]">Empty</span>;
export function PropertyList() {
  const [status, setStatus] = useState<Status>("progress"), [who, setWho] = useState(""), [flag, setFlag] = useState<Priority | "">("high"), [est, setEst] = useState("");
  const row = (icon: ReactNode, name: string, value: ReactNode) => <div key={name} className="grid min-h-10 grid-cols-[132px_1fr] items-center"><dt className="flex items-center gap-2 text-sm text-[var(--k-ink-2)] [&_svg]:size-4">{icon}{name}</dt><dd className="flex min-w-0 items-center gap-1">{value}</dd></div>;
  return (
    <dl className="w-full max-w-[440px]">
      {row(<CircleCheck />, "Status", <><DropdownMenu><DropdownMenuTrigger className={cell} aria-label={`Status: ${STATUS[status].label}`}><StatusPill status={status} /></DropdownMenuTrigger><DropdownMenuContent align="start" className="w-44">{(Object.keys(STATUS) as Status[]).map((s) => <DropdownMenuItem key={s} onClick={() => setStatus(s)}><StatusIcon status={s} className="size-4" />{STATUS[s].label}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>{status !== "done" && <IconButton label="Mark as done" onClick={() => setStatus("done")}><Check /></IconButton>}</>)}
      {row(<Users />, "Assignee", <DropdownMenu><DropdownMenuTrigger className={cell} aria-label={`Assignee: ${who ? PEOPLE[who as keyof typeof PEOPLE].name : "empty"}`}>{who ? <><Avatar person={PEOPLE[who as keyof typeof PEOPLE]} size={20} />{PEOPLE[who as keyof typeof PEOPLE].name}</> : <None />}</DropdownMenuTrigger><DropdownMenuContent align="start" className="w-52">{Object.entries(PEOPLE).slice(0, 4).map(([k, p]) => <DropdownMenuItem key={k} onClick={() => setWho(k)}><Avatar person={p} size={20} />{p.name}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>)}
      {row(<Flag />, "Priority", <DropdownMenu><DropdownMenuTrigger className={cell} aria-label={`Priority: ${flag || "empty"}`}>{flag ? <PriorityFlag level={flag} /> : <None />}</DropdownMenuTrigger><DropdownMenuContent align="start" className="w-40">{PRIORITIES.map((p) => <DropdownMenuItem key={p} onClick={() => setFlag(p)}><PriorityFlag level={p} /></DropdownMenuItem>)}<DropdownMenuItem onClick={() => setFlag("")}>Clear</DropdownMenuItem></DropdownMenuContent></DropdownMenu>)}
      {row(<Clock />, "Estimate", <input aria-label="Estimate" value={est} onChange={(e) => setEst(e.target.value)} placeholder="Empty" className="h-8 w-32 rounded-lg bg-transparent px-2 text-base outline-none transition-colors placeholder:text-[var(--k-ink-3)] hover:bg-[var(--k-bg-mute)] focus:bg-[var(--k-bg-raise)] focus:ring-2 focus:ring-[var(--k-blue)] sm:text-sm" />)}
    </dl>
  );
}

/* ── View settings ── */
const HEIGHTS = { Small: 32, Medium: 40, Large: 48 };
export function ViewSettings() {
  const [h, setH] = useState<keyof typeof HEIGHTS>("Small"), [closed, setClosed] = useState(true), [due, setDue] = useState(true), [own, setOwn] = useState(false);
  const toggle = (name: string, on: boolean, set: (v: boolean) => void, hint?: string) => <label className="flex min-h-9 items-center justify-between gap-3 rounded-lg px-2 py-1 text-sm hover:bg-[var(--k-bg-soft)]"><span>{name}{hint && <span className="block text-[13px] leading-[18px] text-[var(--k-ink-3)]">{hint}</span>}</span><Switch checked={on} onCheckedChange={set} aria-label={name} /></label>;
  return (
    <div className="@container w-full"><div className="flex flex-col @xl:flex-row">
      <ul className="min-w-0 flex-1 p-4">{TASKS.filter((t) => closed || t.status !== "done").map((t) => <motion.li layout="position" key={t.id} initial={false} animate={{ height: HEIGHTS[h] }} transition={spring} className="flex items-center gap-2.5 overflow-hidden border-b border-[var(--k-line-soft)] text-sm"><StatusIcon status={t.status} className="size-4 shrink-0" /><span className="min-w-0 flex-1 truncate">{t.name}</span>{due && <span className="text-[13px] text-[var(--k-ink-3)]">{t.due}</span>}</motion.li>)}</ul>
      <aside aria-label="View settings" className="shrink-0 border-t bg-[var(--k-bg-raise)] p-3 @xl:w-[264px] @xl:border-l @xl:border-t-0"><h3 className="px-2 pb-2 pt-1 text-sm font-semibold">View settings</h3>
        <DropdownMenu><DropdownMenuTrigger className="flex h-9 w-full items-center justify-between rounded-lg px-2 text-sm hover:bg-[var(--k-bg-soft)] aria-expanded:bg-[var(--k-bg-soft)]">Row height<span className="flex items-center gap-1 text-[var(--k-ink-3)]">{h}<ChevronRight className="size-4" /></span></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-36">{Object.keys(HEIGHTS).map((x) => <DropdownMenuItem key={x} onClick={() => setH(x as keyof typeof HEIGHTS)}>{x}{x === h && <Check className="ml-auto size-4" />}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
        {toggle("Show done tasks", closed, setClosed)}{toggle("Show due dates", due, setDue)}<div className="my-2 border-t" />{toggle("Only I can see this view", own, setOwn)}
      </aside></div></div>
  );
}

/* ── View toolbar ── */
const pill = "inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full border px-2.5 text-[13px] font-medium transition-colors";
const off = "border-[var(--k-line)] text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)]", lit = "border-transparent bg-[var(--k-indigo-bg)] text-[var(--k-indigo-tx)]";
export function ViewToolbar() {
  const base = { group: "Status", sub: false, mine: false }, [saved, setSaved] = useState(base), [v, setV] = useState(base);
  const dirty = JSON.stringify(saved) !== JSON.stringify(v);
  return (
    <div role="toolbar" aria-label="View" className="flex w-full flex-wrap items-center gap-1.5">
      <DropdownMenu><DropdownMenuTrigger className={cn(pill, v.group === "None" ? off : lit)}><Layers className="size-3.5" />Group: {v.group}</DropdownMenuTrigger><DropdownMenuContent align="start" className="w-40">{["None", "Status", "Assignee", "Priority"].map((g) => <DropdownMenuItem key={g} onClick={() => setV({ ...v, group: g })}>{g}{g === v.group && <Check className="ml-auto size-4" />}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
      <button type="button" aria-pressed={v.sub} onClick={() => setV({ ...v, sub: !v.sub })} className={cn(pill, v.sub ? lit : off)}><ListTree className="size-3.5" />Subtasks</button>
      <button type="button" aria-pressed={v.mine} onClick={() => setV({ ...v, mine: !v.mine })} className={cn(pill, v.mine ? lit : off)}><Avatar person={PEOPLE.meera} size={16} />My tasks</button>
      <AnimatePresence>{dirty && <motion.span initial={{ opacity: 0, x: 6 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.16 }} className="ml-auto flex gap-1.5"><button type="button" onClick={() => setV(saved)} className={cn(pill, off)}>Undo</button><button type="button" onClick={() => setSaved(v)} className={cn(pill, "border-transparent bg-[var(--k-orange-bg)] text-[var(--k-orange-tx)]")}>Save view</button></motion.span>}</AnimatePresence>
    </div>
  );
}

/* ── Gallery picker ── */
type Item = { name: string; text: string; group: string; app: AppName; hue: string; art: "list" | "donut" | "number" | "bars" };
const GALLERY: Item[] = [
  { name: "Task list", text: "Tasks from any list", group: "Tasks", app: "tasks", hue: "plum", art: "list" }, { name: "By status", text: "A ring split by status", group: "Tasks", app: "dashboards", hue: "teal", art: "donut" },
  { name: "Task count", text: "One number, kept current", group: "Tasks", app: "goals", hue: "orange", art: "number" }, { name: "Time by person", text: "Hours logged this week", group: "Time", app: "time", hue: "blue", art: "bars" },
  { name: "Time left", text: "Estimate minus logged", group: "Time", app: "time", hue: "indigo", art: "number" }, { name: "Recent docs", text: "What the team wrote last", group: "Docs", app: "docs", hue: "pink", art: "list" },
];
const Art = ({ kind, hue }: { kind: Item["art"]; hue: string }) => { const c = `var(--k-app-${hue})`; return (
  <svg aria-hidden viewBox="0 0 200 112" className="block w-full" style={{ background: c }}><rect x="24" y="16" width="152" height="80" rx="10" fill="var(--k-bg-raise)" />
    {kind === "list" && [34, 52, 70].map((y, i) => <g key={y}><circle cx="42" cy={y + 4} r="4" fill={c} /><rect x="54" y={y} width={[84, 64, 74][i]} height="8" rx="4" fill="var(--k-bg-select)" /><rect x="150" y={y} width="12" height="8" rx="4" fill="var(--k-bg-select)" /></g>)}
    {kind === "donut" && <g fill="none" strokeWidth="11"><circle cx="100" cy="56" r="23" stroke="var(--k-bg-select)" /><circle cx="100" cy="56" r="23" stroke={c} strokeDasharray="88 145" transform="rotate(-90 100 56)" /></g>}
    {kind === "number" && <text x="100" y="67" textAnchor="middle" fontSize="32" fontWeight="650" letterSpacing="-1.5" fill="var(--k-ink)" style={{ fontFamily: "var(--k-font-display)" }}>{hue === "indigo" ? "6h" : "128"}</text>}
    {kind === "bars" && [22, 40, 30, 48].map((h, i) => <rect key={i} x={56 + i * 24} y={84 - h} width="14" height={h} rx="4" fill={i === 3 ? c : "var(--k-bg-select)"} />)}</svg>); };
export function GalleryPicker() {
  const [group, setGroup] = useState("All"), [q, setQ] = useState(""), [added, setAdded] = useState("");
  const hits = GALLERY.filter((g) => (group === "All" || g.group === group) && `${g.name} ${g.text}`.toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <div className="@container w-full overflow-hidden rounded-[20px] bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-pop)]">
      <div className="flex items-center gap-3 border-b p-3 pl-5"><h3 className="text-[15px] font-semibold">Add a card</h3><label className="ml-auto flex h-8 w-full max-w-[220px] items-center gap-2 rounded-full border px-3 focus-within:border-[var(--k-blue)]"><Search className="size-4 shrink-0 text-[var(--k-ink-3)]" /><input type="search" aria-label="Search cards" placeholder="Search" value={q} onChange={(e) => setQ(e.target.value)} className="min-w-0 flex-1 bg-transparent text-base outline-none sm:text-sm" /></label></div>
      <div className="flex flex-col @2xl:h-[400px] @2xl:flex-row"><div role="group" aria-label="Card type" className="flex shrink-0 gap-1 overflow-x-auto p-3 @2xl:w-[168px] @2xl:flex-col @2xl:border-r">{["All", "Tasks", "Time", "Docs"].map((g) => <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)} className={cn("h-8 shrink-0 rounded-lg px-3 text-left text-sm transition-colors", group === g ? "bg-[var(--k-bg-select)] font-medium" : "text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)]")}>{g}</button>)}</div>
        <div className="k-scroll-fade max-h-[400px] min-w-0 flex-1 overflow-y-auto p-4"><p className="sr-only" role="status">{added ? `${added} added` : `${hits.length} cards`}</p>
          {hits.length ? <ul className="grid gap-3 @md:grid-cols-2 @4xl:grid-cols-3">{hits.map((g) => <li key={g.name}><button type="button" onClick={() => setAdded(g.name)} className="group/pick w-full overflow-hidden rounded-xl border text-left transition-[border-color,box-shadow] hover:border-[var(--k-line-strong)] hover:shadow-[var(--k-shadow-card)]"><Art kind={g.art} hue={g.hue} /><span className="flex items-center gap-2.5 p-3"><AppIcon name={g.app} /><span className="min-w-0 flex-1"><span className="block text-sm font-semibold">{g.name}</span><span className="block truncate text-[13px] text-[var(--k-ink-2)]">{g.text}</span></span>{added === g.name ? <Check aria-label="Added" className="size-4 text-[var(--k-green-tx)]" /> : <Plus className="size-4 text-[var(--k-ink-3)] opacity-0 transition-opacity group-hover/pick:opacity-100" />}</span></button></li>)}</ul>
            : <div className="py-10 text-center"><EmptyArt kind="search" /><h4 className="mt-3 font-semibold">No cards match "{q}"</h4><Button variant="outline" size="sm" className="mt-3" onClick={() => { setQ(""); setGroup("All"); }}>Clear search</Button></div>}</div></div>
    </div>
  );
}

/* ── Effect tuner: pick, adjust, copy ── */
const FX = {
  Sweep: { use: "Loading something whose shape you know.", not: "Finished content, buttons.", speed: 750, range: [600, 1600], strength: 60 },
  Pulse: { use: "Waiting with no shape to show, like starting the app.", not: "More than one thing on the screen.", speed: 1600, range: [1200, 2400], strength: 60 },
  Glow: { use: "The one active item on a night surface.", not: "Cards, buttons, text.", speed: 0, range: [0, 0], strength: 70 },
  Ring: { use: "Where people talk to the AI, while focused.", not: "Ordinary inputs.", speed: 0, range: [0, 0], strength: 100 },
  Wash: { use: "The top edge of sign in, onboarding and AI home.", not: "Behind tables and lists.", speed: 0, range: [0, 0], strength: 20 },
};
type Fx = keyof typeof FX;
export function EffectTuner() {
  const [fx, setFx] = useState<Fx>("Sweep"), [hue, setHue] = useState("violet"), [speed, setSpeed] = useState(750), [amount, setAmount] = useState(60);
  const f = FX[fx], moving = f.speed > 0, c = `var(--k-app-${hue})`, tint = `color-mix(in srgb, ${c} ${amount}%, transparent)`;
  const pick = (x: Fx) => { setFx(x); setSpeed(FX[x].speed); setAmount(FX[x].strength); };
  const css = fx === "Sweep" ? `<span class="k-sheen" style="--sheen-speed: ${speed}ms; --sheen-strength: ${amount}%" />` : fx === "Pulse" ? `<img class="k-pulse" style="--pulse-speed: ${speed}ms; --pulse-low: ${(1 - amount / 100).toFixed(2)}" />` : fx === "Glow" ? `<span class="k-glow" style="--glow: ${tint}" />` : fx === "Ring" ? `<div class="k-ring-glance" />` : `background: radial-gradient(60% 100% at 50% 0%, ${tint}, transparent);`;
  return (
    <div className="@container overflow-hidden rounded-[20px] border"><div className="grid @3xl:grid-cols-[1fr_300px]">
      <div className="relative grid min-h-[260px] place-items-center overflow-hidden p-8">
        {fx === "Sweep" && <div style={{ "--sheen-speed": `${speed}ms`, "--sheen-strength": `${amount}%` } as CSSProperties} className="w-full max-w-[320px]"><Skeleton shape="card" /></div>}
        {fx === "Pulse" && <span className="k-pulse" style={{ "--pulse-speed": `${speed}ms`, "--pulse-low": 1 - amount / 100 } as CSSProperties}><BrandMark className="size-14" /></span>}
        {fx === "Glow" && <span className="grid size-32 place-items-center rounded-2xl bg-black"><span className="k-glow relative grid size-11 place-items-center" style={{ "--glow": tint } as CSSProperties}><AiMark className="relative size-5" /></span></span>}
        {fx === "Ring" && <div className="k-ring-glance w-full max-w-[320px] rounded-[15px] px-4 py-3 text-[var(--k-ink-3)]">Ask about your work</div>}
        {fx === "Wash" && <span className="absolute inset-0" style={{ background: `radial-gradient(60% 100% at 50% 0%, ${tint}, transparent)` }} />}
      </div>
      <div className="space-y-4 border-t p-5 text-sm @3xl:border-l @3xl:border-t-0">
        <div role="group" aria-label="Effect" className="flex flex-wrap gap-1.5">{(Object.keys(FX) as Fx[]).map((x) => <button key={x} type="button" aria-pressed={fx === x} onClick={() => pick(x)} className={cn(pill, fx === x ? lit : off)}>{x}</button>)}</div>
        {(fx === "Glow" || fx === "Wash") && <div role="group" aria-label="Colour" className="flex flex-wrap gap-1.5">{["violet", "blue", "teal", "pink", "red", "orange"].map((h) => <button key={h} type="button" aria-label={h} aria-pressed={hue === h} onClick={() => setHue(h)} className="size-7 rounded-full border-2 border-[var(--k-bg)] aria-pressed:outline-2 aria-pressed:outline-[var(--k-ink)]" style={{ background: `var(--k-app-${h})` }} />)}</div>}
        {moving && <SliderField label="Speed" unit=" ms" min={f.range[0]} max={f.range[1]} step={50} value={speed} onChange={setSpeed} />}
        {fx !== "Ring" && <SliderField label="Strength" unit="%" min={10} max={fx === "Wash" ? 35 : 90} step={5} value={amount} onChange={setAmount} />}
        <dl className="space-y-1.5 text-[13px] leading-[18px]"><div><dt className="inline font-semibold">Use for </dt><dd className="inline text-[var(--k-ink-2)]">{f.use}</dd></div><div><dt className="inline font-semibold">Not for </dt><dd className="inline text-[var(--k-ink-2)]">{f.not}</dd></div></dl>
        <div className="-ml-2.5"><CopyButton value={css} label="Copy code" /></div>
      </div></div>
    </div>
  );
}

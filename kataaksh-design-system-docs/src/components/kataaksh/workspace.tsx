import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { ContextMenu } from "@base-ui/react/context-menu";
import { AnimatePresence, Reorder, motion, useDragControls } from "motion/react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Bell, Bookmark, Bot, Check, ChevronRight, Columns3, Copy, ExternalLink, FileText, Folder, GripVertical, House, LayoutGrid, List, LoaderCircle, Lock, MessageSquare, Moon, Pencil, Plus, RefreshCw, Search, Square, Sun, ThumbsDown, ThumbsUp, Trash2, User, X, type LucideIcon } from "lucide-react";
import { cn, dragLock } from "@/lib/utils";
import { Morph, Turn, useSize } from "./motion";
import { Checkbox } from "@/components/ui/checkbox";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AiBadge, Avatar, Button, Count, AiMark, IconButton, Kbd, PRIORITIES, PriorityFlag, STATUS, STATUS_ORDER, StatusIcon, StatusPill, Tag, type Person, type Priority, type Status } from "./kit";
import { PEOPLE, TASKS, Tile, type Task } from "./work";

/* ── Context menu ── */
const item = "flex h-8 cursor-pointer items-center gap-2 rounded-lg px-2 text-sm outline-none select-none data-highlighted:bg-[var(--k-bg-mute)] [&>svg]:size-4 [&>svg]:text-[var(--k-ink-2)]";
export function TaskContextMenu({ children }: { children: ReactNode }) {
  return (
    <ContextMenu.Root>
      <ContextMenu.Trigger className="block w-full">{children}</ContextMenu.Trigger>
      <ContextMenu.Portal><ContextMenu.Positioner className="z-50"><ContextMenu.Popup className="w-52 origin-(--transform-origin) rounded-xl bg-[var(--k-bg-raise)] p-1 text-[var(--k-ink)] shadow-[var(--k-shadow-pop)] transition-[transform,opacity] duration-150 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0">
        <ContextMenu.Item className={item}><ExternalLink />Open in new tab</ContextMenu.Item><ContextMenu.Item className={item} onClick={() => toast("Link copied")}><Copy />Copy link<span className="ml-auto"><Kbd keys={["⌘", "L"]} /></span></ContextMenu.Item><ContextMenu.Item className={item}><Pencil />Rename<span className="ml-auto"><Kbd keys={["R"]} /></span></ContextMenu.Item>
        <ContextMenu.Separator className="my-1 h-px bg-[var(--k-line)]" />
        <ContextMenu.Item className={cn(item, "text-[var(--k-red-tx)] [&>svg]:text-current")} onClick={() => toast("Task moved to Trash")}><Trash2 />Delete</ContextMenu.Item>
      </ContextMenu.Popup></ContextMenu.Positioner></ContextMenu.Portal>
    </ContextMenu.Root>
  );
}
export const ContextMenuDemo = () => <div className="w-full max-w-[420px]">{TASKS.slice(0, 3).map((t) => <TaskContextMenu key={t.id}><div tabIndex={0} className="flex h-10 items-center gap-2 rounded-lg border-b border-[var(--k-line-soft)] px-2 text-sm hover:bg-[var(--k-bg-soft)]"><StatusIcon status={t.status} />{t.name}</div></TaskContextMenu>)}</div>;

/* ── Bulk action bar ── */
export const BulkBar = ({ n, onClear, onStatus, onDelete }: { n: number; onClear: () => void; onStatus: (s: Status) => void; onDelete: () => void }) => (
  /* The row is always there, so nothing below moves when the bar comes or goes. */
  <div className="pointer-events-none sticky bottom-3 z-10 mt-3 flex h-11 justify-center"><AnimatePresence>{n > 0 && (
    <motion.div role="toolbar" aria-label="Actions for the selected tasks" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: 0.2 }} className="pointer-events-auto flex w-fit items-center gap-1 rounded-xl bg-[#202020] p-1.5 text-sm text-white shadow-[var(--k-shadow-pop)]">
      <span role="status" className="px-2 font-semibold tabular-nums"><Morph>{`${n} selected`}</Morph></span><span className="h-5 w-px bg-white/20" />
      <DropdownMenu><DropdownMenuTrigger render={<button type="button" className="h-8 rounded-lg px-2.5 hover:bg-white/10" />}>Set status</DropdownMenuTrigger><DropdownMenuContent side="top" className="w-40 rounded-xl p-1">{STATUS_ORDER.map((s) => <DropdownMenuItem key={s} className="h-8 rounded-lg" onClick={() => onStatus(s)}><StatusIcon status={s} />{STATUS[s].label}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
      <button type="button" onClick={onDelete} className="h-8 rounded-lg px-2.5 hover:bg-white/10">Delete</button>
      <button type="button" aria-label="Clear selection" onClick={onClear} className="grid size-8 place-items-center rounded-lg hover:bg-white/10"><X className="size-4" /></button>
    </motion.div>)}</AnimatePresence></div>
);

/* ── Data table: sort, resize, hide, edit in place, select ── */
type Col = "name" | "status" | "who" | "priority" | "tag";
const COLS: { id: Col; label: string; w: number }[] = [{ id: "name", label: "Name", w: 178 }, { id: "status", label: "Status", w: 124 }, { id: "who", label: "Assignee", w: 100 }, { id: "priority", label: "Priority", w: 98 }, { id: "tag", label: "Team", w: 108 }];
const rank = (t: Task, c: Col): string | number => (c === "status" ? STATUS_ORDER.indexOf(t.status) : c === "priority" ? PRIORITIES.indexOf(t.priority) : c === "who" ? t.who.name : t[c]);
export function DataTable() {
  const [rows, setRows] = useState(TASKS.slice(0, 6));
  const [sort, setSort] = useState<{ c: Col; up: boolean } | null>({ c: "priority", up: true });
  const [w, setW] = useState<Record<string, number>>(() => Object.fromEntries(COLS.map((c) => [c.id, c.w])));
  const [hidden, setHidden] = useState<Col[]>([]);
  const [sel, setSel] = useState<string[]>(["t1", "t3"]);
  const [edit, setEdit] = useState<string | null>(null);
  const cols = COLS.filter((c) => !hidden.includes(c.id));
  const shown = sort ? [...rows].sort((a, b) => { const x = rank(a, sort.c), y = rank(b, sort.c); return (x < y ? -1 : x > y ? 1 : 0) * (sort.up ? 1 : -1); }) : rows;
  const set = (id: string, p: Partial<Task>) => setRows((r) => r.map((t) => (t.id === id ? { ...t, ...p } : t)));
  const size = (c: Col, v: number) => setW((x) => ({ ...x, [c]: Math.max(80, Math.min(480, v)) }));
  const drag = (c: Col) => (e: React.PointerEvent) => { const s = e.clientX, from = w[c], el = e.currentTarget; el.setPointerCapture(e.pointerId); dragLock("col-resize"); const mv = (x: Event) => size(c, from + (x as PointerEvent).clientX - s); el.addEventListener("pointermove", mv); el.addEventListener("pointerup", () => el.removeEventListener("pointermove", mv), { once: true }); };
  const save = (id: string, v: string) => { if (v.trim()) set(id, { name: v.trim() }); setEdit(null); };
  return (
    <div className="w-full">
      <div className="mb-2 flex justify-end"><DropdownMenu><DropdownMenuTrigger render={<Button variant="outline" size="sm" />}><Columns3 />Columns</DropdownMenuTrigger><DropdownMenuContent align="end" className="w-44 rounded-xl p-1"><DropdownMenuGroup><DropdownMenuLabel>Show</DropdownMenuLabel>{COLS.slice(1).map((c) => <DropdownMenuCheckboxItem key={c.id} className="h-8 rounded-lg" checked={!hidden.includes(c.id)} closeOnClick={false} onCheckedChange={(on) => setHidden(on ? hidden.filter((h) => h !== c.id) : [...hidden, c.id])}>{c.label}</DropdownMenuCheckboxItem>)}</DropdownMenuGroup></DropdownMenuContent></DropdownMenu></div>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Tasks table">
        <table className="table-fixed border-collapse text-sm" style={{ width: 40 + cols.reduce((n, c) => n + w[c.id], 0) }}>
          <colgroup><col style={{ width: 40 }} />{cols.map((c) => <col key={c.id} style={{ width: w[c.id] }} />)}</colgroup>
          <thead><tr className="border-b text-left text-[13px] text-[var(--k-ink-3)]"><th className="h-9 pl-2"><Checkbox aria-label="Select all" checked={sel.length === rows.length && rows.length > 0} indeterminate={sel.length > 0 && sel.length < rows.length} onCheckedChange={(v) => setSel(v ? rows.map((r) => r.id) : [])} /></th>
            {cols.map((c) => { const on = sort?.c === c.id; return <th key={c.id} scope="col" aria-sort={on ? (sort.up ? "ascending" : "descending") : "none"} className="group relative font-medium"><button type="button" onClick={() => setSort(!on ? { c: c.id, up: true } : sort.up ? { c: c.id, up: false } : null)} className={cn("flex h-7 items-center gap-1 rounded-md px-2 hover:bg-[var(--k-bg-mute)]", on && "text-[var(--k-ink)]")}>{c.label}{on ? sort.up ? <ArrowUp className="size-3.5" /> : <ArrowDown className="size-3.5" /> : <ArrowUp className="size-3.5 opacity-0 group-hover:opacity-50" />}</button>
              <span role="separator" aria-orientation="vertical" aria-label={`Resize ${c.label}`} aria-valuenow={w[c.id]} aria-valuemin={80} aria-valuemax={480} tabIndex={0} onPointerDown={drag(c.id)} onKeyDown={(e) => { if (e.key === "ArrowRight") size(c.id, w[c.id] + 10); if (e.key === "ArrowLeft") size(c.id, w[c.id] - 10); }} className="absolute inset-y-1.5 right-0 w-2 cursor-col-resize touch-none after:absolute after:inset-y-0 after:right-0 after:w-px after:bg-[var(--k-line)] hover:after:w-0.5 hover:after:bg-[var(--k-blue)]" /></th>; })}</tr></thead>
          <tbody>{shown.map((t) => { const on = sel.includes(t.id); return (
            <tr key={t.id} className={cn("border-b border-[var(--k-line-soft)]", on ? "bg-[var(--k-indigo-bg)]" : "hover:bg-[var(--k-bg-soft)]")}><td className="h-10 pl-2"><Checkbox aria-label={`Select ${t.name}`} checked={on} onCheckedChange={() => setSel(on ? sel.filter((x) => x !== t.id) : [...sel, t.id])} /></td>
              {cols.map((c) => <td key={c.id} className="overflow-hidden px-2">{c.id === "name" ? (edit === t.id ? <input autoFocus aria-label="Task name" defaultValue={t.name} onFocus={(e) => e.target.select()} onBlur={(e) => save(t.id, e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") save(t.id, e.currentTarget.value); if (e.key === "Escape") setEdit(null); }} className="-ml-1.5 h-7 w-full rounded-md border border-[var(--k-blue)] bg-[var(--k-bg-raise)] px-1.5 outline-none" /> : <button type="button" title="Rename" onClick={() => setEdit(t.id)} className="block w-full cursor-text! truncate text-left">{t.name}</button>)
                : c.id === "status" ? <DropdownMenu><DropdownMenuTrigger render={<button type="button" aria-label={`Status: ${STATUS[t.status].label}. Change`} />}><StatusPill status={t.status} size="sm" /></DropdownMenuTrigger><DropdownMenuContent className="w-40 rounded-xl p-1">{STATUS_ORDER.map((s) => <DropdownMenuItem key={s} className="h-8 rounded-lg" onClick={() => set(t.id, { status: s })}><StatusIcon status={s} />{STATUS[s].label}</DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu>
                  : c.id === "who" ? <span className="flex items-center gap-1.5 truncate"><Avatar person={t.who} size={20} />{t.who.name.split(" ")[0]}</span> : c.id === "priority" ? <PriorityFlag level={t.priority} /> : <Tag hue={t.hue}>{t.tag}</Tag>}</td>)}</tr>); })}</tbody>
        </table></div>
      <BulkBar n={sel.length} onClear={() => setSel([])} onStatus={(s) => { setRows((r) => r.map((t) => (sel.includes(t.id) ? { ...t, status: s } : t))); toast(`${sel.length} tasks moved to ${STATUS[s].label}`); setSel([]); }} onDelete={() => { const before = rows; setRows(rows.filter((t) => !sel.includes(t.id))); toast(`${sel.length} tasks deleted`, { action: { label: "Undo", onClick: () => setRows(before) } }); setSel([]); }} />
    </div>
  );
}
export function BulkDemo() { const [n, setN] = useState(3); return <div className="relative flex min-h-24 w-full flex-col justify-center pb-3">{n === 0 && <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2, delay: 0.16 }} className="absolute inset-0 grid place-items-center"><Button variant="outline" onClick={() => setN(3)}>Select 3 tasks</Button></motion.div>}<BulkBar n={n} onClear={() => setN(0)} onStatus={(s) => { toast(`3 tasks moved to ${STATUS[s].label}`); setN(0); }} onDelete={() => { toast("3 tasks deleted"); setN(0); }} /></div>; }

/* ── Saved views ── */
export function SavedViews() {
  const [views, setViews] = useState(["Everything", "Mine", "Late", "Due this week"]);
  const [on, setOn] = useState("Mine"), [dirty, setDirty] = useState(true), [naming, setNaming] = useState(false);
  const save = (v: string) => { const n = v.trim(); if (n && !views.includes(n)) { setViews([...views, n]); setOn(n); setDirty(false); } setNaming(false); };
  return (
    <div className="no-scrollbar flex w-full items-center gap-1.5 overflow-x-auto p-1">
      {views.map((v) => <button key={v} type="button" aria-pressed={on === v} onClick={() => { setOn(v); setDirty(false); }} className={cn("flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-sm", on === v ? "bg-[var(--k-ink)] font-medium text-[var(--k-on-ink)]" : "text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)]")}>{v}{on === v && dirty && <><span aria-hidden className="size-1.5 rounded-full bg-[var(--k-orange)]" /><span className="sr-only">, changed</span></>}</button>)}
      {naming ? <input autoFocus aria-label="Name this view" placeholder="Name this view" onBlur={(e) => save(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") save(e.currentTarget.value); if (e.key === "Escape") setNaming(false); }} className="h-8 w-36 shrink-0 rounded-full border border-[var(--k-blue)] bg-transparent px-3 text-sm outline-none" /> : dirty ? <Button variant="ghost" className="rounded-full" onClick={() => setNaming(true)}><Bookmark />Save as a view</Button> : <Button variant="ghost" className="rounded-full" onClick={() => setDirty(true)}>Change a filter</Button>}
    </div>
  );
}

/* ── Sortable list ── */
function SortRow({ v, i, n, move }: { v: string; i: number; n: number; move: (d: number) => void }) {
  const c = useDragControls();
  return (
    <Reorder.Item value={v} dragListener={false} dragControls={c} whileDrag={{ scale: 1.02, boxShadow: "var(--k-shadow-pop)" }} className="flex h-11 items-center gap-1 rounded-lg border bg-[var(--k-bg-raise)] pr-3 text-sm">
      <button type="button" aria-label={`${v}, position ${i + 1} of ${n}. Use up and down arrows to move.`} onPointerDown={(e) => { dragLock("grabbing"); c.start(e); }} onKeyDown={(e) => { const d = e.key === "ArrowUp" ? -1 : e.key === "ArrowDown" ? 1 : 0; if (d) { e.preventDefault(); move(d); const el = e.currentTarget; requestAnimationFrame(() => el.focus()); } }} className="grid size-9 cursor-grab! touch-none place-items-center rounded-md text-[var(--k-ink-3)] active:cursor-grabbing!"><GripVertical className="size-4" /></button>{v}
    </Reorder.Item>
  );
}
export function SortableList() {
  const [xs, setXs] = useState(["Write the claim", "Draw the frame", "Review with legal", "Schedule the email"]);
  const move = (i: number) => (d: number) => { const j = i + d; if (j < 0 || j >= xs.length) return; const n = [...xs]; [n[i], n[j]] = [n[j], n[i]]; setXs(n); };
  return <div className="w-full max-w-[360px]"><Reorder.Group axis="y" values={xs} onReorder={setXs} className="space-y-1.5">{xs.map((x, i) => <SortRow key={x} v={x} i={i} n={xs.length} move={move(i)} />)}</Reorder.Group><p className="sr-only" role="status">{xs.join(", ")}</p></div>;
}

/* ── Tree ── */
type Node = { name: string; icon: LucideIcon; kids?: Node[] };
const TREE: Node[] = [{ name: "Website", icon: LayoutGrid, kids: [{ name: "Spring launch", icon: Folder, kids: [{ name: "Tasks", icon: List }, { name: "Launch brief", icon: FileText }] }, { name: "Brand assets", icon: FileText }] }, { name: "Events", icon: LayoutGrid, kids: [{ name: "Venue list", icon: List }] }];
export function Tree() {
  const [open, setOpen] = useState(["Website", "Spring launch"]), [on, setOn] = useState("Tasks");
  const size = useSize(0.2);
  const flat = (ns: Node[], d = 1): { n: Node; d: number; up?: string }[] => ns.flatMap((n) => [{ n, d }, ...(n.kids && open.includes(n.name) ? flat(n.kids, d + 1) : [])]);
  const rows = flat(TREE), focus = (s?: string) => s && document.getElementById(`tree-${s}`)?.focus();
  const key = (e: KeyboardEvent, i: number) => {
    const { n, d } = rows[i], has = !!n.kids, isOpen = open.includes(n.name);
    const go: Record<string, () => void> = { ArrowDown: () => focus(rows[i + 1]?.n.name), ArrowUp: () => focus(rows[i - 1]?.n.name), ArrowRight: () => (has && !isOpen ? setOpen([...open, n.name]) : has && focus(rows[i + 1]?.n.name)), ArrowLeft: () => (has && isOpen ? setOpen(open.filter((o) => o !== n.name)) : focus(rows.slice(0, i).reverse().find((r) => r.d === d - 1)?.n.name)), Enter: () => setOn(n.name) };
    if (go[e.key]) { e.preventDefault(); go[e.key](); }
  };
  return (
    <div role="tree" aria-label="Spaces" className="w-full max-w-[280px] text-sm"><AnimatePresence initial={false}>{rows.map(({ n, d }, i) => { const isOpen = open.includes(n.name); return (
      <motion.div key={n.name} initial={{ height: 0, opacity: 0 }} animate={{ height: 32, opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={size} id={`tree-${n.name}`} role="treeitem" aria-level={d} aria-expanded={n.kids ? isOpen : undefined} aria-selected={on === n.name} tabIndex={on === n.name || (!rows.some((r) => r.n.name === on) && i === 0) ? 0 : -1} onKeyDown={(e) => key(e, i)} onClick={() => { setOn(n.name); if (n.kids) setOpen(isOpen ? open.filter((o) => o !== n.name) : [...open, n.name]); }} style={{ paddingLeft: (d - 1) * 18 + 4 }} className={cn("flex cursor-pointer items-center gap-1.5 overflow-hidden rounded-lg pr-2", on === n.name ? "bg-[var(--k-bg-select)] font-medium" : "text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)]")}>
        <Turn on={isOpen} by={90} className={cn(!n.kids && "invisible")}><ChevronRight className="size-3.5" /></Turn><n.icon className="size-4 shrink-0" />{n.name}</motion.div>); })}</AnimatePresence></div>
  );
}

/* ── Split view and decision card ── */
export function SplitView() {
  const [on, setOn] = useState(TASKS[2]), [detail, setDetail] = useState(false);
  return (
    <div className="@container w-full"><div className="grid min-h-[300px] @2xl:grid-cols-[260px_1fr]">
      <ul className={cn("border-r-0 p-2 @2xl:block @2xl:border-r", detail && "hidden")}>{TASKS.slice(0, 6).map((t) => <li key={t.id}><button type="button" aria-current={on.id === t.id || undefined} onClick={() => { setOn(t); setDetail(true); }} className={cn("flex w-full gap-2 rounded-lg p-2.5 text-left text-sm", on.id === t.id ? "bg-[var(--k-bg-select)]" : "hover:bg-[var(--k-bg-mute)]")}><StatusIcon status={t.status} className="mt-0.5" /><span className="min-w-0"><span className="block truncate font-medium">{t.name}</span><span className="text-[13px] text-[var(--k-ink-2)]">{t.who.name} · {t.due}</span></span></button></li>)}</ul>
      <section aria-label={on.name} className={cn("p-6 @2xl:block", !detail && "hidden")}><button type="button" onClick={() => setDetail(false)} className="mb-4 text-sm font-medium text-[var(--k-indigo)] @2xl:hidden">Back to the list</button><StatusPill status={on.status} /><h3 className="k-h3 mt-3">{on.name}</h3><div className="mt-5"><KeyFacts task={on} /></div></section>
    </div></div>
  );
}
export const KeyFacts = ({ task: t = TASKS[0] }: { task?: Task }) => (
  <dl className="grid w-full max-w-[420px] grid-cols-[110px_1fr] items-center gap-y-3 text-sm [&_dt]:text-[var(--k-ink-2)]"><dt>Assignee</dt><dd className="flex items-center gap-2"><Avatar person={t.who} size={22} />{t.who.name}</dd><dt>Due</dt><dd className={cn(t.late && "text-[var(--k-red-tx)]")}>{t.due}</dd><dt>Priority</dt><dd><PriorityFlag level={t.priority} /></dd><dt>Team</dt><dd><Tag hue={t.hue}>{t.tag}</Tag></dd><dt>Estimate</dt><dd className="text-[var(--k-ink-3)]">Not set</dd></dl>
);
export function DecisionCards() {
  const all = [{ id: 1, t: "Mark \"Pricing page copy\" as done", why: "All three comments are resolved and the page is live.", src: "Pricing page copy" }, { id: 2, t: "Move the demo recording to Thursday", why: "Ananya is away on Monday.", src: "Team calendar" }];
  const [xs, setXs] = useState(all);
  const act = (id: number, verb: string) => { const before = xs; setXs(xs.filter((x) => x.id !== id)); toast(verb, { action: { label: "Undo", onClick: () => setXs(before) } }); };
  return (
    <div className="w-full max-w-[560px]"><ul className="space-y-2"><AnimatePresence initial={false}>{xs.map((x) => <motion.li key={x.id} layout exit={{ opacity: 0, height: 0 }} className="overflow-hidden"><div className="flex flex-wrap items-center gap-4 rounded-xl border p-4 text-sm"><div className="min-w-[220px] flex-1"><p className="font-semibold">{x.t}</p><p className="mt-0.5 text-[var(--k-ink-2)]">{x.why}</p><p className="mt-2 flex items-center gap-1.5 text-[13px] text-[var(--k-ink-3)]"><AiMark className="size-3.5" />From {x.src}</p></div><div className="flex gap-2"><Button variant="outline" onClick={() => act(x.id, "Suggestion dismissed")}>Dismiss</Button><Button onClick={() => act(x.id, "Change made")}>Approve</Button></div></div></motion.li>)}</AnimatePresence></ul>
      {!xs.length && <div className="py-8 text-center text-sm"><p className="font-semibold">Nothing to decide</p><Button variant="ghost" className="mt-2" onClick={() => setXs(all)}>Show the examples again</Button></div>}</div>
  );
}

/* ── Display ── */
export function ScoreBadge({ score, size = 36 }: { score: number | null; size?: number }) {
  const parts: [string, number | null][] = [["Scope is written", 30], ["Owner and date set", 25], ["No open blockers", 17], ["Estimate", null]];
  const tone = score === null ? "gray" : score >= 70 ? "green" : score >= 40 ? "amber" : "red";
  return (
    <Popover><PopoverTrigger render={<button type="button" aria-label={score === null ? "Readiness unknown. See why" : `Readiness ${score} of 100. See why`} className={cn("grid place-items-center rounded-full font-semibold tabular-nums", score === null && "border border-dashed border-[var(--k-ink-faint)]")} style={{ width: size, height: size, fontSize: size * 0.36, background: score === null ? undefined : `var(--k-${tone}-bg)`, color: `var(--k-${tone}-tx)` }} />}>{score ?? "?"}</PopoverTrigger>
      <PopoverContent className="w-72 rounded-xl p-4"><p className="text-sm font-semibold">{score === null ? "Not enough to score" : `Readiness ${score} of 100`}</p><ul className="space-y-2.5 text-[13px]">{parts.map(([l, v]) => <li key={l}><div className="mb-1 flex justify-between"><span>{l}</span><span className="tabular-nums text-[var(--k-ink-2)]">{v === null || score === null ? "Unknown" : `+${v}`}</span></div><div className={cn("h-1 rounded-full", v === null || score === null ? "border border-dashed border-[var(--k-ink-faint)]" : "bg-[var(--k-bg-mute)]")}>{v !== null && score !== null && <div className="h-full rounded-full bg-[var(--k-ink-2)]" style={{ width: `${v / 0.3}%` }} />}</div></li>)}</ul></PopoverContent></Popover>
  );
}
export const HelpTerm = ({ term, children }: { term: string; children: ReactNode }) => <Popover><PopoverTrigger render={<button type="button" className="rounded-sm underline decoration-[var(--k-ink-faint)] decoration-dotted underline-offset-4 hover:decoration-[var(--k-ink)]" />}>{term}</PopoverTrigger><PopoverContent className="w-64 gap-0 rounded-xl p-3 text-sm leading-relaxed">{children}</PopoverContent></Popover>;
export const Meter = ({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) => {
  const over = value > max, near = value / max > 0.85, total = Math.max(value, max);
  return <div className="w-full text-sm"><div className="mb-2 flex justify-between gap-4"><span className="font-medium">{label}</span><span className={cn("tabular-nums", over ? "font-medium text-[var(--k-red-tx)]" : "text-[var(--k-ink-2)]")}><Morph>{over ? `${value - max}${unit} over` : `${value} of ${max}${unit}`}</Morph></span></div><div role="meter" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} aria-valuetext={`${value} of ${max}${unit}`} className="relative h-2 rounded-full bg-[var(--k-bg-mute)]"><motion.div initial={{ width: 0 }} whileInView={{ width: `${(value / total) * 100}%` }} viewport={{ once: true }} className="h-full rounded-full" style={{ background: over ? "var(--k-blocked-fill)" : near ? "var(--k-high)" : "var(--k-ink-2)" }} />{over && <span aria-hidden className="absolute -inset-y-1 w-0.5 bg-[var(--k-ink)]" style={{ left: `${(max / total) * 100}%` }} />}</div></div>;
};
export const Sparkline = ({ data, label, w = 96, h = 28 }: { data: number[]; label: string; w?: number; h?: number }) => { const hi = Math.max(...data), lo = Math.min(...data), pts = data.map((v, i) => [2 + (i / (data.length - 1)) * (w - 6), h - 3 - ((v - lo) / (hi - lo || 1)) * (h - 6)]), end = pts[pts.length - 1]; return <svg role="img" aria-label={label} width={w} height={h} className="overflow-visible"><polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke="var(--k-ink-faint)" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" /><circle cx={end[0]} cy={end[1]} r="2.75" fill="var(--k-indigo)" /></svg>; };
export const TextDiff = () => <div className="w-full max-w-[560px] rounded-xl border text-[15px] leading-[1.9]"><div className="flex items-center justify-between border-b px-4 py-2 text-[13px] text-[var(--k-ink-2)]"><span>Launch email, second draft</span><span className="tabular-nums"><span className="text-[var(--k-green-tx)]">+5</span> <span className="text-[var(--k-red-tx)]">−7</span> words</span></div><p className="p-4">Checkout now works in Safari. {[["del", "We are thrilled to announce that you"], ["ins", "You"]].map(([k, t]) => k === "del" ? <del key={t} className="rounded bg-[var(--k-red-bg)] px-0.5 text-[var(--k-red-tx)]"><span className="sr-only">Removed: </span>{t}</del> : <ins key={t} className="ml-1 rounded bg-[var(--k-green-bg)] px-0.5 text-[var(--k-green-tx)] no-underline"><span className="sr-only">Added: </span>{t}</ins>)} can pay in two steps <ins className="rounded bg-[var(--k-green-bg)] px-0.5 text-[var(--k-green-tx)] no-underline"><span className="sr-only">Added: </span>instead of five, today</ins>.</p></div>;
export const ActivityFeed = () => { const xs: [Person, ReactNode, string][] = [[PEOPLE.kabir, <>moved this to <StatusPill status="progress" size="sm" /></>, "9:40"], [PEOPLE.scout, <>set priority to <b className="font-medium">Urgent</b></>, "9:38"], [PEOPLE.meera, <>added <b className="font-medium">checkout-freeze.mov</b></>, "9:31"]]; return <ol className="w-full max-w-[460px] text-sm">{xs.map(([p, t, at], i) => <li key={at} className="relative flex items-start gap-3 pb-5 last:pb-0">{i < xs.length - 1 && <span aria-hidden className="absolute bottom-0 left-[11px] top-7 w-px bg-[var(--k-line)]" />}<Avatar person={p} size={23} /><p className="flex flex-1 flex-wrap items-center gap-x-1.5 leading-6"><b className="font-medium">{p.name}</b><span className="contents text-[var(--k-ink-2)]">{t}</span></p><time className="text-[13px] leading-6 text-[var(--k-ink-3)]">{at}</time></li>)}</ol>; };

/* ── States ── */
export const LockedState = () => <div className="max-w-[320px] py-6 text-center"><span className="mx-auto mb-4 grid size-10 place-items-center rounded-xl bg-[var(--k-bg-mute)]"><Lock className="size-[18px] text-[var(--k-ink-2)]" /></span><h3 className="font-semibold">Only admins can change billing</h3><p className="mb-4 mt-1 text-sm text-[var(--k-ink-2)]">Meera Nair is the admin for Lantern Studio.</p><Button variant="outline" onClick={() => toast("Request sent to Meera")}>Ask Meera</Button></div>;
export function SaveStatus() {
  const [s, setS] = useState<"saved" | "saving" | "offline">("saved"), t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  return <div className="w-full max-w-[420px]"><div className="mb-2 flex items-center justify-between text-sm"><label htmlFor="ss" className="font-medium">Notes</label><span role="status" className="flex items-center gap-1.5 text-[13px] text-[var(--k-ink-3)]">{s === "saving" ? <LoaderCircle className="size-3 animate-spin motion-reduce:animate-none" /> : s === "saved" && <motion.span initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.2 }}><Check className="size-3.5" /></motion.span>}<Morph>{s === "saving" ? "Saving" : s === "offline" ? "Offline, kept on this device" : "Saved"}</Morph></span></div><textarea id="ss" rows={3} defaultValue="Ask legal about the refund line." onChange={() => { if (s === "offline") return; setS("saving"); clearTimeout(t.current); t.current = window.setTimeout(() => setS("saved"), 900); }} className="w-full rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3 py-2 text-base outline-none focus:border-[var(--k-blue)] focus:ring-3 focus:ring-[#0091ff33] sm:text-sm" /><Button size="sm" variant="ghost" onClick={() => { clearTimeout(t.current); setS(s === "offline" ? "saved" : "offline"); }}><Morph>{s === "offline" ? "Go online" : "Go offline"}</Morph></Button></div>;
}

/* ── Tour ── */
const TOUR = [["tour-view", "Switch the view", "The same tasks as a list, a board or a timeline."], ["tour-filter", "Keep what you need", "Filters stay until you clear them."], ["tour-ask", "Ask about the work", "Answers link to the task they came from."]];
export function Tour() {
  const [i, setI] = useState<number | null>(null), [r, setR] = useState<DOMRect | null>(null);
  const start = useRef<HTMLButtonElement>(null), card = useRef<HTMLDivElement>(null);
  const end = () => { setI(null); setR(null); start.current?.focus(); };
  useEffect(() => {
    if (i === null) return;
    const el = document.getElementById(TOUR[i][0])!;
    el.scrollIntoView({ block: "center" });
    const place = () => setR(el.getBoundingClientRect());
    place(); card.current?.focus();
    const esc = (e: globalThis.KeyboardEvent) => e.key === "Escape" && end();
    addEventListener("scroll", place, true); addEventListener("resize", place); addEventListener("keydown", esc);
    return () => { removeEventListener("scroll", place, true); removeEventListener("resize", place); removeEventListener("keydown", esc); };
  }, [i]);
  const last = i === TOUR.length - 1;
  return (
    <div className="w-full"><div className="flex items-center gap-2 rounded-xl border p-3"><Button id="tour-view" variant="secondary"><List />List</Button><Button id="tour-filter" variant="outline">Filter</Button><Button id="tour-ask" variant="outline" className="ml-auto"><AiMark className="size-4" />Ask</Button></div>
      <div className="mt-5 text-center"><button ref={start} type="button" onClick={() => setI(0)} className="text-sm font-medium text-[var(--k-indigo)] hover:underline">Show me around</button></div>
      {i !== null && r && createPortal(<><div className="fixed inset-0 z-40" onClick={end} /><motion.div aria-hidden initial={false} animate={{ left: r.left - 6, top: r.top - 6, width: r.width + 12, height: r.height + 12 }} transition={{ duration: 0.3 }} className="pointer-events-none fixed z-40 rounded-xl shadow-[0_0_0_9999px_rgb(0_0_0/.45)] ring-2 ring-[var(--k-blue)]" />
        <motion.div ref={card} tabIndex={-1} role="dialog" aria-label={TOUR[i][1]} key={i} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} className="fixed z-50 w-[280px] rounded-xl bg-[var(--k-bg-raise)] p-4 text-sm text-[var(--k-ink)] shadow-[var(--k-shadow-pop)] outline-none" style={{ left: Math.max(12, Math.min(innerWidth - 292, r.left - 6)), top: r.bottom + 16 }}><p className="font-semibold">{TOUR[i][1]}</p><p className="mt-1 text-[var(--k-ink-2)]">{TOUR[i][2]}</p><div className="mt-4 flex items-center justify-between"><span className="text-[13px] tabular-nums text-[var(--k-ink-3)]">{i + 1} of {TOUR.length}</span><span className="flex gap-1.5">{!last && <Button size="sm" variant="ghost" onClick={end}>Skip</Button>}<Button size="sm" onClick={() => (last ? end() : setI(i + 1))}>{last ? "Done" : "Next"}</Button></span></div></motion.div></>, document.body)}
    </div>
  );
}

/* ── Navigation ── */
export function Stepper() {
  const steps = ["Your list", "People", "Scout"], body = ["Paste a list, one task per line.", "Invite the people named on it.", "Choose what Scout may change."], [i, setI] = useState(1);
  return <div className="w-full max-w-[520px]"><ol className="flex items-center gap-2 text-sm">{steps.map((s, n) => <li key={s} aria-current={n === i ? "step" : undefined} className={cn("flex items-center gap-2", n < steps.length - 1 && "flex-1")}><span className={cn("grid size-6 shrink-0 place-items-center rounded-full text-[13px] font-semibold", n < i ? "bg-[var(--k-done-solid)] text-white" : n === i ? "bg-[var(--k-ink)] text-[var(--k-on-ink)]" : "bg-[var(--k-bg-mute)] text-[var(--k-ink-2)]")}>{n < i ? <><Check className="size-3.5" strokeWidth={3} /><span className="sr-only">Done: </span></> : n + 1}</span><span className={cn("whitespace-nowrap", n === i ? "font-medium" : "hidden text-[var(--k-ink-2)] sm:inline")}>{s}</span>{n < steps.length - 1 && <span aria-hidden className="h-px min-w-4 flex-1 bg-[var(--k-line)]" />}</li>)}</ol><p className="py-8 text-[var(--k-ink-2)]">{body[i]}</p><div className="flex justify-between"><Button variant="outline" disabled={!i} onClick={() => setI(i - 1)}>Back</Button><Button onClick={() => (i === 2 ? (toast("Workspace ready"), setI(0)) : setI(i + 1))}>{i === 2 ? "Finish" : "Continue"}</Button></div></div>;
}
export function SectionNav() {
  const secs: [string, string][] = [["General", "The name people see, the logo and the time zone."], ["People", "Four people and one agent have access."], ["Notifications", "One email a day, at nine."], ["Billing", "Team plan, paid yearly."]], box = useRef<HTMLDivElement>(null), [on, setOn] = useState("General");
  const spy = () => { const b = box.current!, end = b.scrollTop + b.clientHeight >= b.scrollHeight - 2; let cur = secs[0][0]; for (const e of b.querySelectorAll<HTMLElement>("[data-sec]")) if (e.offsetTop - b.scrollTop < 70) cur = e.dataset.sec!; setOn(end ? secs[3][0] : cur); };
  return <div ref={box} onScroll={spy} tabIndex={0} role="region" aria-label="Settings" className="relative h-[280px] w-full overflow-y-auto"><nav aria-label="Sections" className="no-scrollbar sticky top-0 z-10 flex gap-5 overflow-x-auto border-b bg-[var(--k-bg)] px-5 text-sm">{secs.map(([s]) => <button key={s} type="button" aria-current={on === s ? "location" : undefined} onClick={() => box.current!.scrollTo({ top: box.current!.querySelector<HTMLElement>(`[data-sec="${s}"]`)!.offsetTop - 44, behavior: "smooth" })} className={cn("relative h-11 shrink-0 font-medium", on === s ? "" : "text-[var(--k-ink-2)]")}>{s}{on === s && <motion.span layoutId="secnav" className="absolute inset-x-0 bottom-0 h-0.5 bg-[var(--k-ink)]" />}</button>)}</nav>{secs.map(([s, d]) => <section key={s} data-sec={s} className="h-[190px] border-b border-[var(--k-line-soft)] px-5 py-6 last:border-0"><h3 className="font-semibold">{s}</h3><p className="mt-1 text-sm text-[var(--k-ink-2)]">{d}</p></section>)}</div>;
}
export function BottomBar() {
  const [on, setOn] = useState("Home"), xs: [string, LucideIcon | null, number][] = [["Home", House, 0], ["Inbox", Bell, 3], ["Ask", null, 0], ["Search", Search, 0], ["You", User, 0]];
  return <div className="w-full max-w-[375px] overflow-hidden rounded-[20px] border"><div className="grid h-32 place-items-center text-sm text-[var(--k-ink-3)]">{on}</div><nav aria-label="Main" className="grid grid-cols-5 border-t bg-[var(--k-bg-raise)] pb-[env(safe-area-inset-bottom)]">{xs.map(([n, I, c]) => <button key={n} type="button" aria-current={on === n ? "page" : undefined} onClick={() => setOn(n)} className={cn("relative flex h-14 flex-col items-center justify-center gap-1 text-[11px] font-medium", on === n ? "text-[var(--k-ink)]" : "text-[var(--k-ink-3)]")}>{I ? <I className="size-5" strokeWidth={on === n ? 2.25 : 1.75} /> : <AiMark />}{n}{c > 0 && <span className="absolute left-1/2 top-1.5 ml-1"><Count n={c} label="unread" /></span>}</button>)}</nav></div>;
}
export const BottomSheet = () => <Sheet><SheetTrigger render={<Button variant="outline" />}>Change status</SheetTrigger><SheetContent side="bottom" className="mx-auto max-h-[85vh] max-w-[480px] gap-0 rounded-t-[20px] px-4 pb-8 pt-3"><span aria-hidden className="mx-auto mb-3 h-1 w-9 rounded-full bg-[var(--k-line-strong)]" /><SheetTitle className="mb-2 px-2 font-semibold">Move to</SheetTitle>{STATUS_ORDER.map((s) => <button key={s} type="button" onClick={() => toast(`Moved to ${STATUS[s].label}`)} className="flex h-12 items-center gap-3 rounded-lg px-2 text-base hover:bg-[var(--k-bg-mute)]"><StatusIcon status={s} className="size-5" />{STATUS[s].label}</button>)}</SheetContent></Sheet>;
export function ThemeDemo() {
  const [t, setT] = useState<"light" | "dark">("light");
  return <div className={cn(t, "flex w-full max-w-[420px] items-center justify-between rounded-xl border bg-[var(--k-bg)] p-4 text-sm text-[var(--k-ink)]")}><span className="flex items-center gap-2"><StatusIcon status="progress" />Fix checkout on Safari</span><button type="button" role="switch" aria-checked={t === "dark"} aria-label="Dark theme" onClick={() => setT(t === "dark" ? "light" : "dark")} className="relative flex h-8 w-[60px] items-center rounded-full bg-[var(--k-bg-mute)] p-1"><motion.span layout transition={{ type: "spring", bounce: 0.15, duration: 0.35 }} className={cn("grid size-6 place-items-center rounded-full bg-[var(--k-thumb)] shadow-[var(--k-shadow-raise)]", t === "dark" && "ml-auto")}>{t === "dark" ? <Moon className="size-3.5" /> : <Sun className="size-3.5" />}</motion.span></button></div>;
}

/* ── AI ── */
export const SourceChip = ({ n, task }: { n: number; task: Task }) => <Popover><PopoverTrigger render={<button type="button" aria-label={`Source ${n}: ${task.name}`} className="mx-0.5 inline-grid h-[18px] min-w-[18px] -translate-y-px place-items-center rounded bg-[var(--k-bg-mute)] px-1 text-[11px] font-semibold text-[var(--k-ink-2)] hover:bg-[var(--k-bg-press)] hover:text-[var(--k-ink)]" />}>{n}</PopoverTrigger><PopoverContent className="w-72 gap-2 rounded-xl p-3 text-sm"><StatusPill status={task.status} size="sm" /><p className="font-semibold">{task.name}</p><p className="text-[13px] text-[var(--k-ink-2)]">{task.who.name}, due {task.due.toLowerCase()}. Checked just now.</p></PopoverContent></Popover>;
export function MessageActions() {
  const [v, setV] = useState<"up" | "down" | null>(null), [sent, setSent] = useState(false);
  return <div className="w-full max-w-[520px] text-[15px] leading-relaxed"><p>Legal sign-off is the only blocker.<SourceChip n={1} task={TASKS[4]} /> Pricing copy waits on it.<SourceChip n={2} task={TASKS[2]} /></p><div className="-ml-1.5 mt-2 flex"><IconButton label="Copy" onClick={() => { navigator.clipboard?.writeText("Legal sign-off is the only blocker. Pricing copy waits on it."); toast("Answer copied"); }}><Copy /></IconButton><IconButton label="Good answer" aria-pressed={v === "up"} onClick={() => setV(v === "up" ? null : "up")}><ThumbsUp /></IconButton><IconButton label="Bad answer" aria-pressed={v === "down"} onClick={() => { setV(v === "down" ? null : "down"); setSent(false); }}><ThumbsDown /></IconButton><IconButton label="Try again" onClick={() => toast("Asking again")}><RefreshCw /></IconButton></div>{v === "down" && (sent ? <p role="status" className="mt-2 text-[13px] text-[var(--k-ink-2)]">Noted, thank you.</p> : <div role="group" aria-label="What was wrong?" className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--k-ink-2)]">What was wrong?{["Wrong facts", "Missed something", "Too long"].map((r) => <Button key={r} size="sm" variant="outline" onClick={() => setSent(true)}>{r}</Button>)}</div>)}</div>;
}
export function StepPlan() {
  const steps = ["Find tasks due this week", "Draft the status update", "Post it in launch-chat"], [i, setI] = useState(-1), t = useRef(0);
  useEffect(() => { if (i >= 0 && i < 2) t.current = window.setTimeout(() => setI(i + 1), 1300); return () => clearTimeout(t.current); }, [i]);
  return <div className="w-full max-w-[460px] rounded-xl border text-sm"><p className="flex items-center gap-2 border-b px-4 py-3 font-semibold"><AiMark className="size-4" />Plan, 3 steps</p><ol className="space-y-3 p-4">{steps.map((s, n) => { const st = n < i ? "done" : n === i ? (n === 2 ? "ask" : "run") : "wait"; return <li key={s} className="flex items-center gap-2.5">{st === "done" ? <StatusIcon status="done" /> : st === "run" ? <LoaderCircle className="size-4 animate-spin text-[var(--k-progress-fill)] motion-reduce:animate-none" /> : st === "ask" ? <StatusIcon status="review" /> : <StatusIcon status="open" />}<span className={cn("flex-1", st === "wait" && "text-[var(--k-ink-2)]")}>{s}</span><span className="text-[13px] text-[var(--k-ink-3)]">{{ done: "Done", run: "Working", ask: "Needs your OK", wait: "" }[st]}</span></li>; })}</ol><div className="flex justify-end gap-2 border-t p-3">{i === -1 ? <Button onClick={() => setI(0)}>Start</Button> : i === 2 ? <><Button variant="ghost" onClick={() => setI(-1)}>Cancel</Button><Button onClick={() => { setI(3); toast("Posted in launch-chat"); }}>Post it</Button></> : i === 3 ? <Button variant="ghost" onClick={() => setI(-1)}>Run again</Button> : <Button variant="outline" onClick={() => { clearTimeout(t.current); setI(-1); }}><Square className="size-3! fill-current" />Stop</Button>}</div></div>;
}
export function SlashMenu() {
  const cmds: [LucideIcon, string, string][] = [[Plus, "task", "Create a task"], [FileText, "doc", "Start a doc"], [MessageSquare, "update", "Write a status update"], [Bot, "scout", "Hand it to Scout"]], [v, setV] = useState("/"), [i, setI] = useState(0);
  const open = /^\/\w*$/.test(v), hits = cmds.filter(([, c]) => c.startsWith(v.slice(1).toLowerCase())), pick = (c: string) => { setV(`/${c} `); setI(0); };
  return <div className="relative w-full max-w-[420px] pt-[196px]">{open && hits.length > 0 && <ul id="slash" role="listbox" aria-label="Commands" className="absolute bottom-[52px] w-full rounded-xl bg-[var(--k-bg-raise)] p-1 shadow-[var(--k-shadow-pop)]">{hits.map(([I, c, d], n) => <li key={c} id={`slash-${n}`} role="option" aria-selected={n === i} onMouseEnter={() => setI(n)} onMouseDown={(e) => { e.preventDefault(); pick(c); }} className={cn("flex h-10 items-center gap-2.5 rounded-lg px-2.5 text-sm", n === i && "bg-[var(--k-bg-mute)]")}><I className="size-4 text-[var(--k-ink-2)]" /><b className="font-medium">/{c}</b><span className="text-[var(--k-ink-2)]">{d}</span></li>)}</ul>}<input role="combobox" aria-label="Ask Kataaksh" aria-expanded={open && hits.length > 0} aria-controls="slash" aria-activedescendant={open && hits.length ? `slash-${i}` : undefined} value={v} onChange={(e) => { setV(e.target.value); setI(0); }} onKeyDown={(e) => { if (!open || !hits.length) return; const d = e.key === "ArrowDown" ? 1 : e.key === "ArrowUp" ? -1 : 0; if (d) { e.preventDefault(); setI((i + d + hits.length) % hits.length); } if (e.key === "Enter" || e.key === "Tab") { e.preventDefault(); pick(hits[i][1]); } if (e.key === "Escape") setV(""); }} placeholder="Ask, or type / for commands" className="h-11 w-full rounded-xl border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3.5 text-base outline-none focus:border-[var(--k-blue)]" /></div>;
}
export type { Priority };
export { AiBadge, Tile };

import { useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Bell, Check, ChevronDown, FileText, Hash, House, LayoutGrid, List, ListFilter, MessagesSquare, Pin, Plus, Search, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FloatIn, Fold, Morph, Turn } from "./motion";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { AppIcon, type AppName } from "./icons";
import { Avatar, Count, AiMark, IconButton, Kbd, LetterMark, PriorityFlag, STATUS, STATUS_ORDER, StatusIcon, StatusPill, Tag, WorkIcon, type Hue, type Person, type Priority, type Status } from "./kit";

/* ── Shared demo data. Mirrors FACTS.md in the skill. ── */
export const PEOPLE = {
  meera: { name: "Meera Nair", role: "Product lead", hue: "indigo", online: true },
  kabir: { name: "Kabir Shah", role: "Engineer", hue: "teal", online: true },
  ananya: { name: "Ananya Rao", role: "Designer", hue: "orange" },
  joseph: { name: "Joseph Dsouza", role: "Marketing", hue: "blue", online: true },
  scout: { name: "Scout", role: "Agent", hue: "plum", agent: true },
} satisfies Record<string, Person>;

export type Task = { id: string; name: string; status: Status; who: Person; due: string; late?: boolean; priority: Priority; tag: string; hue: Hue; subtasks?: number };
export const TASKS: Task[] = [
  { id: "t1", name: "Fix checkout on Safari", status: "progress", who: PEOPLE.kabir, due: "Today", priority: "urgent", tag: "Engineering", hue: "indigo", subtasks: 2 },
  { id: "t2", name: "Write the launch email", status: "progress", who: PEOPLE.joseph, due: "Thu", priority: "high", tag: "Marketing", hue: "blue" },
  { id: "t3", name: "Pricing page copy", status: "review", who: PEOPLE.meera, due: "Fri", priority: "normal", tag: "Content", hue: "orange" },
  { id: "t4", name: "Icon set for the app grid", status: "review", who: PEOPLE.ananya, due: "Fri", priority: "normal", tag: "Design", hue: "teal", subtasks: 4 },
  { id: "t5", name: "Legal sign-off on terms", status: "blocked", who: PEOPLE.meera, due: "Yesterday", late: true, priority: "high", tag: "Legal", hue: "red" },
  { id: "t6", name: "Record the product demo", status: "open", who: PEOPLE.ananya, due: "Mon", priority: "normal", tag: "Marketing", hue: "blue" },
  { id: "t7", name: "Set up analytics events", status: "open", who: PEOPLE.kabir, due: "Tue", priority: "low", tag: "Engineering", hue: "indigo" },
  { id: "t8", name: "Book the launch venue", status: "done", who: PEOPLE.joseph, due: "Mon", priority: "normal", tag: "Events", hue: "amber" },
];

/* ── Task row and list ── */
const COLS = "grid grid-cols-[minmax(0,1fr)_32px_28px] items-center gap-3 @2xl:grid-cols-[minmax(0,1fr)_64px_76px_84px_100px]";

export function TaskRow({ task, onStatus }: { task: Task; onStatus?: (s: Status) => void }) {
  return (
    <motion.div layout="position" role="row" className={cn(COLS, "h-9 border-b border-[var(--k-line-soft)] px-2 text-sm transition-colors hover:bg-[var(--k-bg-soft)]")}>
      <div role="cell" className="flex min-w-0 items-center gap-2">
        <DropdownMenu>
          <DropdownMenuTrigger render={<button type="button" aria-label={`Status: ${STATUS[task.status].label}. Change`} className="grid size-6 shrink-0 place-items-center rounded-md hover:bg-[var(--k-bg-mute)]" />}>
            <motion.span key={task.status} initial={{ scale: 0.5 }} animate={{ scale: 1 }} transition={{ type: "spring", bounce: 0.5, duration: 0.4 }} className="flex"><StatusIcon status={task.status} /></motion.span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-40 rounded-xl p-1">
            {STATUS_ORDER.map((s) => <DropdownMenuItem key={s} className="h-8 gap-2 rounded-lg" onClick={() => onStatus?.(s)}><StatusIcon status={s} />{STATUS[s].label}</DropdownMenuItem>)}
          </DropdownMenuContent>
        </DropdownMenu>
        <span className="truncate">{task.name}</span>
        {task.subtasks && <span className="flex shrink-0 items-center gap-1 text-[13px] text-[var(--k-ink-3)]"><WorkIcon name="subtask" className="size-3" /><span className="sr-only">Subtasks: </span>{task.subtasks}</span>}
      </div>
      <div role="cell" className="flex"><Avatar person={task.who} size={22} /></div>
      <div role="cell" className={cn("hidden whitespace-nowrap @2xl:block", task.late ? "text-[var(--k-red-tx)]" : "text-[var(--k-ink-2)]")}>{task.due}</div>
      <div role="cell"><span className="hidden @2xl:inline"><PriorityFlag level={task.priority} /></span><span className="@2xl:hidden"><PriorityFlag level={task.priority} bare /></span></div>
      <div role="cell" className="hidden @2xl:block"><Tag hue={task.hue}>{task.tag}</Tag></div>
    </motion.div>
  );
}

export function TaskList({ tasks: initial = TASKS, statuses = STATUS_ORDER, addable = true }: { tasks?: Task[]; statuses?: Status[]; addable?: boolean }) {
  const [tasks, setTasks] = useState(initial);
  const [closed, setClosed] = useState<Status[]>([]);
  const [adding, setAdding] = useState<Status | null>(null);
  const nextId = useRef(0);
  const add = (name: string, status: Status) => name.trim() && setTasks((ts) => [...ts, { id: `new${nextId.current++}`, name: name.trim(), status, who: PEOPLE.meera, due: "No date", priority: "normal", tag: "Content", hue: "orange" }]);
  return (
    <div className="@container"><div role="table" aria-label="Spring launch tasks">
      <div role="row" className={cn(COLS, "h-8 border-b px-2 text-[13px] text-[var(--k-ink-3)]")}>
        <span role="columnheader" className="pl-8">Name</span>
        <span role="columnheader"><span className="sr-only @2xl:not-sr-only">Assignee</span></span>
        <span role="columnheader" className="hidden @2xl:block">Due</span>
        <span role="columnheader"><span className="sr-only @2xl:not-sr-only">Priority</span></span>
        <span role="columnheader" className="hidden @2xl:block">Team</span>
      </div>
      {statuses.map((s) => {
        const rows = tasks.filter((t) => t.status === s), shut = closed.includes(s);
        return (
          <div key={s} role="rowgroup" className="pt-4">
            <div role="row"><div role="cell"><button type="button" aria-expanded={!shut} onClick={() => setClosed(shut ? closed.filter((x) => x !== s) : [...closed, s])} className="mb-1 flex items-center gap-2 rounded-md px-1 py-0.5">
              <Turn on={shut} by={-90} className="text-[var(--k-ink-2)]"><ChevronDown className="size-4" /></Turn><StatusPill status={s} /><span className="text-[13px] tabular-nums text-[var(--k-ink-3)]"><Morph>{rows.length}</Morph></span>
            </button></div></div>
            <Fold open={!shut}>
              {rows.map((t) => <TaskRow key={t.id} task={t} onStatus={(n) => setTasks((ts) => ts.map((x) => (x.id === t.id ? { ...x, status: n } : x)))} />)}
              {addable && <div role="row"><div role="cell">{adding === s ? (
                <input autoFocus aria-label={`New task in ${STATUS[s].label}`} placeholder="Task name, then Enter" className="h-9 w-full bg-transparent pl-10 text-sm outline-none placeholder:text-[var(--k-ink-3)]"
                  onKeyDown={(e) => { if (e.key === "Enter") { add(e.currentTarget.value, s); e.currentTarget.value = ""; } if (e.key === "Escape") setAdding(null); }}
                  onBlur={(e) => { add(e.currentTarget.value, s); setAdding(null); }} />
              ) : <button type="button" onClick={() => setAdding(s)} className="flex h-9 w-full items-center gap-2 px-3 text-sm text-[var(--k-ink-3)] hover:text-[var(--k-ink)]"><Plus className="size-4" />Add task</button>}</div></div>}
            </Fold>
          </div>
        );
      })}
    </div></div>
  );
}

/* ── Board ── */
export const TaskCard = ({ task, lifted }: { task: Task; lifted?: boolean }) => (
  <div className={cn("rounded-lg border bg-[var(--k-bg-raise)] p-3 text-sm transition-[transform,box-shadow,border-color] hover:border-[var(--k-line-strong)]", lifted && "rotate-2 shadow-[var(--k-shadow-pop)]")}>
    <p className="line-clamp-3 font-medium leading-5">{task.name}</p>
    <div className="mt-3 flex items-center gap-2"><PriorityFlag level={task.priority} bare /><span className={cn("text-[13px]", task.late ? "text-[var(--k-red-tx)]" : "text-[var(--k-ink-2)]")}>{task.due}</span><Tag hue={task.hue}>{task.tag}</Tag><span className="ml-auto flex"><Avatar person={task.who} size={22} /></span></div>
  </div>
);

export function Board({ columns = ["open", "progress", "review", "done"] as Status[] }) {
  const [tasks, setTasks] = useState(TASKS);
  const [held, setHeld] = useState<string | null>(null);
  const [over, setOver] = useState<Status | null>(null);
  const [said, setSaid] = useState("");
  const move = (id: string, to: Status) => {
    setTasks((ts) => { const t = ts.find((x) => x.id === id)!; return t.status === to ? ts : [...ts.filter((x) => x.id !== id), { ...t, status: to }]; });
    setSaid(`${tasks.find((t) => t.id === id)?.name}, moved to ${STATUS[to].label}`);
  };
  const key = (e: React.KeyboardEvent<HTMLElement>, t: Task) => {
    if (e.key === " ") { e.preventDefault(); setHeld(held === t.id ? null : t.id); setSaid(held === t.id ? `${t.name}, dropped` : `${t.name}, lifted. Use left and right arrows to move.`); }
    if (e.key === "Escape") setHeld(null);
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0, to = columns[columns.indexOf(t.status) + d];
    if (d && held === t.id) { e.preventDefault(); if (to) { const id = t.id; move(id, to); requestAnimationFrame(() => document.getElementById(`card-${id}`)?.focus()); } }
  };
  return (
    <div className="flex snap-x gap-3 overflow-x-auto p-1 pb-3" role="group" aria-label="Board. Scroll sideways for more columns">
      <p className="sr-only" aria-live="assertive">{said}</p>
      {columns.map((c) => {
        const rows = tasks.filter((t) => t.status === c);
        return (
          <section key={c} aria-label={STATUS[c].label} onDragOver={(e) => { e.preventDefault(); setOver(c); }} onDrop={() => { if (held) move(held, c); setHeld(null); setOver(null); }}
            className={cn("flex w-[280px] shrink-0 snap-start flex-col gap-2 rounded-xl bg-[var(--k-bg-soft)] p-2 outline-2 -outline-offset-2 outline-transparent", over === c && held && "outline-dashed outline-[var(--k-ink-disabled)]")}>
            <header className="flex items-center gap-2 px-1 pb-1 pt-0.5"><StatusPill status={c} /><span className="text-[13px] tabular-nums text-[var(--k-ink-3)]">{rows.length}</span></header>
            {rows.map((t) => (
              <motion.div layout layoutId={`card-${t.id}`} key={t.id} className="group/task relative">
                <div id={`card-${t.id}`} tabIndex={0} role="button" aria-roledescription="Draggable task" draggable onDragStart={(e) => { e.dataTransfer.effectAllowed = "move"; e.dataTransfer.setData("text/plain", t.id); setHeld(t.id); }} onDragEnd={() => { setHeld(null); setOver(null); }} onKeyDown={(e) => key(e, t)} className="!cursor-grab rounded-lg active:!cursor-grabbing">
                  <TaskCard task={t} lifted={held === t.id} /><span className="sr-only">Press space to lift.</span>
                </div>
                {t.status !== "done" && <span className="absolute right-1.5 top-1.5 rounded-lg border bg-[var(--k-bg-raise)] opacity-0 shadow-[var(--k-shadow-raise)] transition-opacity duration-150 focus-within:opacity-100 group-hover/task:opacity-100"><IconButton label={`Mark ${t.name} as done`} size={24} onClick={() => move(t.id, "done")}><Check /></IconButton></span>}
              </motion.div>
            ))}
            {!rows.length && <p className="px-2 py-6 text-center text-[13px] text-[var(--k-ink-3)]">Drop a task here</p>}
          </section>
        );
      })}
    </div>
  );
}

/* ── Timeline ── */
const BARS: [string, number, number][] = [["t4", 0, 5], ["t1", 2, 2], ["t2", 2, 3], ["t3", 3, 3], ["t6", 7, 3]];
export function Timeline() {
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
  return (
    <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Timeline, two weeks"><div className="relative min-w-[660px]">
      <div className="grid grid-cols-12 border-b text-center text-[13px] text-[var(--k-ink-3)]">{days.map((d, i) => <span key={i} className={cn("py-2", i === 2 && "font-semibold text-[var(--k-ink)]")}>{d}</span>)}</div>
      <div className="absolute inset-x-0 bottom-0 top-[37px] grid grid-cols-12">{days.map((_, i) => <span key={i} className={cn("border-r border-[var(--k-line-soft)]", (i === 5 || i === 6) && "bg-[var(--k-bg-soft)]")} />)}</div>
      <span aria-hidden className="absolute bottom-0 top-[37px] w-px bg-[var(--k-urgent)]" style={{ left: `${(2.5 / 12) * 100}%` }} />
      <ul className="relative py-1.5">{BARS.map(([id, from, len]) => {
        const t = TASKS.find((x) => x.id === id)!, s = STATUS[t.status];
        return <li key={id} className="flex h-9 items-center"><div className="flex h-6 items-center gap-1.5 rounded-md px-2 text-[13px] font-medium" style={{ marginLeft: `${(from / 12) * 100}%`, width: `${(len / 12) * 100}%`, background: s.tint, color: s.text }}><StatusIcon status={t.status} className="size-3.5" /><span className="truncate">{t.name}</span></div></li>;
      })}</ul>
    </div></div>
  );
}

/* ── View tabs ── */
const VIEWS: { name: string; app: AppName }[] = [
  { name: "List", app: "list" }, { name: "Board", app: "board" }, { name: "Timeline", app: "timeline" },
];
export const Tile = ({ icon: I, color, size = 20 }: { icon: LucideIcon; color: string; size?: number }) => <span className="grid shrink-0 place-items-center text-white" style={{ width: size, height: size, background: color, borderRadius: size / 4 }}><I style={{ width: size * 0.62, height: size * 0.62 }} strokeWidth={2.25} /></span>;

export function ViewTabs({ value, onChange, id }: { value: string; onChange: (v: string) => void; id: string }) {
  return (
    <div role="tablist" aria-label="Views" className="flex gap-1 border-b"
      onKeyDown={(e) => { const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0; if (d) { const n = VIEWS[(VIEWS.findIndex((v) => v.name === value) + d + VIEWS.length) % VIEWS.length].name; onChange(n); document.getElementById(`${id}-${n}`)?.focus(); } }}>
      {VIEWS.map((v) => (
        <button key={v.name} id={`${id}-${v.name}`} type="button" role="tab" aria-selected={value === v.name} tabIndex={value === v.name ? 0 : -1} onClick={() => onChange(v.name)} className={cn("relative flex h-9 items-center gap-2 px-2.5 text-sm font-medium", value === v.name ? "text-[var(--k-ink)]" : "text-[var(--k-ink-2)] hover:text-[var(--k-ink)]")}>
          <AppIcon name={v.app} />{v.name}
          {value === v.name && <motion.span layoutId={id} className="absolute inset-x-0 -bottom-px h-0.5 bg-[var(--k-ink)]" transition={{ type: "spring", bounce: 0.12, duration: 0.4 }} />}
        </button>
      ))}
    </div>
  );
}

/* ── Rail and sidebar ── */
const RAIL: { name: string; icon?: LucideIcon; glow: string }[] = [{ name: "Home", icon: House, glow: "#6647f0" }, { name: "Chat", icon: MessagesSquare, glow: "#30a46c" }, { name: "Ask Kataaksh", glow: "#ffffff" }, { name: "Apps", icon: LayoutGrid, glow: "#0091ff" }];
export function AppRail({ className, labels }: { className?: string; labels?: boolean }) {
  const [on, setOn] = useState("Home");
  return (
    <nav aria-label="Products" className={cn("flex shrink-0 flex-col items-center rounded-xl bg-black py-3", labels ? "w-[72px] gap-4" : "w-12 gap-3", className)}>
      {RAIL.map(({ name, icon: I, glow }) => (
        <button key={name} type="button" title={name} aria-label={name} aria-current={on === name ? "page" : undefined} onClick={() => setOn(name)} className={cn("group/rail relative flex flex-col items-center gap-1 transition-colors duration-200", on === name ? "text-white" : "text-[var(--k-night-ink-2)] hover:text-white")}>
          <span className="relative grid size-8 place-items-center">{on !== name && <span className="absolute -inset-1.5 rounded-full bg-[radial-gradient(circle_closest-side,rgb(255_255_255/.2)_35%,transparent)] opacity-0 transition-opacity duration-200 group-hover/rail:opacity-100" />}
          {on === name && <motion.span layoutId="rail-glow" className="absolute inset-1.5 rounded-full opacity-70 blur-[9px]" style={{ background: glow }} />}
          {I ? <I className="relative size-[18px]" /> : <AiMark className={cn("relative size-[18px]", "")} />}</span>
          {labels && <span className={cn("max-w-full truncate px-1 text-[11px] leading-4", on === name && "font-semibold")}>{name === "Ask Kataaksh" ? "Ask" : name}</span>}
        </button>
      ))}
    </nav>
  );
}

const SideRow = ({ icon, children, on, unread = 0, onClick }: { icon: ReactNode; children: string; on?: boolean; unread?: number; onClick?: () => void }) => (
  <button type="button" onClick={onClick} aria-current={on ? "page" : undefined} className={cn("flex h-[30px] w-full items-center gap-2 rounded-lg px-2 text-left text-sm transition-colors [&>svg]:size-4 [&>svg]:shrink-0", on ? "bg-[var(--k-bg-select)]" : "hover:bg-[var(--k-bg-mute)]", unread ? "font-semibold text-[var(--k-ink)]" : on ? "text-[var(--k-ink)]" : "text-[var(--k-ink-2)]")}>
    {icon}<span className="min-w-0 flex-1 truncate">{children}</span><Count n={unread} label="unread" />
  </button>
);
export function WorkSidebar({ className }: { className?: string }) {
  const [pins, setPins] = useState<string[]>([]);
  const [on, setOn] = useState("Spring launch");
  const row = (name: string, icon: ReactNode, unread?: number) => { const pin = pins.includes(name); return (
    <div className="group/row relative"><SideRow icon={icon} on={on === name} unread={unread} onClick={() => setOn(name)}>{name}</SideRow>
      <button type="button" aria-label={`${pin ? "Unpin" : "Pin"} ${name}`} aria-pressed={pin} onClick={() => setPins(pin ? pins.filter((x) => x !== name) : [...pins, name])} className={cn("absolute right-1 top-[3px] grid size-6 place-items-center rounded-md transition-opacity hover:bg-[var(--k-bg-select)] focus-visible:opacity-100 group-hover/row:opacity-100", unread && "bg-[var(--k-bg-mute)]", pin && !unread ? "text-[var(--k-ink)]" : "text-[var(--k-ink-3)] opacity-0")}><Pin className={cn("size-3.5", pin && "fill-current")} /></button></div>); };
  return (
    <nav aria-label="Workspace" className={cn("w-[220px] shrink-0 space-y-4 bg-[var(--k-bg-soft)] p-2.5", className)}>
      <div>{row("Inbox", <Bell />, 3)}{row("My work", <List />)}</div>
      <div><p className="mb-1 px-2 text-[13px] text-[var(--k-ink-3)]">Spaces</p>
        {row("Website", <AppIcon name="templates" size={18} />)}
        <div className="ml-4 border-l pl-1.5">{row("Spring launch", <List />)}{row("Brand assets", <FileText />)}{row("launch-chat", <Hash />, 1)}</div>
        {row("Events", <AppIcon name="calendar" size={18} />)}
      </div>
    </nav>
  );
}

/* ── The whole product frame ── */
export function ProductFrame({ id, className }: { id: string; className?: string }) {
  const [view, setView] = useState("List");
  return (
    <div className={cn("@container overflow-hidden rounded-[20px] border bg-[var(--k-bg-app)] text-left shadow-[var(--k-shadow-frame)]", className)}>
      <div className="flex h-11 items-center gap-3 px-3">
        <span className="flex items-center gap-1.5 text-sm font-semibold"><LetterMark text="L" />Lantern Studio</span>
        <span className="mx-auto hidden h-7 w-64 items-center gap-2 rounded-full border bg-[var(--k-bg-raise)] px-3 text-[13px] text-[var(--k-ink-3)] @2xl:flex"><Search className="size-3.5" />Search<span className="ml-auto"><Kbd keys={["⌘", "K"]} /></span></span>
        <span className="ml-auto flex @2xl:ml-0"><Avatar person={PEOPLE.meera} size={24} presence /></span>
      </div>
      <div className="flex px-2 pb-2">
        <AppRail className="mr-2 hidden @xl:flex" />
        <div className="flex min-w-0 flex-1 overflow-hidden rounded-xl border bg-[var(--k-bg)]">
          <WorkSidebar className="hidden border-r @4xl:block" />
          <div className="min-w-0 flex-1 px-3 pb-3 @xl:px-4">
            <div className="flex h-11 items-center gap-2 text-[15px] font-semibold"><AppIcon name="templates" />Spring launch<span className="ml-auto"><IconButton label="Filter"><ListFilter /></IconButton></span></div>
            <ViewTabs id={`${id}-views`} value={view} onChange={setView} />
            <div className="h-[430px] overflow-y-auto pt-2">
              <FloatIn id={view}>{view === "List" ? <TaskList /> : view === "Board" ? <Board /> : <Timeline />}</FloatIn>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

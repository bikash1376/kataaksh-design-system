import { useEffect, useRef, useState, type ComponentProps, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Bell, Calendar, Check, ChevronDown, ChevronRight, CircleAlert, Clock, Folder, Goal, Inbox, LayoutTemplate, Link2, Lock, Menu, Minus, Timer, Users, Workflow, X, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { FloatIn, Fold, Turn } from "./motion";
import { AppCluster, AppIcon, SoftIcon, type AppName } from "./icons";
import { Button, Wordmark, NewBadge, StatusPill } from "./kit";
import { TASKS, TaskList } from "./work";

/** Preview-safe link: real anchor semantics, goes nowhere. */
export const A = ({ onClick, ...p }: ComponentProps<"a">) => <a href="#main" {...p} onClick={(e) => { e.preventDefault(); onClick?.(e); }} />;
const hue = { warm: "var(--k-wash-warm)", cool: "var(--k-wash-cool)", pink: "var(--k-wash-pink)", indigo: "var(--k-wash-indigo)" };
export type Wash = keyof typeof hue;

/* ── Navigation ── */
type Product = { app: AppName; name: string; text: string; isNew?: boolean };
const PRODUCTS: Product[] = [
  { app: "tasks", name: "Tasks", text: "Lists, boards and timelines" },
  { app: "docs", name: "Docs", text: "Plans that live next to the work" },
  { app: "chat", name: "Chat", text: "Talk where the task is" },
  { app: "dashboards", name: "Dashboards", text: "See what is late, and why" },
];
const TEAMS: Product[] = [
  { app: "timeline", name: "Product", text: "From idea to release" },
  { app: "whiteboard", name: "Design", text: "Reviews without the thread" },
  { app: "goals", name: "Marketing", text: "Every launch on one page" },
  { app: "inbox", name: "Operations", text: "Requests in, answers out" },
];
/** Names only, in columns. For a long list of products. */
const COLUMNS: [string, [AppName | null, string, boolean?][]][] = [
  ["Plan", [["tasks", "Tasks"], ["board", "Board"], ["timeline", "Timeline"], ["goals", "Goals"], ["calendar", "Calendar"]]],
  ["Write", [["docs", "Docs"], ["notes", "Notes"], ["whiteboard", "Whiteboard", true], ["wiki", "Wiki"], ["forms", "Forms"]]],
  ["Talk", [["chat", "Chat"], ["inbox", "Inbox"], ["video", "Recordings"]]],
  ["Run", [["automations", "Automations"], ["dashboards", "Dashboards"], ["time", "Time tracking"], [null, "All features"]]],
];
export const MegaColumns = () => <div className="@container w-full"><div className="grid grid-cols-2 gap-x-6 gap-y-8 p-6 @2xl:grid-cols-4">{COLUMNS.map(([h, xs]) => <div key={h}><p className="k-mono mb-2 text-[var(--k-ink-3)]">{h}</p><ul>{xs.map(([app, n, fresh]) => <li key={n}><A className="-mx-2 flex h-9 items-center gap-2.5 whitespace-nowrap rounded-lg px-2 text-sm font-medium hover:bg-[var(--k-bg-soft)]">{app ? <AppIcon name={app} /> : <AppCluster />}{n}{fresh && <NewBadge />}</A></li>)}</ul></div>)}</div></div>;
/** Two or three featured links with a larger soft tile. */
export const MegaFeatured = () => <div className="p-4"><p className="k-mono mb-1 px-2 text-[var(--k-ink-3)]">Featured</p><ul>{([["people", "For small teams", "One space, set up in an afternoon", true], ["automations", "Move your work over", "Bring lists from another tool"]] as [AppName, string, string, boolean?][]).map(([app, n, d, fresh]) => <li key={n}><A className="flex items-center gap-3 rounded-xl p-2 hover:bg-[var(--k-bg-soft)]"><SoftIcon name={app} /><span><span className="flex items-center gap-1.5 text-sm font-semibold">{n}{fresh && <NewBadge />}</span><span className="text-[13px] text-[var(--k-ink-2)]">{d}</span></span></A></li>)}</ul></div>;
export const MegaPanel = ({ items }: { items: Product[] }) => (
  <ul className="grid max-w-[520px] gap-1 p-3 sm:grid-cols-2">
    {items.map((p) => <li key={p.name}><A className="flex gap-3 rounded-lg p-2.5 hover:bg-[var(--k-bg-soft)]"><AppIcon name={p.app} /><span><span className="block text-sm font-semibold leading-5">{p.name}{p.isNew && <NewBadge className="ml-1.5" />}</span><span className="block text-[13px] leading-[18px] text-[var(--k-ink-2)]">{p.text}</span></span></A></li>)}
  </ul>
);
export function Navbar({ sticky }: { sticky?: boolean }) {
  const [open, setOpen] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const ref = useRef<HTMLElement>(null);
  const menus: Record<string, Product[]> = { Product: PRODUCTS, Teams: TEAMS };
  useEffect(() => {
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(null);
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, []);
  return (
    <header ref={ref} className={cn("@container z-30 bg-[color-mix(in_srgb,var(--k-bg)_90%,transparent)] backdrop-blur", sticky ? "sticky top-0" : "relative")} onKeyDown={(e) => { if (e.key === "Escape" && open) { document.getElementById(`nav-${open}`)?.focus(); setOpen(null); } }}>
      <div className="mx-auto flex h-[60px] max-w-[1120px] items-center gap-1 px-5">
        <A aria-label="Kataaksh, home" className="mr-4"><Wordmark /></A>
        <nav aria-label="Main" className="hidden items-center font-display text-[15px] @4xl:flex">
          {Object.keys(menus).map((m) => (
            <button key={m} id={`nav-${m}`} type="button" aria-expanded={open === m} onClick={() => setOpen(open === m ? null : m)} className="flex h-8 items-center gap-1 rounded-lg px-2.5 hover:bg-[var(--k-bg-mute)] aria-expanded:bg-[var(--k-bg-mute)]">{m}<Turn on={open === m}><ChevronDown className="size-3.5" /></Turn></button>
          ))}
          {["Templates", "Pricing"].map((l) => <A key={l} className="flex h-8 items-center rounded-lg px-2.5 hover:bg-[var(--k-bg-mute)]">{l}</A>)}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button variant="secondary" className="hidden @4xl:inline-flex">Log in</Button>
          <Button>Start a workspace</Button>
          <button type="button" aria-label="Menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)} className="grid size-9 place-items-center rounded-lg hover:bg-[var(--k-bg-mute)] @4xl:hidden">{drawer ? <X className="size-5" /> : <Menu className="size-5" />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && <motion.div key="panel" initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.16 }} className="absolute left-1/2 top-[58px] w-full max-w-[1120px] -translate-x-1/2 px-5">
          <motion.div layout className="ml-28 w-fit overflow-hidden rounded-[20px] bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-pop)]"><MegaPanel items={menus[open]} /></motion.div>
        </motion.div>}
      </AnimatePresence>
      {drawer && <nav aria-label="Main, mobile" className="absolute inset-x-0 top-[60px] border-b bg-[var(--k-bg)] px-5 pb-5 font-display text-lg @4xl:hidden">{["Product", "Teams", "Templates", "Pricing", "Log in"].map((l) => <A key={l} className="flex h-12 items-center justify-between border-b border-[var(--k-line-soft)] last:border-0">{l}<ChevronRight className="size-4 text-[var(--k-ink-3)]" /></A>)}</nav>}
    </header>
  );
}

export function Footer() {
  const cols = { Product: ["Tasks", "Docs", "Chat", "Dashboards"], Teams: ["Product", "Design", "Marketing", "Operations"], Learn: ["Templates", "Guides", "API"], Company: ["About", "Contact", "Privacy"] };
  return (
    <footer className="@container border-t bg-[var(--k-bg)]"><div className="mx-auto max-w-[1120px] px-5 pb-8 pt-14">
      <div className="flex flex-col gap-10 @3xl:flex-row @3xl:justify-between">
        <Wordmark className="self-start" />
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-8 text-sm @xl:grid-cols-4">{Object.entries(cols).map(([t, ls]) => <div key={t}><p className="mb-3 font-semibold">{t}</p><ul className="space-y-2.5 text-[var(--k-ink-2)]">{ls.map((l) => <li key={l}><A className="hover:text-[var(--k-ink)]">{l}</A></li>)}</ul></div>)}</nav>
      </div>
      <p className="mt-14 border-t border-[var(--k-line-soft)] pt-5 text-[13px] text-[var(--k-ink-3)]">© 2026 Kataaksh. A design concept.</p>
    </div></footer>
  );
}

/* ── Openers ── */
export const AnnouncementPill = ({ children }: { children: ReactNode }) => <A className="k-ring-glance inline-flex h-[30px] items-center gap-1.5 rounded-full pl-3.5 pr-2.5 text-sm font-semibold">{children}<ChevronRight className="size-3.5" /></A>;
export const SectionHeader = ({ title, lead, fade }: { title: string; lead?: string; fade?: boolean }) => (
  <div className="mx-auto mb-12 max-w-[760px] text-center"><h2 className={cn("k-h2", fade && "k-fade")}>{title}</h2>{lead && <p className="mx-auto mt-3 max-w-[46ch] text-lg leading-snug text-[var(--k-ink-2)]">{lead}</p>}</div>
);

/* ── Breadth and depth ── */
const CELLS: [LucideIcon, string][] = [[Inbox, "Inbox"], [Calendar, "Calendar"], [Timer, "Time tracking"], [Goal, "Goals"], [Workflow, "Automations"], [LayoutTemplate, "Templates"], [Lock, "Permissions"], [Bell, "Reminders"], [Link2, "Dependencies"], [Users, "Guests"]];
export function AppGrid() {
  const big: { wash: Wash; name: string; app: AppName; demo: ReactNode }[] = [
    { wash: "warm", name: "Tasks", app: "tasks", demo: <div className="space-y-1.5">{TASKS.slice(0, 3).map((t) => <div key={t.id} className="flex items-center justify-between gap-2 rounded-lg bg-[var(--k-bg-raise)] px-2.5 py-2 text-left text-[13px] shadow-[var(--k-shadow-raise)]"><span className="truncate">{t.name}</span><StatusPill status={t.status} size="sm" /></div>)}</div> },
    { wash: "cool", name: "Docs", app: "docs", demo: <div className="rounded-t-lg bg-[var(--k-bg-raise)] p-4 text-left text-[13px] leading-5 shadow-[var(--k-shadow-raise)]"><p className="mb-1 font-display text-[15px] font-[650]">Launch brief</p><p className="text-[var(--k-ink-2)]">We ship pricing and checkout together. Support gets the notes two days early.</p></div> },
  ];
  return (
    <div className="@container"><div className="grid grid-cols-2 border-l border-t @3xl:grid-cols-6">
      {big.map((b) => <A key={b.name} className="col-span-2 flex flex-col justify-between overflow-hidden border-b border-r px-6 pb-5 pt-6 @3xl:row-span-2" style={{ background: hue[b.wash] }}><div aria-hidden className="min-h-[130px]">{b.demo}</div><span className="mt-5 flex items-center justify-center gap-2 font-display text-[22px] font-[650] tracking-[-.03em]"><AppIcon name={b.app} size={22} />{b.name}</span></A>)}
      {CELLS.map(([I, n]) => <A key={n} className="flex h-[120px] flex-col items-center justify-center gap-2.5 border-b border-r text-center text-sm font-medium text-[var(--k-ink-2)] transition-colors hover:text-[var(--k-ink)]"><I className="size-6" strokeWidth={1.75} />{n}</A>)}
    </div></div>
  );
}
export const FeatureCard = ({ title, children, wash, demo }: { title: string; children: ReactNode; wash: Wash; demo: ReactNode }) => (
  <article className="flex h-full flex-col overflow-hidden rounded-[20px] border bg-[var(--k-bg)]"><div aria-hidden inert className="h-56 overflow-hidden px-6 pt-8 [mask-image:linear-gradient(#000_75%,transparent)]" style={{ background: hue[wash] }}>{demo}</div><div className="p-6 pt-4"><h3 className="font-display text-lg font-[650] tracking-[-.025em]">{title}</h3><p className="mt-1.5 text-[15px] leading-relaxed text-[var(--k-ink-2)]">{children}</p></div></article>
);
export const IconList = () => {
  const items: [LucideIcon, string, string][] = [[Link2, "Dependencies", "See what waits on what, before it slips."], [Clock, "Version history", "Go back to any earlier draft."], [Folder, "Nested lists", "Group work the way your team talks about it."], [Lock, "Permissions", "Share one list without sharing the rest."], [Workflow, "Automations", "Move a task when its review is done."], [Bell, "Quiet inbox", "Only the things that name you."]];
  return <div className="@container"><ul className="grid gap-x-10 gap-y-8 @xl:grid-cols-2 @3xl:grid-cols-3">{items.map(([I, t, d]) => <li key={t} className="flex gap-3"><I aria-hidden className="mt-px size-5 shrink-0" strokeWidth={1.75} /><div><h3 className="text-sm font-semibold">{t}</h3><p className="mt-0.5 text-sm leading-5 text-[var(--k-ink-2)]">{d}</p></div></li>)}</ul></div>;
};
export const SplitSection = ({ title, children, flip, demo }: { title: string; children: ReactNode; flip?: boolean; demo: ReactNode }) => (
  <section className="@container"><div className="grid items-center @4xl:grid-cols-2">
    <div className={cn("py-8", flip ? "@4xl:order-2 @4xl:pl-16" : "@4xl:pr-16")}><h3 className="text-balance font-display text-[clamp(28px,3vw,40px)] font-[650] leading-[1.15] tracking-[-.035em]">{title}</h3><p className="mt-4 max-w-[44ch] text-lg leading-snug text-[var(--k-ink-2)]">{children}</p></div>
    <div className={cn("overflow-hidden @4xl:py-12", flip ? "@4xl:border-r @4xl:pr-10" : "@4xl:border-l @4xl:pl-10 [mask-image:linear-gradient(90deg,#000_82%,transparent)]")}>{demo}</div>
  </div></section>
);
export function BeforeAfter() {
  const list = (title: string, items: string[], after?: boolean) => (
    <div className={cn("py-8 @2xl:px-10", after ? "border-t @2xl:border-l @2xl:border-t-0" : "@2xl:pl-0")}><h3 className={cn("k-h3 mb-5", !after && "text-[var(--k-ink-2)]")}>{title}</h3><ul className="space-y-3 text-base">{items.map((i) => <li key={i} className={cn("flex gap-2.5", !after && "text-[var(--k-ink-2)]")}>{after ? <Check aria-hidden className="mt-1 size-4 shrink-0 text-[var(--k-green-tx)]" /> : <Minus aria-hidden className="mt-1 size-4 shrink-0 text-[var(--k-ink-faint)]" />}{i}</li>)}</ul></div>
  );
  return <div className="@container"><div className="grid @2xl:grid-cols-2">{list("Plans in one app, work in another", ["The brief is three links away", "Updates get written twice", "Nobody knows which draft is current"])}{list("Plans and work together", ["The brief sits on the task", "Change the task and the doc changes", "One draft, with its history"], true)}</div></div>;
}
export function ShowcaseTabs() {
  const items = [
    { name: "Product", title: "Know what ships on Friday", text: "Bugs, specs and sign-offs on one list, in the order they block each other.", demo: <TaskList tasks={TASKS.slice(0, 4)} statuses={["progress", "review"]} addable={false} /> },
    { name: "Marketing", title: "Run the launch from one page", text: "Copy, assets and dates side by side, so the email never goes out before the page.", demo: <TaskList tasks={TASKS.filter((t) => ["t2", "t5", "t6"].includes(t.id))} statuses={["progress", "blocked", "open"]} addable={false} /> },
    { name: "Design", title: "Reviews that end", text: "One place to leave a note, and one status that says it is approved.", demo: <TaskList tasks={TASKS.filter((t) => ["t4", "t6", "t8"].includes(t.id))} statuses={["review", "open", "done"]} addable={false} /> },
  ];
  const [on, setOn] = useState(0), it = items[on];
  const go = (i: number) => { const n = (i + items.length) % items.length; setOn(n); document.getElementById(`show-${n}`)?.focus(); };
  return (
    <div className="@container">
      <div role="tablist" aria-label="By team" className="no-scrollbar mb-6 flex gap-1 overflow-x-auto p-1 @2xl:justify-center" onKeyDown={(e) => { if (e.key === "ArrowRight") go(on + 1); if (e.key === "ArrowLeft") go(on - 1); }}>
        {items.map((x, i) => <button key={x.name} id={`show-${i}`} type="button" role="tab" aria-selected={i === on} aria-controls="show-panel" tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)} className={cn("relative h-9 rounded-full px-4 text-sm font-medium", i === on ? "text-[var(--k-ink)]" : "text-[var(--k-ink-2)] hover:text-[var(--k-ink)]")}>{i === on && <motion.span layoutId="show-ring" className="absolute inset-0 rounded-full border-[1.5px] border-[var(--k-indigo)]" transition={{ type: "spring", bounce: 0.12, duration: 0.4 }} />}<span className="relative">{x.name}</span></button>)}
      </div>
      <div id="show-panel" role="tabpanel" aria-labelledby={`show-${on}`} className="grid min-h-[340px] items-center gap-8 rounded-[20px] bg-[var(--k-bg-soft)] p-6 @3xl:min-h-[460px] @3xl:grid-cols-[2fr_3fr] @3xl:p-10">
        <FloatIn id={on} y={16}><h3 className="k-h3">{it.title}</h3><p className="mt-3 text-base leading-relaxed text-[var(--k-ink-2)]">{it.text}</p></FloatIn>
        <FloatIn id={on} y={16} delay={0.05} className="min-w-0 rounded-xl border bg-[var(--k-bg)] p-3">{it.demo}</FloatIn>
      </div>
    </div>
  );
}
export const Steps = () => (
  <div className="@container"><ol className="grid border-l pl-6 @2xl:grid-cols-3 @2xl:gap-8 @2xl:border-l-0 @2xl:border-t @2xl:pl-0">{[["Bring your list", "Paste it, import a file or start from a template."], ["Invite the people on it", "They see their own work first, not everyone's."], ["Turn on Scout", "It sorts new tasks and asks before it changes yours."]].map(([t, d], i) => <li key={t} className="py-5"><span className="text-sm font-semibold text-[var(--k-ink-3)]">{i + 1}</span><h3 className="mt-2 font-display text-lg font-[650] tracking-[-.025em]">{t}</h3><p className="mt-1 text-[15px] leading-relaxed text-[var(--k-ink-2)]">{d}</p></li>)}</ol></div>
);

/* ── Price ── */
export function ComparisonTable() {
  const rows: [string, ...(string | boolean)[]][] = [["Spaces", "3", "Unlimited", "Unlimited"], ["History", "30 days", "Full", "Full"], ["Ask Kataaksh", false, true, true], ["Automations", false, true, true], ["Single sign-on", false, false, true]];
  const cell = (v: string | boolean) => v === true ? <><Check aria-hidden className="mx-auto size-4 text-[var(--k-green-tx)]" /><span className="sr-only">Included</span></> : v === false ? <><Minus aria-hidden className="mx-auto size-4 text-[var(--k-ink-faint)]" /><span className="sr-only">Not included</span></> : v;
  return <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Plan comparison"><table className="w-full min-w-[520px] table-fixed text-sm"><thead><tr><th className="w-[34%]"><span className="sr-only">Feature</span></th>{["Solo", "Team", "Company"].map((h, i) => <th key={h} scope="col" className={cn("py-4 font-display text-lg font-[650] tracking-[-.02em]", i === 1 && "rounded-t-xl bg-[var(--k-bg-soft)]")}>{h}</th>)}</tr></thead>
    <tbody>{rows.map(([n, ...vs]) => <tr key={n} className="border-t border-[var(--k-line-soft)]"><th scope="row" className="py-3.5 text-left font-medium">{n}</th>{vs.map((v, i) => <td key={i} className={cn("text-center text-[var(--k-ink-2)]", i === 1 && "bg-[var(--k-bg-soft)] text-[var(--k-ink)]")}>{cell(v)}</td>)}</tr>)}</tbody></table></div>;
}
export function Accordion() {
  const [open, setOpen] = useState<number | null>(0);
  const qs = [["Can I bring tasks from another tool?", "Yes. Upload a CSV file and match its columns to fields. Names, dates and assignees come across."], ["Who can see my lists?", "Only people you share them with. A space can be open to everyone or to the people you pick."], ["Does AI change things without asking?", "No. It suggests, and it asks before it edits a task or sends a message."]];
  return <div>{qs.map(([q, a], i) => { const on = open === i; return (
    <div key={q} className="border-b"><h3><button id={`q${i}`} type="button" aria-expanded={on} aria-controls={`a${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left text-base font-medium">{q}<Turn on={on} className="text-[var(--k-ink-2)]"><ChevronDown className="size-4" /></Turn></button></h3>
      <Fold open={on} id={`a${i}`} label={`q${i}`}><p className="max-w-[62ch] pb-5 text-[15px] leading-relaxed text-[var(--k-ink-2)]">{a}</p></Fold></div>); })}</div>;
}

/* ── Proof. Sample content only: FACTS.md has no real customers or numbers. ── */
export const Testimonial = () => <figure className="max-w-[640px]"><blockquote className="text-balance font-display text-[26px] font-[650] leading-[1.25] tracking-[-.03em]">The quote goes here: one sentence, one result, in the customer's own words.</blockquote><figcaption className="mt-5 flex items-center gap-3 text-sm"><span aria-hidden className="size-10 rounded-full bg-[var(--k-bg-mute)]" /><span><span className="block font-semibold">Name of the customer</span><span className="text-[var(--k-ink-2)]">Role, company</span></span></figcaption></figure>;

/* ── Reading and contact ── */

export function ContactForm() {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget), email = String(d.get("email")).trim(), er: Record<string, string> = {};
    if (!String(d.get("name")).trim()) er.name = "Add your name";
    if (!/^\S+@\S+\.\S+$/.test(email)) er.email = "Use a full address, like meera@lantern.studio";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) (e.currentTarget.elements.namedItem(first) as HTMLElement).focus(); else setSent(email);
  };
  const field = (name: string, label: string, type = "text", auto = "") => (
    <div><label htmlFor={`c-${name}`} className="mb-1.5 block text-sm font-medium">{label}</label>
      <input id={`c-${name}`} name={name} type={type} autoComplete={auto} aria-invalid={!!errors[name] || undefined} aria-describedby={errors[name] ? `c-${name}-e` : undefined} className="h-10 w-full rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3 text-base outline-none focus:border-[var(--k-blue)] focus:ring-3 focus:ring-[#0091ff33] aria-invalid:border-[var(--k-blocked-solid)] sm:text-sm" />
      {errors[name] && <p id={`c-${name}-e`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[var(--k-red-tx)]"><CircleAlert className="size-3.5" />{errors[name]}</p>}</div>
  );
  return (
    <div className="max-w-[440px] rounded-[20px] bg-[var(--k-bg-soft)] p-6 sm:p-8">
      {sent ? <div role="status" className="py-10"><h3 className="k-h3">Message sent</h3><p className="mt-2 text-[var(--k-ink-2)]">We'll write back to {sent}.</p><Button variant="outline" className="mt-5" onClick={() => setSent("")}>Send another</Button></div> : (
        <form noValidate onSubmit={submit} className="space-y-4">{field("name", "Name", "text", "name")}{field("email", "Work email", "email", "email")}
          <div><label htmlFor="c-msg" className="mb-1.5 block text-sm font-medium">What are you working on? <span className="font-normal text-[var(--k-ink-3)]">Optional</span></label><textarea id="c-msg" name="msg" rows={3} className="w-full rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3 py-2 text-base outline-none focus:border-[var(--k-blue)] focus:ring-3 focus:ring-[#0091ff33] sm:text-sm" /></div>
          <Button type="submit" size="lg" className="w-full">Send message</Button></form>)}
    </div>
  );
}
export function CookieNotice() {
  const [choice, setChoice] = useState<string | null>(null);
  return choice ? <p className="text-sm text-[var(--k-ink-2)]">{choice}. <button type="button" className="text-[var(--k-indigo)] underline underline-offset-2" onClick={() => setChoice(null)}>Change</button></p> : (
    <section aria-label="Cookies" className="max-w-[360px] rounded-xl bg-[var(--k-bg-raise)] p-4 text-sm shadow-[var(--k-shadow-pop)]"><p className="leading-relaxed">We'd like to count visits to see which pages help. Nothing is shared with advertisers.</p><div className="mt-4 grid grid-cols-2 gap-2"><Button variant="secondary" onClick={() => setChoice("Rejected")}>Reject</Button><Button variant="secondary" onClick={() => setChoice("Accepted")}>Accept</Button></div></section>
  );
}

export const ArrowLink = ({ children }: { children: ReactNode }) => <A className="inline-flex items-center gap-1 font-medium text-[var(--k-indigo)]">{children}<ArrowRight className="size-4" /></A>;


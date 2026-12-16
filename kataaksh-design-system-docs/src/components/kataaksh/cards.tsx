import { Fragment, useEffect, useRef, useState, type FormEvent, type ReactNode, type CSSProperties } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "motion/react";
import { ArrowRight, Calendar, CircleAlert, Code, FileText, Flag, LayoutTemplate, MessagesSquare, Pause, Play, Search, Video, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarStack, Button, CopyButton, AiMark, StatusIcon, StatusPill, Tag, type Person } from "./kit";
import { PEOPLE, TASKS, TaskCard, TaskList, Tile, Timeline } from "./work";
import { A, type Wash } from "./site";

/* ── Covers: a wash and one crop of the product. Never stock art. ── */
export type CoverKind = "tasks" | "plan" | "doc" | "chart" | "board" | "chat";
const ART: Record<CoverKind, ReactNode> = {
  tasks: <div className="w-[115%] space-y-1.5">{TASKS.slice(0, 4).map((t) => <div key={t.id} className="flex items-center justify-between gap-2 rounded-lg bg-[var(--k-bg-raise)] px-2.5 py-2 text-[13px] shadow-[var(--k-shadow-raise)]"><span className="flex min-w-0 items-center gap-2"><StatusIcon status={t.status} /><span className="truncate">{t.name}</span></span><StatusPill status={t.status} size="sm" /></div>)}</div>,
  plan: <div className="w-[520px] rounded-xl bg-[var(--k-bg-raise)] shadow-[var(--k-shadow-raise)] [&>div]:overflow-hidden"><Timeline /></div>,
  doc: <div className="w-full rounded-xl bg-[var(--k-bg-raise)] p-5 shadow-[var(--k-shadow-raise)]"><p className="font-display text-lg font-[650] tracking-[-.025em]">Launch brief</p><p className="mt-2 text-[13px] leading-5 text-[var(--k-ink-2)]">We ship pricing and checkout together. Support gets the notes two days early.</p><p className="mt-3 flex items-center gap-2 text-[13px]">Pricing page copy<StatusPill status="review" size="sm" /></p></div>,
  chart: <div className="w-full rounded-xl bg-[var(--k-bg-raise)] p-4 shadow-[var(--k-shadow-raise)]"><p className="mb-4 text-[13px] font-semibold">Open tasks by person</p><div className="flex h-28 items-end gap-3">{[11, 6, 5, 3].map((v, i) => <span key={i} className="flex-1 rounded-t" style={{ height: `${(v / 11) * 100}%`, background: i ? "var(--k-line-strong)" : "var(--k-indigo)" }} />)}</div></div>,
  board: <div className="flex w-[480px] gap-2"><div className="w-1/2 space-y-2"><TaskCard task={TASKS[0]} /><TaskCard task={TASKS[1]} /></div><div className="w-1/2 space-y-2"><TaskCard task={TASKS[4]} /><TaskCard task={TASKS[2]} /></div></div>,
  chat: <div className="w-full space-y-3 rounded-xl bg-[var(--k-bg-raise)] p-4 text-[13px] shadow-[var(--k-shadow-raise)]"><p className="ml-auto w-fit rounded-lg bg-[var(--k-bg-mute)] px-3 py-1.5">What's blocking the launch?</p><p className="flex gap-2"><AiMark className="size-4" />One thing. Legal hasn't signed off on the terms.</p></div>,
};
export const Cover = ({ kind, wash, className }: { kind: CoverKind; wash: Wash; className?: string }) => <div aria-hidden inert className={cn("aspect-[16/10] overflow-hidden rounded-xl border px-6 pt-6", className)} style={{ background: `var(--k-wash-${wash})` }}>{ART[kind]}</div>;

/* ── Card variants ── */
export const ArticleCard = ({ kind, wash, topic, title, by, mins }: { kind: CoverKind; wash: Wash; topic: string; title: string; by: Person; mins: number }) => (
  <article className="relative flex min-w-0 flex-col rounded-xl p-5 transition-colors duration-200 hover:bg-[var(--k-bg-hover)]">
    <Cover kind={kind} wash={wash} className="flex aspect-[5/4] flex-col justify-center-safe pt-0" />
    <p className="mt-7 font-mono text-base font-medium uppercase leading-6 text-[var(--k-indigo)]">{topic}</p>
    <h3 className="mt-1.5 line-clamp-2 text-base font-medium leading-[22px] tracking-[-.02em]"><A className="after:absolute after:inset-0 after:rounded-xl">{title}</A></h3>
    {/* Pushed to the bottom, so authors line up across a row whatever the title length. */}
    <p className="mt-auto flex items-center gap-2 pt-5 text-[13px]"><Avatar person={by} size={34} /><span className="font-semibold">{by.name}</span><span className="ml-auto shrink-0 font-medium text-[var(--k-indigo)]">{mins} min read</span></p>
  </article>
);
export const TemplateCard = ({ kind, wash, title }: { kind: CoverKind; wash: Wash; title: string }) => <article className="relative min-w-0 overflow-hidden rounded-xl border transition-colors hover:border-[var(--k-ink-disabled)]"><Cover kind={kind} wash={wash} className="rounded-none border-0 border-b" /><div className="p-4"><h3 className="font-semibold"><A className="after:absolute after:inset-0">{title}</A></h3><p className="mt-1 flex items-center gap-1.5 text-[13px] text-[var(--k-ink-2)]"><AiMark className="size-3.5" />By Kataaksh</p></div></article>;
export const ActionCard = ({ kind, title, children, cta }: { kind: CoverKind; title: string; children: ReactNode; cta: string }) => <article className="flex min-w-0 flex-col rounded-xl bg-[var(--k-bg-soft)] p-3"><Cover kind={kind} wash="cool" className="rounded-lg" /><div className="flex flex-1 flex-col px-2 pb-1 pt-4"><h3 className="font-display text-lg font-[650] tracking-[-.025em]">{title}</h3><p className="mb-4 mt-1 text-sm leading-5 text-[var(--k-ink-2)]">{children}</p><Button size="lg" className="mt-auto w-full">{cta}</Button></div></article>;
export const AgentTile = ({ title, children, wash }: { title: string; children: ReactNode; wash: Wash }) => <article className="relative flex min-h-[190px] flex-col rounded-xl border p-4 text-sm transition-colors hover:border-[var(--k-ink-disabled)]" style={{ background: `var(--k-wash-${wash})` }}><Avatar person={{ ...PEOPLE.scout, name: title }} size={32} /><h3 className="mt-4 font-semibold"><A className="after:absolute after:inset-0">{title}</A></h3><p className="mt-1 line-clamp-3 text-[var(--k-ink-2)]">{children}</p></article>;
export const CategoryTile = ({ icon: I, title, n }: { icon: LucideIcon; title: string; n: number }) => <A className="block rounded-xl border p-4 text-sm transition-colors hover:border-[var(--k-ink-disabled)]"><I className="size-5" strokeWidth={1.75} /><span className="mt-4 block font-semibold">{title}</span><span className="text-[13px] text-[var(--k-ink-3)]">{n} templates</span></A>;
export const CardVariants = () => {
  const G = ({ name, use, children, cols = "@xl:grid-cols-2" }: { name: string; use: string; children: ReactNode; cols?: string }) => <section className="mt-12 first:mt-0"><h3 className="text-sm font-semibold">{name}</h3><p className="mb-4 text-[13px] text-[var(--k-ink-2)]">{use}</p><div className={cn("grid gap-5", cols)}>{children}</div></section>;
  return <div className="@container">
    <G name="Link" use="Docs, dashboards and files inside the product">{[["Launch brief", "Edited by Meera, 10:20"], ["Support notes", "Edited by Joseph, Tuesday"]].map(([t, d]) => <A key={t} className="block rounded-xl border p-4 transition-colors hover:border-[var(--k-ink-disabled)]"><FileText className="size-5 text-[var(--k-progress-fill)]" /><p className="mt-6 font-semibold">{t}</p><p className="mt-0.5 text-[13px] text-[var(--k-ink-2)]">{d}</p></A>)}</G>
    <G name="Article" use="Blog, guides, customer stories"><ArticleCard kind="plan" wash="indigo" topic="Planning" title="How to run a launch without a status meeting" by={PEOPLE.meera} mins={6} /><ArticleCard kind="chat" wash="pink" topic="AI" title="Three questions to ask before standup" by={PEOPLE.joseph} mins={4} /></G>
    <G name="Template" use="Template gallery. The picture is the product"><TemplateCard kind="board" wash="cool" title="Product launch" /><TemplateCard kind="doc" wash="warm" title="One-page brief" /></G>
    <G name="Action" use="An index where each card starts something"><ActionCard kind="tasks" title="Design" cta="See the setup">Reviews, assets and handoff on one list.</ActionCard><ActionCard kind="chart" title="Operations" cta="See the setup">Requests in, owners set, answers out.</ActionCard></G>
    <G name="Agent" use="Agents and people. The wash is the only colour" cols="@xl:grid-cols-3"><AgentTile title="Scout" wash="indigo">Sorts new tasks by team and priority.</AgentTile><AgentTile title="Note taker" wash="pink">Turns a call into tasks with owners.</AgentTile><AgentTile title="Release writer" wash="warm">Drafts the notes from finished work.</AgentTile></G>
    <G name="Category" use="A way into a long list" cols="grid-cols-2 @xl:grid-cols-4"><CategoryTile icon={Flag} title="Product" n={4} /><CategoryTile icon={LayoutTemplate} title="Design" n={6} /><CategoryTile icon={MessagesSquare} title="Marketing" n={5} /><CategoryTile icon={Code} title="Engineering" n={3} /></G>
  </div>;
};
export const Articles = () => <div className="@container"><div className="grid gap-[30px] @xl:grid-cols-2 @5xl:grid-cols-3"><ArticleCard kind="plan" wash="indigo" topic="Planning" title="How to run a launch without a status meeting" by={PEOPLE.meera} mins={6} /><ArticleCard kind="chart" wash="warm" topic="Teams" title="A weekly plan your team will keep" by={PEOPLE.kabir} mins={5} /><ArticleCard kind="doc" wash="cool" topic="Writing" title="Writing a brief people read to the end" by={PEOPLE.ananya} mins={4} /><ArticleCard kind="chat" wash="pink" topic="AI" title="Three questions to ask before standup" by={PEOPLE.joseph} mins={4} /></div></div>;

/* ── Bento ── */
const Cell = ({ title, children, className, demo }: { title: string; children: ReactNode; className?: string; demo: ReactNode }) => <article className={cn("flex min-h-[340px] min-w-0 flex-col overflow-hidden rounded-[20px] bg-[var(--k-bg-soft)] pt-6", className)}><div className="px-6"><h3 className="font-display text-lg font-[650] tracking-[-.025em]">{title}</h3><p className="mt-1 max-w-[40ch] text-[15px] leading-snug text-[var(--k-ink-2)]">{children}</p></div><div aria-hidden inert className="mt-auto pl-6 pt-6">{demo}</div></article>;
export const BentoGrid = () => <div className="@container"><div className="grid gap-4 @3xl:grid-cols-5">
  <Cell className="@3xl:col-span-3" title="Plan across weeks" demo={<div className="w-[660px] rounded-tl-xl border-l border-t bg-[var(--k-bg)]"><Timeline /></div>}>See what overlaps before you promise a date.</Cell>
  <Cell className="@3xl:col-span-2" title="Ask in plain words" demo={<div className="pr-6"><div className="rounded-t-xl border border-b-0 bg-[var(--k-bg)] p-4 pb-8 text-sm">{["What's blocking the launch?", "Who has room on Thursday?"].map((q) => <p key={q} className="mb-2 flex items-center gap-2 rounded-lg bg-[var(--k-bg-soft)] px-3 py-2"><AiMark className="size-4" />{q}</p>)}</div></div>}>Answers come with the task they came from.</Cell>
  <Cell className="@3xl:col-span-2" title="One card, all you need" demo={<div className="space-y-2 pb-0 pr-6"><TaskCard task={TASKS[0]} /><div className="-mb-6"><TaskCard task={TASKS[2]} /></div></div>}>Owner, date and priority without opening it.</Cell>
  <Cell className="@3xl:col-span-3" title="Late work comes to you" demo={<div className="w-[560px] rounded-tl-xl border-l border-t bg-[var(--k-bg)] p-3 pb-0"><TaskList tasks={TASKS.slice(2, 5)} statuses={["blocked", "review"]} addable={false} /></div>}>Blocked tasks rise to the top of the list.</Cell>
</div></div>;

/* ── Stats band. Counts up once when it comes into view. ── */
function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null), seen = useInView(ref, { once: true, amount: 0.8 }), still = useReducedMotion(), [n, setN] = useState(0);
  useEffect(() => { if (!seen) return; if (still) { setN(to); return; } const c = animate(0, to, { duration: 1.1, ease: [0.22, 1, 0.36, 1], onUpdate: (v) => setN(Math.round(v)) }); return () => c.stop(); }, [seen, still, to]);
  return <span ref={ref}><span className="sr-only">{to}</span><span aria-hidden>{n}</span></span>;
}
export const StatsBand = ({ title = "The spring launch, in numbers", stats = [[8, "", "tasks on the list"], [4, "", "people and one agent"], [12, "%", "of it already done"]] }: { title?: string; stats?: [number, string, string][] }) => (
  <section className="@container rounded-[20px] bg-black px-6 py-12 text-white dark:ring-1 dark:ring-[var(--k-night-line)] @3xl:px-12"><div className="border-b border-[var(--k-night-line)] pb-8"><h2 className="k-h3 max-w-[18ch]">{title}</h2></div><dl className="grid gap-8 pt-8 @2xl:grid-cols-3">{stats.map(([v, u, l]) => <div key={l} className="flex flex-col-reverse"><dt className="mt-2 text-sm text-[var(--k-night-ink-2)]">{l}</dt><dd className="font-display text-[56px] font-bold leading-none tracking-[-.04em] tabular-nums"><CountUp to={v} />{u}</dd></div>)}</dl></section>
);

/* ── Integrations: the search works ── */
const APPS: { icon: LucideIcon; color: string; name: string; text: string }[] = [
  { icon: MessagesSquare, color: "#8f3fb8", name: "Chat tool", text: "Turn a message into a task." }, { icon: Code, color: "#202020", name: "Code host", text: "Close a task when its change is merged." },
  { icon: FileText, color: "#0070d1", name: "File storage", text: "Attach files without copying them." }, { icon: Calendar, color: "#cd2b31", name: "Calendar", text: "See due dates beside your meetings." },
  { icon: Video, color: "#00806a", name: "Video calls", text: "Start a call from a task." }, { icon: LayoutTemplate, color: "#b4440a", name: "Design tool", text: "Show the latest frame on the task." },
];
export function IntegrationList() {
  const [q, setQ] = useState(""), hits = APPS.filter((a) => `${a.name} ${a.text}`.toLowerCase().includes(q.trim().toLowerCase()));
  return <div className="@container w-full"><div className="relative mb-6 max-w-[320px]"><Search className="absolute left-3 top-2.5 size-4 text-[var(--k-ink-3)]" /><input type="search" aria-label="Search integrations" placeholder="Search integrations" value={q} onChange={(e) => setQ(e.target.value)} className="h-9 w-full rounded-full border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] pl-9 pr-3 text-base outline-none focus:border-[var(--k-blue)] sm:text-sm" /></div>
    <p role="status" className="sr-only">{hits.length} integrations</p>
    {hits.length ? <ul className="grid gap-x-8 gap-y-2 @xl:grid-cols-2">{hits.map((a) => <li key={a.name}><A className="-mx-2 flex items-center gap-3 rounded-xl p-2 text-sm hover:bg-[var(--k-bg-soft)]"><span className="rounded-[10px] shadow-[0_0_0_1px_rgb(255_255_255/.12)]"><Tile icon={a.icon} color={a.color} size={40} /></span><span><span className="block font-semibold">{a.name}</span><span className="text-[var(--k-ink-2)]">{a.text}</span></span></A></li>)}</ul>
      : <div className="py-8 text-sm"><p className="font-semibold">No match for "{q}"</p><Button variant="outline" className="mt-3" onClick={() => setQ("")}>Show all</Button></div>}</div>;
}

/* ── Code block: small highlighter for docs. Use Shiki when a site shows real amounts of code. ── */
const RE = /(\/\/[^\n]*|#[^\n]*)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(const|let|await|async|return|import|from|new|for|if|else|def|print|true|false|null|None|True|False)\b|\b(\d+(?:\.\d+)?)\b|([A-Za-z_]\w*)(?=\()/g;
const HUE = ["", "text-[var(--k-ink-3)]", "text-[var(--k-green-tx)]", "text-[var(--k-plum-tx)]", "text-[var(--k-orange-tx)]", "text-[var(--k-blue-tx)]"];
const paint = (s: string) => { const out: ReactNode[] = []; let at = 0; for (const m of s.matchAll(RE)) { if (m.index > at) out.push(s.slice(at, m.index)); const k = m.slice(1).findIndex((x) => x !== undefined) + 1; out.push(<span key={m.index} className={HUE[k]}>{m[0]}</span>); at = m.index + m[0].length; } out.push(s.slice(at)); return out; };
export function CodeBlock({ files }: { files: { name: string; code: string; mark?: number[] }[] }) {
  const [i, setI] = useState(0), f = files[i], go = (n: number) => { const k = (n + files.length) % files.length; setI(k); document.getElementById(`code-${k}`)?.focus(); };
  return <div className="overflow-hidden rounded-xl border bg-[var(--k-bg-soft)]"><div className="flex items-center gap-1 border-b py-1.5 pl-2 pr-1.5">
    {files.length > 1 ? <div role="tablist" aria-label="Language" className="flex" onKeyDown={(e) => { if (e.key === "ArrowRight") go(i + 1); if (e.key === "ArrowLeft") go(i - 1); }}>{files.map((x, n) => <button key={x.name} id={`code-${n}`} type="button" role="tab" aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)} className={cn("h-7 rounded-md px-2 text-[13px] font-medium", n === i ? "bg-[var(--k-bg-select)]" : "text-[var(--k-ink-2)] hover:text-[var(--k-ink)]")}>{x.name}</button>)}</div> : <span className="px-2 font-mono text-[13px] text-[var(--k-ink-2)]">{f.name}</span>}
    <span className="ml-auto"><CopyButton value={f.code} /></span></div>
    <pre tabIndex={0} role="region" aria-label={`${f.name} example`} className="overflow-x-auto py-4 font-mono text-[13px] leading-6"><code className="block w-fit min-w-full">{f.code.split("\n").map((l, n) => <Fragment key={n}><span className={cn("block px-4", f.mark?.includes(n + 1) && "bg-[var(--k-indigo-bg)]")}>{l ? paint(l) : " "}</span></Fragment>)}</code></pre></div>;
}

/* ── From the second study ── */
export function SubscribeForm() {
  const [err, setErr] = useState(""), [sent, setSent] = useState("");
  const submit = (e: FormEvent<HTMLFormElement>) => { e.preventDefault(); const v = String(new FormData(e.currentTarget).get("email")).trim(); if (!/^\S+@\S+\.\S+$/.test(v)) { setErr("Use a full address, like meera@lantern.studio"); return; } setErr(""); setSent(v); };
  return sent ? <p role="status" className="rounded-lg bg-[var(--k-green-bg)] px-3 py-2.5 text-sm text-[var(--k-green-tx)]">Check {sent} to confirm.</p> : <form noValidate onSubmit={submit}><div className="flex flex-wrap gap-2"><input name="email" type="email" autoComplete="email" aria-label="Email" aria-invalid={!!err || undefined} aria-describedby={err ? "nl-e" : undefined} placeholder="Email" className="h-10 min-w-[200px] flex-1 rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3 text-base outline-none focus:border-[var(--k-blue)] focus:ring-3 focus:ring-[#0091ff33] aria-invalid:border-[var(--k-red-tx)] sm:text-sm" /><Button type="submit" size="lg">Subscribe</Button></div>{err && <p id="nl-e" role="alert" className="mt-2 flex items-center gap-1.5 text-[13px] text-[var(--k-red-tx)]"><CircleAlert className="size-3.5" />{err}</p>}</form>;
}
export function NewsletterForm() {
  return <div className="w-full max-w-[460px]"><h3 className="k-h3">One good idea, every other Friday</h3><p className="mt-2 text-[var(--k-ink-2)]">Short notes on planning and shipping. Unsubscribe from any email.</p><div className="mt-5"><SubscribeForm /></div></div>;
}
export function MediaFrame() {
  const [on, setOn] = useState(false);
  return <figure className="w-full"><div className="relative grid aspect-video place-items-center overflow-hidden rounded-[20px] bg-black text-white"><span aria-hidden className="absolute -bottom-24 h-44 w-4/5 rounded-[50%] opacity-60 blur-[50px]" style={{ background: "linear-gradient(90deg,#0091ff,#6647f0 36%,#ff02f0 70%,#fc6d2d)" }} /><button type="button" onClick={() => setOn(!on)} aria-label={on ? "Stop" : "Play: a launch in two minutes"} className="relative grid size-16 place-items-center rounded-full bg-white text-[#202020] transition-transform hover:scale-105">{on ? <span className="size-5 rounded-sm bg-current" /> : <Play className="ml-1 size-6 fill-current" />}</button>{on && <motion.span initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 12, ease: "linear" }} className="absolute inset-x-0 bottom-0 h-1 origin-left bg-white" />}</div><figcaption className="mt-3 flex justify-between text-sm"><span className="font-medium">A launch in two minutes</span><span className="tabular-nums text-[var(--k-ink-3)]">2:04</span></figcaption></figure>;
}
export const StorySnapshot = () => <div className="@container"><div className="grid gap-10 @3xl:grid-cols-[1.4fr_1fr]"><div><h3 className="k-h3">From five trackers to one list</h3><p className="mt-3 max-w-[56ch] text-[17px] leading-relaxed text-[var(--k-ink-2)]">What the team did before, what they changed first, and what happened. Three or four sentences, in plain words, with the part that went wrong left in.</p><p className="mt-6 flex items-center gap-3 text-sm"><span aria-hidden className="size-9 rounded-full bg-[var(--k-bg-mute)]" /><span><span className="block font-semibold">Name of the customer</span><span className="text-[var(--k-ink-2)]">Role, company</span></span></p></div><dl className="divide-y border-y text-sm">{["First result, with its source", "Second result, with its source", "Third result, with its source"].map((l) => <div key={l} className="flex items-baseline gap-5 py-4"><dd className="w-16 font-display text-[28px] font-bold leading-none tracking-[-.04em]">00</dd><dt className="text-[var(--k-ink-2)]">{l}</dt></div>)}</dl></div></div>;
export function ListingRows() {
  const kinds = ["All", "Online", "In person"], xs: [string, string, string, string][] = [["18 Dec", "Plan a launch in an hour", "Online", "17:00"], ["14 Jan", "Boards for busy teams", "Online", "17:00"], ["22 Jan", "Breakfast in Bengaluru", "In person", "9:00"]], [k, setK] = useState("All"), hits = xs.filter((x) => k === "All" || x[2] === k);
  return <div className="w-full"><div role="group" aria-label="Filter events" className="mb-4 flex gap-1.5">{kinds.map((x) => <Button key={x} variant={x === k ? "primary" : "ghost"} aria-pressed={x === k} className="rounded-full" onClick={() => setK(x)}>{x}</Button>)}</div><ul className="border-t">{hits.map(([d, t, p, h]) => <li key={t} className="group relative grid grid-cols-[64px_1fr_auto] items-center gap-4 border-b py-4 text-sm"><time className="font-semibold tabular-nums">{d}</time><div className="min-w-0"><h3 className="text-base font-semibold"><A className="after:absolute after:inset-0">{t}</A></h3><p className="text-[var(--k-ink-2)]">{p}, {h}</p></div><ArrowRight className="size-4 text-[var(--k-ink-3)] transition-transform group-hover:translate-x-1" /></li>)}</ul></div>;
}
export const PeopleRow = () => <div className="flex items-center gap-3 text-sm"><AvatarStack people={Object.values(PEOPLE)} size={28} max={4} /><Tag hue="gray">5 in this space</Tag></div>;

/* ── Logo bar: one set at a time. The whole set leaves together, then the next arrives together: 80% size and a 5px blur, 120ms each way. Sample marks, not real companies. ── */
export const MARKS: [string, ReactNode, string?][] = [
  ["Northwind", <path d="M3 17 12 4l9 13h-5l-4-6-4 6Z" />], ["Halden", <path d="M4 4h5v6h6V4h5v16h-5v-6H9v6H4Z" />, "uppercase tracking-[.08em] text-[15px]"], ["Ovalis", <path fillRule="evenodd" d="M12 5c6 0 10 3 10 7s-4 7-10 7S2 16 2 12s4-7 10-7Zm0 4c-3 0-5 1-5 3s2 3 5 3 5-1 5-3-2-3-5-3Z" />, "font-medium"], ["Tessel", <path d="M3 3h8v8H3Zm10 10h8v8h-8Zm0-10h8v8Z" />], ["Maren & Co", null, "font-serif italic text-[21px]"],
  ["Quillo", <path d="M20 3C10 4 5 10 4 21l3-1c1-4 3-6 6-7l-2-1c4-1 8-4 9-9Z" />, "lowercase"], ["Brightyard", <path d="M12 2l2 7h8l-6.500 4.500 2.500 7.500-6-4.500L6 21l2.500-7.500L2 9h8Z" />], ["Fenn", null, "uppercase tracking-[.24em] font-bold text-[17px]"], ["Loopway", <path fillRule="evenodd" d="M7 7a5 5 0 1 0 0 10c3 0 4-2 5-3 1 1 2 3 5 3a5 5 0 1 0 0-10c-3 0-4 2-5 3-1-1-2-3-5-3Z" />, "font-medium"], ["Castell", <path d="M3 20V5h3v3h4V5h4v3h4V5h3v15Z" />, "font-serif"],
];
/* Each company's own colour, shown for the whole set while the pointer is over the logos. */
const BRAND = ["blue", "orange", "teal", "pink", "green", "indigo", "red", "plum", "blue", "green"];
export const Mark = ({ m: [name, art, cls] }: { m: (typeof MARKS)[number] }) => <span style={{ "--brand": `var(--k-app-${BRAND[MARKS.findIndex((x) => x[0] === name)]})` } as CSSProperties} className={cn("flex items-center gap-2 transition-colors duration-200 group-hover/logos:text-[var(--brand)] whitespace-nowrap font-display text-lg font-bold leading-none tracking-[-.02em]", cls)}>{art && <svg aria-hidden viewBox="0 0 24 24" className="size-5 fill-current">{art}</svg>}{name}</span>;
export function LogoBar({ per = 5, hold = 4000 }: { per?: number; hold?: number }) {
  const ref = useRef<HTMLDivElement>(null), seen = useInView(ref), still = useReducedMotion();
  const [set, setSet] = useState(0), [held, setHeld] = useState(false), [over, setOver] = useState(false);
  const sets = Math.ceil(MARKS.length / per), run = seen && !held && !over && !still && sets > 1;
  useEffect(() => { if (!run) return; const t = setInterval(() => setSet((s) => (s + 1) % sets), hold); return () => clearInterval(t); }, [run, sets, hold]);
  const ease = [0, 0, 0.2, 1] as const;
  return (
    <div ref={ref} className="@container w-full" onMouseEnter={() => setOver(true)} onMouseLeave={() => setOver(false)}>
      <div className="relative flex flex-col items-center gap-6 @4xl:flex-row"><p className="k-mono shrink-0 text-[var(--k-ink-2)]">Used by teams at</p>
        {/* All names, once, for screen readers. The moving copy is hidden from them. */}
        <ul className="sr-only">{MARKS.map(([n]) => <li key={n}>{n}</li>)}</ul>
        <div aria-hidden className="group/logos grid w-full flex-1 grid-cols-2 items-center gap-x-4 gap-y-3 text-[var(--k-ink-2)] @xl:grid-cols-5">
          {still ? MARKS.map((m) => <span key={m[0]} className="grid h-10 place-items-center"><Mark m={m} /></span>)
            : Array.from({ length: per }, (_, i) => { const m = MARKS[(set * per + i) % MARKS.length]; return <span key={i} className={cn("relative grid h-10 place-items-center", i === per - 1 && per % 2 && "hidden @xl:grid")}><AnimatePresence initial={false} mode="wait"><motion.span key={m[0]} initial={{ opacity: 0, scale: 0.8, filter: "blur(5px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, scale: 0.8, filter: "blur(5px)" }} transition={{ duration: 0.12, ease }}><Mark m={m} /></motion.span></AnimatePresence></span>; })}
        </div>
        {!still && sets > 1 && <button type="button" aria-label={held ? "Play logos" : "Pause logos"} onClick={() => setHeld(!held)} className="grid size-7 shrink-0 place-items-center rounded-md text-[var(--k-ink-3)] @max-4xl:absolute @max-4xl:-top-1 @max-4xl:right-0 hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)]">{held ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}</button>}
      </div>
    </div>
  );
}

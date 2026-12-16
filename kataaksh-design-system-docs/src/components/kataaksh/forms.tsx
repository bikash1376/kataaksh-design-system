import { useEffect, useId, useRef, useState, type DragEvent, type ReactNode } from "react";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { Placeholder } from "@tiptap/extensions";
import { motion } from "motion/react";
import type { DateRange } from "react-day-picker";
import { Bold, CalendarDays, ChevronDown, CircleAlert, Code, FileText, Heading2, Italic, List, ListOrdered, Plus, Quote, Trash2, Upload, X, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { Calendar } from "@/components/ui/calendar";
import { Checkbox } from "@/components/ui/checkbox";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarStack, Button, IconButton, STATUS, STATUS_ORDER, StatusIcon, type Person, type Status } from "./kit";
import { PEOPLE } from "./work";

const box = "rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] text-base sm:text-sm";
const ring = "outline-none focus-within:border-[var(--k-blue)] focus-within:ring-3 focus-within:ring-[#0091ff33]";
const Err = ({ id, children }: { id?: string; children: ReactNode }) => <p id={id} role="alert" className="mt-1.5 flex items-start gap-1.5 text-[13px] text-[var(--k-red-tx)]"><CircleAlert className="mt-0.5 size-3.5 shrink-0" />{children}</p>;

/* ── Multi-select ── */
export function MultiSelect({ people = Object.values(PEOPLE) }: { people?: Person[] }) {
  const [on, setOn] = useState<string[]>(["Meera Nair", "Ananya Rao"]);
  const picked = people.filter((p) => on.includes(p.name));
  return (
    <div className="w-full max-w-[280px]"><p id="ms-l" className="mb-1.5 text-sm font-medium">Watchers</p>
      <Popover>
        <PopoverTrigger render={<button type="button" aria-labelledby="ms-l ms-v" className={cn(box, "flex h-10 w-full items-center gap-2 px-3 text-left")} />}>
          {picked.length > 0 && <AvatarStack people={picked} size={22} />}<span id="ms-v" className="min-w-0 flex-1 truncate">{!picked.length ? <span className="text-[var(--k-ink-3)]">Nobody yet</span> : picked.length === 1 ? picked[0].name : `${picked.length} people`}</span><ChevronDown className="size-4 text-[var(--k-ink-3)]" />
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[280px] gap-0 rounded-xl p-0"><Command className="rounded-xl"><CommandInput placeholder="Find a person" /><CommandList><CommandEmpty>No one by that name</CommandEmpty><CommandGroup>
          {people.map((p) => <CommandItem key={p.name} value={p.name} onSelect={() => setOn(on.includes(p.name) ? on.filter((n) => n !== p.name) : [...on, p.name])} className="h-8 rounded-md [&>svg:last-child]:hidden"><Checkbox tabIndex={-1} aria-hidden checked={on.includes(p.name)} className="pointer-events-none" /><Avatar person={p} size={20} />{p.name}<span className="sr-only">{on.includes(p.name) ? ", selected" : ""}</span></CommandItem>)}
        </CommandGroup></CommandList></Command>
          {on.length > 0 && <div className="border-t p-1"><Button variant="ghost" size="sm" className="w-full" onClick={() => setOn([])}>Clear all</Button></div>}
        </PopoverContent>
      </Popover></div>
  );
}

/* ── Tag input ── */
export function TagInput({ label = "Labels", suggestions = ["launch", "checkout", "copy", "legal"] }: { label?: string; suggestions?: string[] }) {
  const [tags, setTags] = useState(["launch", "safari"]);
  const [v, setV] = useState("");
  const id = useId(), input = useRef<HTMLInputElement>(null);
  const add = (t: string) => { const n = t.trim().replace(/,$/, "").toLowerCase(); if (n && !tags.includes(n)) setTags([...tags, n]); setV(""); };
  const left = suggestions.filter((s) => !tags.includes(s));
  return (
    <div className="w-full max-w-[420px]"><label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      <div className={cn(box, ring, "flex min-h-10 flex-wrap items-center gap-1.5 p-1.5")} onClick={() => input.current?.focus()}>
        {tags.map((t) => <span key={t} className="inline-flex h-6 items-center gap-0.5 rounded-md bg-[var(--k-bg-mute)] pl-2 pr-0.5 text-[13px] font-medium">{t}<button type="button" aria-label={`Remove ${t}`} onClick={(e) => { e.stopPropagation(); setTags(tags.filter((x) => x !== t)); input.current?.focus(); }} className="grid size-5 place-items-center rounded hover:bg-[var(--k-bg-press)]"><X className="size-3" /></button></span>)}
        <input id={id} ref={input} value={v} onChange={(e) => (e.target.value.endsWith(",") ? add(e.target.value) : setV(e.target.value))} onBlur={() => add(v)}
          onKeyDown={(e) => { if (e.key === "Enter" && v) { e.preventDefault(); add(v); } if (e.key === "Backspace" && !v) setTags(tags.slice(0, -1)); }} placeholder={tags.length ? "" : "Type and press Enter"} className="h-6 min-w-24 flex-1 bg-transparent px-1 outline-none placeholder:text-[var(--k-ink-3)]" />
      </div>
      {left.length > 0 && <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[13px] text-[var(--k-ink-3)]">Used before{left.map((s) => <button key={s} type="button" onClick={() => add(s)} className="inline-flex h-6 items-center gap-1 rounded-md border border-dashed border-[var(--k-line-strong)] px-1.5 text-[var(--k-ink-2)] hover:bg-[var(--k-bg-soft)]"><Plus className="size-3" />{s}</button>)}</div>}
      <p className="sr-only" role="status">{tags.length} labels: {tags.join(", ")}</p>
    </div>
  );
}

/* ── Date range ── */
const fmt = (d?: Date) => d?.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
export function DateRangePicker() {
  const day = (n: number) => new Date(2026, 11, n);
  const [r, setR] = useState<DateRange | undefined>({ from: day(14), to: day(18) });
  const days = r?.from && r.to ? Math.round((+r.to - +r.from) / 864e5) + 1 : 0;
  const quick: [string, DateRange][] = [["This week", { from: day(14), to: day(20) }], ["Next week", { from: day(21), to: day(27) }], ["This month", { from: day(1), to: day(31) }]];
  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" size="lg" className="min-w-[230px] justify-start font-medium tabular-nums" />}><CalendarDays className="text-[var(--k-ink-2)]" />{r?.from ? `${fmt(r.from)} – ${fmt(r.to) ?? "pick an end"}` : "Any dates"}</PopoverTrigger>
      <PopoverContent align="start" className="w-auto max-w-[calc(100vw-32px)] gap-0 rounded-xl p-0">
        <div className="flex flex-wrap gap-1 border-b p-2">{quick.map(([l, v]) => <Button key={l} variant="ghost" size="sm" onClick={() => setR(v)}>{l}</Button>)}</div>
        <Calendar mode="range" selected={r} onSelect={setR} defaultMonth={day(1)} today={day(16)} />
        <div className="flex items-center justify-between border-t p-2 pl-3 text-[13px] text-[var(--k-ink-2)]"><span role="status">{days ? `${days} days` : "Pick an end date"}</span><Button variant="ghost" size="sm" onClick={() => setR(undefined)}>Clear</Button></div>
      </PopoverContent>
    </Popover>
  );
}

/* ── Number range ── */
export function RangeInput() {
  const [a, setA] = useState("2"), [b, setB] = useState("8");
  const bad = a !== "" && b !== "" && +a > +b;
  const cell = (l: string, v: string, set: (s: string) => void) => <label className={cn(box, ring, "flex h-10 flex-1 items-center gap-2 px-3", bad && "border-[var(--k-red-tx)]")}><span className="text-[var(--k-ink-3)]">{l}</span><input inputMode="numeric" value={v} aria-invalid={bad || undefined} aria-describedby={bad ? "rng-e" : undefined} onChange={(e) => set(e.target.value.replace(/\D/g, ""))} className="w-full min-w-0 bg-transparent tabular-nums outline-none" /><span className="text-[var(--k-ink-3)]">h</span></label>;
  return (
    <fieldset className="w-full max-w-[320px]"><legend className="mb-1.5 text-sm font-medium">Time estimate</legend><div className="flex gap-2">{cell("From", a, setA)}{cell("To", b, setB)}</div>
      {bad && <Err id="rng-e">"From" is larger than "To"</Err>}
      <div className="mt-2 flex flex-wrap gap-1.5">{([["Under 2h", "", "2"], ["2–8h", "2", "8"], ["Over a day", "8", ""]] as const).map(([l, x, y]) => <Button key={l} size="sm" variant={a === x && b === y ? "secondary" : "outline"} aria-pressed={a === x && b === y} onClick={() => { setA(x); setB(y); }}>{l}</Button>)}</div></fieldset>
  );
}

/* ── Six-digit code ── */
export function CodeInput({ length = 6, onDone }: { length?: number; onDone?: (code: string) => void }) {
  const [v, setV] = useState("");
  const [on, setOn] = useState(false);
  return (
    <div><label htmlFor="otp" className="mb-1.5 block text-sm font-medium">Code from your email</label>
      <div className="relative w-fit">
        {/* One real input over drawn boxes: paste, autofill and screen readers work without extra code */}
        <input id="otp" inputMode="numeric" autoComplete="one-time-code" maxLength={length} value={v} onFocus={() => setOn(true)} onBlur={() => setOn(false)} onChange={(e) => { const n = e.target.value.replace(/\D/g, "").slice(0, length); setV(n); if (n.length === length) onDone?.(n); }} className="absolute inset-0 z-10 w-full cursor-text opacity-0" />
        <div aria-hidden className="flex gap-2">{Array.from({ length }, (_, i) => <span key={i} className={cn(box, "grid h-12 w-10 place-items-center text-xl font-semibold tabular-nums transition-colors sm:text-xl", on && i === Math.min(v.length, length - 1) && "border-[var(--k-blue)] ring-3 ring-[#0091ff33]", i === 3 && "ml-2")}>{v[i] ?? ""}</span>)}</div>
      </div>
      <p role="status" className="mt-2 text-[13px] text-[var(--k-ink-2)]">{v.length === length ? "Checking the code" : "Type or paste six digits"}</p></div>
  );
}

/* ── File upload ── */
type Up = { name: string; size: number; state: "up" | "done" | "fail"; why?: string };
const size = (n: number) => (n > 1e6 ? `${+(n / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1e3))} KB`);
export function FileUpload({ max = 10e6 }: { max?: number }) {
  const [files, setFiles] = useState<Up[]>([{ name: "launch-brief.pdf", size: 820000, state: "done" }]);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null), timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const take = (list: FileList | null) => {
    const next = [...(list ?? [])].map((f): Up => (f.size > max ? { name: f.name, size: f.size, state: "fail", why: `Over ${size(max)}. Try a smaller file.` } : { name: f.name, size: f.size, state: "up" }));
    setFiles((x) => [...next, ...x.filter((o) => !next.some((n) => n.name === o.name))]);
    timers.current.push(window.setTimeout(() => setFiles((x) => x.map((f) => (f.state === "up" ? { ...f, state: "done" } : f))), 1500));
  };
  const drop = (e: DragEvent) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files); };
  return (
    <div className="w-full max-w-[440px]">
      <input ref={input} type="file" multiple className="sr-only" tabIndex={-1} aria-label="Choose files" onChange={(e) => { take(e.target.files); e.target.value = ""; }} />
      <button type="button" onClick={() => input.current?.click()} onDragOver={(e) => { e.preventDefault(); setOver(true); }} onDragLeave={() => setOver(false)} onDrop={drop} className={cn("flex w-full flex-col items-center rounded-xl border border-dashed border-[var(--k-ink-disabled)] px-6 py-8 text-center text-sm transition-colors hover:bg-[var(--k-bg-soft)]", over && "border-[var(--k-blue)] bg-[var(--k-blue-bg)]")}>
        <Upload className="mb-3 size-5 text-[var(--k-ink-2)]" /><span className="font-medium">{over ? "Drop to attach" : "Drop files here, or choose them"}</span><span className="mt-0.5 text-[13px] text-[var(--k-ink-3)]">Up to {size(max)} each</span></button>
      <ul className="mt-3 space-y-1" aria-live="polite">{files.map((f) => <li key={f.name} className="flex items-center gap-3 rounded-lg border px-3 py-2 text-sm"><FileText className="size-4 shrink-0 text-[var(--k-ink-2)]" /><div className="min-w-0 flex-1"><p className="truncate">{f.name}</p>{f.state === "fail" ? <p className="text-[13px] text-[var(--k-red-tx)]">{f.why}</p> : f.state === "up" ? <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--k-bg-mute)]"><motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1.5, ease: "linear" }} className="h-full origin-left bg-[var(--k-progress-fill)]" /><span className="sr-only">Uploading</span></div> : <p className="text-[13px] text-[var(--k-ink-3)]">{size(f.size)}</p>}</div><IconButton label={`Remove ${f.name}`} onClick={() => setFiles(files.filter((x) => x !== f))}><Trash2 /></IconButton></li>)}</ul>
    </div>
  );
}

/* ── Rich text ── */
export function RichText() {
  const ed = useEditor({
    immediatelyRender: true,
    extensions: [StarterKit.configure({ heading: { levels: [2, 3] } }), Placeholder.configure({ placeholder: "Write something" })],
    content: "<h2>Launch brief</h2><p>We ship <strong>pricing and checkout together</strong>. Support gets the notes two days early.</p><ul><li><p>Copy is in review</p></li><li><p>Legal has the terms</p></li></ul>",
    editorProps: { attributes: { class: "outline-none min-h-[170px] px-4 py-3", "aria-label": "Document", role: "textbox", "aria-multiline": "true" } },
  });
  const on = useEditorState({ editor: ed, selector: ({ editor: e }) => ({ h: e.isActive("heading", { level: 2 }), b: e.isActive("bold"), i: e.isActive("italic"), c: e.isActive("code"), ul: e.isActive("bulletList"), ol: e.isActive("orderedList"), q: e.isActive("blockquote") }) });
  const tools = [["Heading", Heading2, on.h, () => ed.chain().focus().toggleHeading({ level: 2 }).run()], ["Bold", Bold, on.b, () => ed.chain().focus().toggleBold().run()], ["Italic", Italic, on.i, () => ed.chain().focus().toggleItalic().run()], ["Code", Code, on.c, () => ed.chain().focus().toggleCode().run()], ["Bullet list", List, on.ul, () => ed.chain().focus().toggleBulletList().run()], ["Numbered list", ListOrdered, on.ol, () => ed.chain().focus().toggleOrderedList().run()], ["Quote", Quote, on.q, () => ed.chain().focus().toggleBlockquote().run()]] as const;
  return (
    <div className={cn("w-full overflow-hidden rounded-xl border bg-[var(--k-bg-raise)]", ring)}>
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap gap-0.5 border-b p-1.5">{tools.map(([l, I, a, run]) => <IconButton key={l} label={l} aria-pressed={a} onMouseDown={(e) => e.preventDefault()} onClick={run}><I /></IconButton>)}</div>
      <EditorContent editor={ed} className="k-doc" />
    </div>
  );
}

/* ── Automation rule, written as a sentence ── */
const ACTIONS = { assign: "assign it to", notify: "send a message to" } as const;
export function RuleBuilder() {
  const [s, setS] = useState<Status>("review"), [a, setA] = useState<keyof typeof ACTIONS>("assign"), [w, setW] = useState("Meera Nair");
  const trig = "inline-flex h-8! w-auto border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] font-medium";
  return (
    <div className="w-full max-w-[560px] rounded-xl border p-5">
      <p className="mb-4 flex items-center gap-2 text-sm font-semibold"><Zap className="size-4" />Automation</p>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5 text-[15px]">When a task moves to
        <span className="inline-flex items-center gap-0.5"><Select value={s} onValueChange={(v) => v && setS(v)}><SelectTrigger aria-label="Status" className={trig}><SelectValue>{(v: Status) => <span className="flex items-center gap-1.5"><StatusIcon status={v} />{STATUS[v].label}</span>}</SelectValue></SelectTrigger><SelectContent alignItemWithTrigger={false} className="min-w-40">{STATUS_ORDER.map((x) => <SelectItem key={x} value={x}>{STATUS[x].label}</SelectItem>)}</SelectContent></Select>,</span>
        <Select value={a} onValueChange={(v) => v && setA(v)}><SelectTrigger aria-label="Action" className={trig}><SelectValue>{(v: keyof typeof ACTIONS) => ACTIONS[v]}</SelectValue></SelectTrigger><SelectContent alignItemWithTrigger={false} className="min-w-48">{Object.entries(ACTIONS).map(([k, l]) => <SelectItem key={k} value={k}>{l}</SelectItem>)}</SelectContent></Select>
        <span className="inline-flex items-center gap-0.5"><Select value={w} onValueChange={(v) => v && setW(v)}><SelectTrigger aria-label="Person" className={trig}><SelectValue /></SelectTrigger><SelectContent alignItemWithTrigger={false} className="min-w-44">{Object.values(PEOPLE).filter((p) => !("agent" in p)).map((p) => <SelectItem key={p.name} value={p.name}>{p.name}</SelectItem>)}</SelectContent></Select>.</span></div>
      <p role="status" className="mt-4 border-t pt-3 text-[13px] text-[var(--k-ink-2)]">Would have run on 2 tasks this week.</p>
    </div>
  );
}

/* ── Option card ── */
export function OptionCards() {
  const [v, setV] = useState("team");
  const opts = [["private", "Private list", "Only you can open it until you share it."], ["team", "Team list", "Everyone in Website can open and edit it."], ["client", "Client list", "Guests see tasks, not comments."]];
  return (
    <div role="radiogroup" aria-label="Kind of list" className="grid w-full max-w-[460px] gap-2">{opts.map(([id, t, d]) => (
      <label key={id} className={cn("flex gap-3 rounded-xl border p-4 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[var(--k-blue)]", v === id ? "border-[var(--k-ink)] bg-[var(--k-bg-soft)]" : "hover:bg-[var(--k-bg-soft)]")}>
        <input type="radio" name="kind" value={id} checked={v === id} onChange={() => setV(id)} className="sr-only" />
        <span aria-hidden className={cn("mt-0.5 grid size-4 shrink-0 place-items-center rounded-full border", v === id ? "border-[var(--k-ink)] bg-[var(--k-ink)]" : "border-[var(--k-ink-faint)]")}>{v === id && <motion.span initial={{ scale: 0.4 }} animate={{ scale: 1 }} className="size-1.5 rounded-full bg-[var(--k-on-ink)]" />}</span>
        <span><span className="block font-semibold">{t}</span><span className="mt-0.5 block text-[var(--k-ink-2)]">{d}</span></span></label>))}</div>
  );
}

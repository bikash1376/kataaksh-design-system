import { useEffect, useId, useRef, useState } from "react";
import { EditorContent, Node, mergeAttributes, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { AnimatePresence, motion } from "motion/react";
import { toast } from "sonner";
import { BookOpen, Braces, ChevronDown, CircleHelp, Keyboard, LifeBuoy, Map, Megaphone, MessageSquare, Plus, RotateCcw, Trash2, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Button, IconButton } from "./kit";
import { Fold, Morph, Turn, useSize } from "./motion";
import { ChoicePills } from "./product";

const field = "w-full rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3 text-base outline-none focus:border-[var(--k-blue)] focus:ring-3 focus:ring-[#0091ff33] aria-invalid:border-[var(--k-red-tx)] sm:text-sm";

/* ── Message template: words with blanks that fill themselves ── */
const BLANKS: Record<string, string> = { "First name": "Jonas", "Task name": "Write the launch email", "Due date": "Thursday" };
const Blank = Node.create({
  name: "blank", group: "inline", inline: true, atom: true, selectable: true,
  addAttributes: () => ({ name: { default: "", parseHTML: (e: HTMLElement) => e.getAttribute("data-blank"), renderHTML: (a: { name?: string }) => ({ "data-blank": a.name }) } }),
  parseHTML: () => [{ tag: "span[data-blank]" }],
  renderHTML: ({ node, HTMLAttributes }) => ["span", mergeAttributes(HTMLAttributes, { class: "rounded bg-[var(--k-indigo-bg)] px-1 py-0.5 font-mono text-[13px] text-[var(--k-indigo-tx)]" }), node.attrs.name as string],
  renderText: ({ node }) => `{${node.attrs.name}}`,
});
export function MessageTemplate() {
  const [see, setSee] = useState(false), id = useId();
  const ed = useEditor({
    extensions: [StarterKit.configure({ heading: false, bulletList: false, orderedList: false, blockquote: false, codeBlock: false }), Blank],
    content: '<p>Hi <span data-blank="First name"></span>,</p><p><span data-blank="Task name"></span> is due on <span data-blank="Due date"></span>. Is anything in the way?</p>',
    editorProps: { attributes: { class: "outline-none min-h-[120px] px-4 py-3 [line-height:1.9]", "aria-labelledby": id, role: "textbox", "aria-multiline": "true" } },
  });
  const text = useEditorState({ editor: ed, selector: ({ editor }) => editor.getText({ blockSeparator: "\n" }) });
  const filled = text.replace(/\{([^}]+)\}/g, (m, k: string) => BLANKS[k] ?? m);
  return (
    <div className="w-full max-w-[560px]">
      <div className="mb-1.5 flex items-center justify-between"><span id={id} className="text-sm font-medium">Reminder</span><Button size="sm" variant="ghost" onClick={() => setSee(!see)}><Morph>{see ? "Edit" : "See it filled in"}</Morph></Button></div>
      <div className="overflow-hidden rounded-xl border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] text-[15px] focus-within:border-[var(--k-blue)] focus-within:ring-3 focus-within:ring-[#0091ff33]">
        {see ? <p className="min-h-[120px] whitespace-pre-line px-4 py-3 [line-height:1.9]">{filled}</p> : <EditorContent editor={ed} />}
        <div role="group" aria-label="Add a blank" className="flex flex-wrap items-center gap-1.5 border-t p-2">{Object.keys(BLANKS).map((b) => <Button key={b} size="sm" variant="secondary" disabled={see} title={see ? "Go back to editing first" : undefined} className="font-medium" onMouseDown={(e) => e.preventDefault()} onClick={() => ed.chain().focus().insertContent([{ type: "blank", attrs: { name: b } }, { type: "text", text: " " }]).run()}><Plus />{b}</Button>)}</div>
      </div>
      <p className="mt-1.5 text-[13px] text-[var(--k-ink-3)]">{see ? "Filled in for Jonas Dahl, as an example." : "Blanks fill in for each person when it is sent."}</p>
    </div>
  );
}

/* ── Generated form: drawn from a description of the settings ── */
type Spec = { key: string; label: string } & ({ type: "text" | "switch" } | { type: "number"; unit?: string } | { type: "choice"; options: string[] } | { type: "list"; add: string } | { type: "group"; fields: Spec[] });
type Json = string | number | boolean | string[] | { [k: string]: Json };
type Obj = { [k: string]: Json };
const FORM: Spec[] = [
  { key: "name", label: "Name", type: "text" }, { key: "days", label: "Remind before the due date", type: "number", unit: "days" }, { key: "channel", label: "Send by", type: "choice", options: ["Email", "Chat"] },
  { key: "quiet", label: "Quiet hours", type: "group", fields: [{ key: "on", label: "Hold messages at night", type: "switch" }, { key: "from", label: "From", type: "text" }, { key: "to", label: "Until", type: "text" }] },
  { key: "people", label: "Also tell", type: "list", add: "Add a person" },
];
const BASE: Obj = { name: "Due soon", days: 2, channel: "Email", quiet: { on: true, from: "20:00", to: "08:00" }, people: ["Meera Nair"] };
const same = (a: Json, b: Json) => JSON.stringify(a) === JSON.stringify(b);
const WANTS = { number: "a number, 0 or more", switch: "true or false", list: "a list of names", text: "text", choice: "text" };
const fits = (s: Spec, x: unknown) => s.type === "number" ? typeof x === "number" && x >= 0 : s.type === "switch" ? typeof x === "boolean" : s.type === "list" ? Array.isArray(x) && x.every((y) => typeof y === "string") : typeof x === "string";
/** Says what is wrong with typed JSON, or nothing. */
function problem(v: unknown, specs: Spec[], at = "The settings"): string | null {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return `${at} should be a group in { }.`;
  const o = v as Record<string, unknown>, extra = Object.keys(o).find((k) => !specs.some((s) => s.key === k));
  if (extra) return `"${extra}" isn't a setting here.`;
  for (const s of specs) {
    const x = o[s.key], n = `"${s.key}"`;
    if (x === undefined) return `${n} is missing.`;
    if (s.type === "group") { const p = problem(x, s.fields, n); if (p) return p; continue; }
    if (!fits(s, x)) return `${n} should be ${WANTS[s.type]}.`;
    if (s.type === "choice" && !s.options.includes(x as string)) return `${n} should be ${s.options.join(" or ")}.`;
  }
  return null;
}
const Origin = ({ changed, onReset, label }: { changed: boolean; onReset: () => void; label: string }) => changed
  ? <span className="flex items-center gap-1 text-[13px] text-[var(--k-indigo)]">Changed here<button type="button" aria-label={`Reset ${label}`} title="Reset" onClick={onReset} className="grid size-6 place-items-center rounded-md hover:bg-[var(--k-bg-mute)]"><RotateCcw className="size-3.5" /></button></span>
  : <span className="flex h-6 items-center text-[13px] text-[var(--k-ink-3)]">From the workspace</span>;
function Fields({ specs, value, base, onChange, id }: { specs: Spec[]; value: Obj; base: Obj; onChange: (v: Obj) => void; id: string }) {
  const [shut, setShut] = useState<string[]>([]);
  return (
    <div className="space-y-5">{specs.map((s) => {
      const v = value[s.key], b = base[s.key], set = (x: Json) => onChange({ ...value, [s.key]: x }), f = `${id}-${s.key}`, open = !shut.includes(s.key);
      if (s.type === "group") return (
        <section key={s.key} className="rounded-xl border"><button type="button" aria-expanded={open} onClick={() => setShut(open ? [...shut, s.key] : shut.filter((k) => k !== s.key))} className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-colors hover:bg-[var(--k-bg-hover)]">{s.label}<Turn on={open}><ChevronDown className="size-4" /></Turn></button>
          <Fold open={open}><div className="px-4 pb-4 pt-1"><Fields specs={s.fields} value={v as Obj} base={b as Obj} onChange={set} id={f} /></div></Fold></section>);
      const list = s.type === "list" ? (v as string[]) : [];
      return (
        <div key={s.key}>
          <div className="mb-1.5 flex items-center justify-between gap-3">{s.type === "list" ? <span id={f} className="text-sm font-medium">{s.label}</span> : <label id={`${f}-l`} htmlFor={f} className="text-sm font-medium">{s.label}</label>}<Origin changed={!same(v, b)} label={s.label} onReset={() => set(b)} /></div>
          {s.type === "switch" && <Switch id={f} aria-labelledby={`${f}-l`} checked={v as boolean} onCheckedChange={set} />}
          {s.type === "choice" && <Select value={v as string} onValueChange={(x) => x && set(x)}><SelectTrigger id={f} aria-labelledby={`${f}-l`} className="h-9 w-full rounded-lg border-[var(--k-line-strong)] bg-[var(--k-bg-raise)]"><SelectValue /></SelectTrigger><SelectContent>{s.options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent></Select>}
          {s.type === "number" && <span className="flex items-center gap-2 text-sm text-[var(--k-ink-2)]"><input id={f} type="number" min={0} value={v as number} onChange={(e) => set(Math.max(0, e.target.valueAsNumber || 0))} className={cn(field, "h-9 w-24 tabular-nums")} />{s.unit}</span>}
          {s.type === "text" && <input id={f} value={v as string} onChange={(e) => set(e.target.value)} className={cn(field, "h-9")} />}
          {s.type === "list" && <div role="group" aria-labelledby={f} className="space-y-2">{list.map((x, i) => <div key={i} className="flex items-center gap-1.5"><input aria-label={`${s.label} ${i + 1}`} value={x} onChange={(e) => set(list.map((y, j) => (j === i ? e.target.value : y)))} className={cn(field, "h-9")} /><IconButton label={`Remove ${x || `row ${i + 1}`}`} size={32} onClick={() => set(list.filter((_, j) => j !== i))}><Trash2 /></IconButton></div>)}<Button size="sm" variant="ghost" className="-ml-2" onClick={() => set([...list, ""])}><Plus />{s.add}</Button></div>}
        </div>);
    })}</div>
  );
}
export function GeneratedForm() {
  const [v, setV] = useState(BASE), [raw, setRaw] = useState<string | null>(null), [err, setErr] = useState<string | null>(null), id = useId();
  const type = (t: string) => { setRaw(t); try { const x = JSON.parse(t), p = problem(x, FORM); setErr(p); if (!p) setV(x); } catch { setErr("This isn't valid JSON yet. Look for a missing comma or quote."); } };
  return (
    <div className="w-full max-w-[480px] text-sm">
      <div className="mb-5 flex items-center justify-between"><h3 className="text-[15px] font-semibold">Reminder settings</h3><Button size="sm" variant="ghost" disabled={!!err} title={err ? "Fix the JSON first" : undefined} onClick={() => setRaw(raw === null ? JSON.stringify(v, null, 2) : null)}><Braces /><Morph>{raw === null ? "Edit as JSON" : "Back to the form"}</Morph></Button></div>
      {raw === null ? <Fields specs={FORM} value={v} base={BASE} onChange={setV} id={id} />
        : <><textarea aria-label="Settings as JSON" aria-invalid={!!err} aria-describedby={`${id}-e`} spellCheck={false} rows={16} value={raw} onChange={(e) => type(e.target.value)} className={cn(field, "py-2.5 font-mono leading-relaxed sm:text-[13px]")} /><p id={`${id}-e`} role="status" className={cn("mt-1.5 text-[13px]", err ? "text-[var(--k-red-tx)]" : "text-[var(--k-ink-3)]")}>{err ?? "Valid. The form uses these values."}</p></>}
    </div>
  );
}

/* ── Draft restored ── */
export function DraftRestored() {
  const [v, setV] = useState("Ask legal about the refund line, and tell Jonas the launch email waits on it."), [note, setNote] = useState(true), [gone, setGone] = useState<string | null>(null);
  return (
    <div className="w-full max-w-[420px] text-sm">
      <Fold open={note}><div className="pb-3"><div className="flex items-center justify-between gap-3 rounded-lg bg-[var(--k-blue-bg)] py-1.5 pl-3 pr-1.5"><p role="status">Your draft from yesterday is back.</p><span className="flex shrink-0 items-center"><Button size="sm" variant="ghost" onClick={() => { setGone(v); setV(""); setNote(false); }}>Start over</Button><IconButton label="Close" onClick={() => setNote(false)}><X /></IconButton></span></div></div></Fold>
      <label htmlFor="draft" className="mb-1.5 block font-medium">Comment</label><textarea id="draft" rows={3} value={v} onChange={(e) => { setV(e.target.value); setGone(null); }} className={cn(field, "py-2")} />
      <div className="mt-1 flex h-7 items-center justify-between text-[13px] text-[var(--k-ink-3)]"><Morph>{v ? "Draft saved" : "Empty"}</Morph>{gone && <Button size="sm" variant="ghost" onClick={() => { setV(gone); setGone(null); }}>Bring it back</Button>}</div>
    </div>
  );
}

/* ── Funnel table ── */
const STEPS: [string, number][] = [["Reported", 48], ["Confirmed", 36], ["Fixed", 27], ["Released", 18]];
export function FunnelTable() {
  const size = useSize(0.6), th = "pb-2 text-[13px] font-medium text-[var(--k-ink-2)]", keep = STEPS.map(([, c], i) => (i ? c / STEPS[i - 1][1] : 1)), worst = keep.indexOf(Math.min(...keep));
  return (
    <div className="w-full max-w-[620px]">
      <table className="w-full text-sm"><caption className="mb-4 text-left text-[15px] font-semibold">Bug reports this month</caption>
        <thead><tr><th scope="col" className={cn(th, "text-left")}>Step</th><td aria-hidden className="hidden w-[44%] sm:table-cell" /><th scope="col" className={cn(th, "text-right")}>Reports</th><th scope="col" className={cn(th, "text-right")}>Went on</th></tr></thead>
        <tbody>{STEPS.map(([n, c], i) => <tr key={n} className="border-t border-[var(--k-line-soft)]"><th scope="row" className="py-3 pr-4 text-left font-medium">{n}</th><td aria-hidden className="hidden sm:table-cell"><div className="h-5 overflow-hidden rounded-[4px] bg-[var(--k-bg-soft)]"><motion.div initial={{ width: 0 }} whileInView={{ width: `${(c / STEPS[0][1]) * 100}%` }} viewport={{ once: true }} transition={{ ...size, delay: size.duration && i * 0.06 }} className="h-full rounded-[4px] bg-[var(--k-indigo)]" /></div></td><td className="py-3 text-right tabular-nums">{c}</td><td className={cn("py-3 pl-4 text-right tabular-nums", i === worst ? "font-semibold" : "text-[var(--k-ink-2)]")}>{i ? `${Math.round(keep[i] * 100)}%` : <span className="sr-only">First step</span>}</td></tr>)}</tbody></table>
      <p className="mt-3 text-[13px] text-[var(--k-ink-2)]">Most are lost between {STEPS[worst - 1][0].toLowerCase()} and {STEPS[worst][0].toLowerCase()}: {STEPS[worst - 1][1] - STEPS[worst][1]} fixes are waiting to go out.</p>
    </div>
  );
}

/* ── Help menu ── */
export function HelpMenu() {
  const [fresh, setFresh] = useState(["What's new", "Guides"]);
  const row = (n: string, I: typeof Map, hint?: string) => <DropdownMenuItem key={n} className="h-9 rounded-lg" onClick={() => { setFresh(fresh.filter((x) => x !== n)); toast(`${n} opened`); }}><I />{n}{fresh.includes(n) && <span className="ml-auto size-2 rounded-full bg-[var(--k-count)]"><span className="sr-only">new</span></span>}{hint && <kbd className="ml-auto font-sans text-[13px] text-[var(--k-ink-3)]">{hint}</kbd>}</DropdownMenuItem>;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={fresh.length ? `Help, ${fresh.length} new` : "Help"} className="relative grid size-9 place-items-center rounded-full border bg-[var(--k-bg-raise)] text-[var(--k-ink-2)] transition-colors hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)] aria-expanded:bg-[var(--k-bg-mute)]"><CircleHelp className="size-5" /><AnimatePresence>{fresh.length > 0 && <motion.span exit={{ scale: 0 }} className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full bg-[var(--k-count)] ring-2 ring-[var(--k-bg)]" />}</AnimatePresence></DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-60 rounded-xl p-1.5">{row("What's new", Megaphone)}{row("Guides", BookOpen)}{row("Show me around", Map)}{row("Keyboard shortcuts", Keyboard, "?")}<DropdownMenuSeparator />{row("Send feedback", MessageSquare)}{row("Contact support", LifeBuoy)}</DropdownMenuContent>
    </DropdownMenu>
  );
}

/* ── Feedback panel: docked, and the page stays usable ── */
const ASK: Record<string, string> = { Problem: "What went wrong?", Idea: "What would help?", Question: "What do you want to know?" };
export function FeedbackPanel() {
  const [on, setOn] = useState(true), [kind, setKind] = useState(["Problem"]), [text, setText] = useState(""), [page, setPage] = useState(true), [sent, setSent] = useState(false), [err, setErr] = useState(false);
  const trig = useRef<HTMLSpanElement>(null), box = useRef<HTMLTextAreaElement>(null), used = useRef(false);
  useEffect(() => { if (used.current) (on ? box.current : trig.current?.querySelector("button"))?.focus(); }, [on]);
  const show = (v: boolean) => { used.current = true; setOn(v); if (v) { setSent(false); setErr(false); } };
  return (
    <div className="relative flex min-h-[500px] w-full items-end"><span ref={trig}><Button variant="outline" tabIndex={on ? -1 : 0} onClick={() => show(true)}><MessageSquare />Feedback</Button></span>
      <AnimatePresence initial={false}>{on && <motion.section role="dialog" aria-label="Send feedback" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.2 }} onKeyDown={(e) => e.key === "Escape" && show(false)} className="absolute bottom-0 left-0 w-full max-w-[380px] rounded-[20px] bg-[var(--k-bg-raise)] p-5 text-sm shadow-[var(--k-shadow-pop)]">
        <div className="mb-4 flex items-center justify-between"><h3 className="text-lg font-[650] tracking-[-.02em]">Send feedback</h3><IconButton label="Close" onClick={() => show(false)}><X /></IconButton></div>
        {sent ? <div role="status" className="py-8 text-center"><p className="font-semibold">Thank you, we have it</p><p className="mt-1 text-[var(--k-ink-2)]">We reply by email if we need to know more.</p><Button variant="outline" className="mt-5" onClick={() => setSent(false)}>Send another</Button></div>
          : <form noValidate onSubmit={(e) => { e.preventDefault(); if (!text.trim()) { setErr(true); box.current?.focus(); return; } setSent(true); setText(""); setErr(false); }}>
            <ChoicePills name="fb" label="What is it about?" options={Object.keys(ASK)} value={kind} onChange={setKind} />
            <label htmlFor="fb-t" className="mb-1.5 mt-4 block font-medium">{ASK[kind[0]]}</label><textarea ref={box} id="fb-t" rows={5} value={text} aria-invalid={err} aria-describedby={err ? "fb-e" : undefined} onChange={(e) => { setText(e.target.value); setErr(false); }} className={cn(field, "resize-none py-2")} />{err && <p id="fb-e" className="mt-1 text-[13px] text-[var(--k-red-tx)]">Write a few words first.</p>}
            <div className="my-4 flex items-center justify-between gap-3"><label id="fb-l" htmlFor="fb-p">Include the page I'm on</label><Switch id="fb-p" aria-labelledby="fb-l" checked={page} onCheckedChange={setPage} /></div><Button type="submit" size="lg" className="w-full">Send</Button></form>}
      </motion.section>}</AnimatePresence>
    </div>
  );
}

/* ── Risky action: shows the effect, then asks for a little effort ── */
const RISK = {
  name: { open: "Delete a list", title: "Delete Spring launch?", text: "It can be brought back for 30 days. After that it is gone.", effects: [["Tasks", "24 deleted"], ["People who lose it", "5"], ["Automations", "2 stop running"]], keep: "Keep it", go: "Delete list", help: "The name has to match" },
  reason: { open: "Reopen a closed month", title: "Reopen March?", text: "Meera closed the month on 2 April.", effects: [["Reports", "3 go back to draft"], ["People who are told", "Meera, Jonas"]], keep: "Keep it closed", go: "Reopen March", help: "A few words are enough" },
};
export function RiskyAction({ kind }: { kind: keyof typeof RISK }) {
  const [open, setOpen] = useState(false), [v, setV] = useState(""), id = useId(), r = RISK[kind], byName = kind === "name", ok = byName ? v.trim().toLowerCase() === "spring launch" : v.trim().length >= 3;
  const toggle = (o: boolean) => { setOpen(o); if (o) setV(""); };
  return (
    <Dialog open={open} onOpenChange={toggle}><DialogTrigger render={<Button variant="outline" />}>{r.open}</DialogTrigger>
      <DialogContent className="gap-0 rounded-[20px] p-6 sm:max-w-[440px]"><DialogTitle className="pr-8 text-lg font-[650] tracking-[-.02em]">{r.title}</DialogTitle><DialogDescription className="mt-1.5 text-sm text-[var(--k-ink-2)]">{r.text}</DialogDescription>
        <dl className="my-5 divide-y divide-[var(--k-line-soft)] rounded-xl bg-[var(--k-bg-soft)] px-4 text-sm">{r.effects.map(([a, b]) => <div key={a} className="flex justify-between gap-4 py-2.5"><dt className="text-[var(--k-ink-2)]">{a}</dt><dd className="font-medium">{b}</dd></div>)}</dl>
        <form onSubmit={(e) => { e.preventDefault(); if (!ok) return; toggle(false); if (byName) toast("Spring launch deleted", { action: { label: "Undo", onClick: () => toast("Spring launch is back") } }); else toast("March is open again"); }}>
          <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{byName ? "Type Spring launch to confirm" : "Why? This goes in the log."}</label><input id={id} autoComplete="off" value={v} onChange={(e) => setV(e.target.value)} aria-describedby={`${id}-h`} className={cn(field, "h-10")} /><p id={`${id}-h`} className="mt-1.5 text-[13px] text-[var(--k-ink-3)]">{r.help}</p>
          <div className="mt-5 flex items-center justify-end gap-2"><Button variant="ghost" size="lg" onClick={() => toggle(false)}>{r.keep}</Button><Button type="submit" size="lg" variant={byName ? "danger" : "primary"} disabled={!ok}>{r.go}</Button></div></form>
      </DialogContent></Dialog>
  );
}

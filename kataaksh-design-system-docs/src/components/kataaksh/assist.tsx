import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { toast } from "sonner";
import { ArrowDown, ArrowRight, ArrowUp, Check, Download, ExternalLink, Mic, Paperclip, Plus, ShieldAlert, Square, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Sheet, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AiMark, Button, Count, IconButton, StatusPill, Tag } from "./kit";
import { FloatIn, Morph, useSize } from "./motion";
import { TASKS } from "./work";

/* ── Composer: page context you can remove, files, and speaking instead of typing ── */
const SAID = "Move everything that waits on legal to Monday".split(" ");
/** Bars that follow the voice. Here the levels are made up, because the preview never opens the microphone. */
const Bars = () => { const still = useReducedMotion(); return <span aria-hidden className="flex h-5 items-center gap-[3px]">{[0.5, 0.9, 0.6, 1, 0.7, 0.4, 0.8].map((h, i) => <motion.span key={i} animate={still ? { height: 10 } : { height: [4, 20 * h, 6, 14 * h, 4] }} transition={still ? { duration: 0 } : { duration: 1.1, repeat: Infinity, delay: i * 0.07, ease: "easeInOut" }} className="w-[3px] rounded-full bg-[var(--k-ink)]" />)}</span>; };
const Off = ({ label, go }: { label: string; go: () => void }) => <button type="button" aria-label={label} onClick={go} className="grid size-5 shrink-0 place-items-center rounded hover:bg-[var(--k-bg-press)] hover:text-[var(--k-ink)]"><X className="size-3" /></button>;
export function PromptInput({ onSend, busy, onStop, framed }: { onSend: (t: string) => void; busy?: boolean; onStop?: () => void; framed?: boolean }) {
  const [v, setV] = useState(""), [page, setPage] = useState(true), [files, setFiles] = useState<string[]>([]), [allowed, setAllowed] = useState(false), [ask, setAsk] = useState(false), [on, setOn] = useState(false);
  const pick = useRef<HTMLInputElement>(null), box = useRef<HTMLTextAreaElement>(null), base = useRef("");
  const send = () => { if (v.trim() && !busy) { setOn(false); onSend(v.trim()); setV(""); setFiles([]); } };
  useEffect(() => {
    if (!on) return;
    let n = 0;
    const t = setInterval(() => { n++; setV((base.current + " " + SAID.slice(0, n).join(" ")).trim()); if (n >= SAID.length) { setOn(false); box.current?.focus(); } }, 280);
    return () => clearInterval(t);
  }, [on]);
  const speak = () => { base.current = v; setAsk(false); setAllowed(true); setOn(true); };
  const chip = "inline-flex h-7 max-w-[180px] items-center gap-1 rounded-md bg-[var(--k-bg-mute)] pl-2 pr-1 text-[13px] text-[var(--k-ink-2)]";
  const inner = (
    <div className="w-full rounded-[15px] border-[1.5px] border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] p-2 transition-shadow focus-within:border-transparent focus-within:shadow-[var(--k-shadow-card)] focus-within:[background:linear-gradient(var(--k-bg-raise),var(--k-bg-raise))_padding-box,var(--k-grad-glance)_border-box]">
      {files.length > 0 && <div className="mb-1 flex flex-wrap gap-1.5">{files.map((f) => <span key={f} className={chip}><span className="truncate">{f}</span><Off label={`Remove ${f}`} go={() => setFiles(files.filter((x) => x !== f))} /></span>)}</div>}
      <textarea ref={box} rows={2} aria-label="Ask Kataaksh" placeholder="Ask about your work" value={v} readOnly={on} onChange={(e) => setV(e.target.value)} onKeyDown={(e) => { if (e.key === "Escape" && on) setOn(false); if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); send(); } }} className="block max-h-40 w-full resize-none bg-transparent px-2 pt-1 text-base outline-none [field-sizing:content] placeholder:text-[var(--k-ink-3)]" />
      <div className="mt-1 flex items-center gap-1">
        <input ref={pick} type="file" multiple hidden onChange={(e) => { const add = [...(e.target.files ?? [])].map((f) => f.name); e.target.value = ""; const all = [...new Set([...files, ...add])]; setFiles(all.slice(0, 3)); if (all.length > 3) toast("Three files at most"); }} />
        <IconButton label="Attach a file" size={32} onClick={() => pick.current?.click()}><Paperclip /></IconButton>
        {page ? <span className={chip}><span className="truncate"><span className="sr-only">Looking at </span>Spring launch</span><Off label="Stop looking at Spring launch" go={() => setPage(false)} /></span> : <Button size="sm" variant="ghost" onClick={() => setPage(true)} className="font-medium text-[var(--k-ink-2)]"><Plus />This page</Button>}
        <span className="ml-auto flex items-center gap-1.5">
          {on && <><span role="status" className="sr-only">Listening</span><Bars /></>}
          {on ? <IconButton label="Stop listening" size={32} onClick={() => setOn(false)}><Square className="fill-current" /></IconButton>
            : allowed ? <IconButton label="Speak" size={32} onClick={speak}><Mic /></IconButton>
            : <Popover open={ask} onOpenChange={setAsk}><PopoverTrigger aria-label="Speak" className="grid size-8 place-items-center rounded-lg text-[var(--k-ink-2)] transition-colors hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)]"><Mic className="size-4" /></PopoverTrigger><PopoverContent align="end" className="w-64 gap-2 rounded-xl p-3 text-sm"><p className="font-semibold">Speak instead of typing?</p><p className="text-[13px] text-[var(--k-ink-2)]">We turn your voice into text. The recording isn't kept.</p><div className="mt-1 flex justify-end gap-1.5"><Button size="sm" variant="ghost" onClick={() => setAsk(false)}>Not now</Button><Button size="sm" onClick={speak}>Use microphone</Button></div></PopoverContent></Popover>}
          <button type="button" aria-label={busy ? "Stop" : "Send"} disabled={!busy && !v.trim()} onClick={busy ? onStop : send} className="grid size-8 place-items-center rounded-lg bg-[var(--k-ink)] text-[var(--k-on-ink)] transition-opacity disabled:opacity-30">{busy ? <Square className="size-3.5 fill-current" /> : <ArrowUp className="size-4" />}</button>
        </span>
      </div>
    </div>
  );
  return framed ? <div className="w-full rounded-[21px] p-1.5" style={{ background: "var(--k-grad-frame)" }}>{inner}</div> : inner;
}

/* ── Chat panel: docked beside the work ── */
type Line = [who: "me" | "ai", text: string];
const START: Line[] = [["me", "What changed since Friday?"], ["ai", "Two tasks moved to review: pricing page copy and the icon set. One is new: legal sign-off on the terms, now blocked."], ["me", "Who is waiting on legal?"], ["ai", "Jonas. The launch email can't go out until the refund line is agreed."], ["me", "When does legal answer?"], ["ai", "They said Thursday. Meera asked again this morning."]];
const LATER = ["Legal replied. The refund line is fine.", "Jonas has started on the launch email.", "The pricing copy is ready to publish."];
const TABS = ["Chat", "Updates"] as const;
export function ChatPanel() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("Chat"), [log, setLog] = useState(START), [unseen, setUnseen] = useState(0), [away, setAway] = useState(false), [news, setNews] = useState(2);
  const list = useRef<HTMLDivElement>(null), stick = useRef(true), n = useRef(0), still = useReducedMotion();
  const down = (smooth = true) => list.current?.scrollTo({ top: list.current.scrollHeight, behavior: smooth && !still ? "smooth" : "auto" });
  useEffect(() => { if (tab === "Chat" && stick.current) down(log !== START); }, [log, tab]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => { document.fonts.ready.then(() => { if (stick.current) down(false); }); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  const add = (who: Line[0], text: string) => { if (who === "me") stick.current = true; setLog((l) => [...l, [who, text]]); if (!stick.current) setUnseen((u) => u + 1); };
  const go = (t: (typeof TABS)[number]) => { setTab(t); setAway(false); if (t === "Updates") setNews(0); };
  return (
    <div className="flex w-full max-w-[380px] flex-col gap-3">
      <section aria-label="Ask Kataaksh" className="flex h-[480px] flex-col overflow-hidden rounded-xl border bg-[var(--k-bg)] text-sm">
        <header className="flex h-11 shrink-0 items-center gap-1 border-b px-2">
          <div role="tablist" aria-label="Panel" className="flex gap-0.5">{TABS.map((t) => <button key={t} role="tab" type="button" id={`cp-${t}`} aria-selected={tab === t} aria-controls="cp-body" tabIndex={tab === t ? 0 : -1} onKeyDown={(e) => { if (e.key === "ArrowLeft" || e.key === "ArrowRight") { const o = tab === "Chat" ? "Updates" : "Chat"; go(o); document.getElementById(`cp-${o}`)?.focus(); } }} onClick={() => go(t)} className={cn("flex h-7 items-center gap-1.5 rounded-lg px-2.5 font-medium transition-colors", tab === t ? "bg-[var(--k-bg-mute)]" : "text-[var(--k-ink-2)] hover:text-[var(--k-ink)]")}>{t}{t === "Updates" && <Count n={news} label="new" />}</button>)}</div>
          <span className="ml-auto"><IconButton label="New chat" onClick={() => { stick.current = true; setUnseen(0); go("Chat"); setLog([]); }}><Plus /></IconButton></span>
        </header>
        <div id="cp-body" role="tabpanel" aria-labelledby={`cp-${tab}`} className="flex min-h-0 flex-1 flex-col">
          {tab === "Updates" ? <FloatIn id={tab}><ul className="divide-y divide-[var(--k-line-soft)] px-4">{[["Scout sorted 3 new tasks", "9:40"], ["Legal sign-off is now blocked", "8:15"]].map(([a, b]) => <li key={a} className="flex justify-between gap-4 py-3"><span>{a}</span><span className="text-[13px] text-[var(--k-ink-3)]">{b}</span></li>)}</ul></FloatIn> : <>
            <div className="relative min-h-0 flex-1">
              <div ref={list} role="log" aria-label="Messages" tabIndex={0} onScroll={(e) => { const d = e.currentTarget, end = d.scrollHeight - d.scrollTop - d.clientHeight < 32; stick.current = end; setAway(!end); if (end) setUnseen(0); }} className="h-full space-y-4 overflow-y-auto p-4 leading-relaxed [scrollbar-width:thin]">
                {log.length === 0 && <div className="grid gap-2"><p className="text-[var(--k-ink-2)]">Try one of these</p>{["What's due this week?", "What is stuck?"].map((q) => <Button key={q} variant="outline" className="justify-start font-medium" onClick={() => add("me", q)}>{q}</Button>)}</div>}
                {log.map(([who, text], i) => who === "me" ? <p key={i} className="ml-auto w-fit max-w-[85%] rounded-xl bg-[var(--k-bg-soft)] px-3 py-2">{text}</p> : <div key={i} className="flex gap-2"><AiMark className="mt-0.5 size-4" /><p className="min-w-0 flex-1">{text}</p></div>)}
              </div>
              <AnimatePresence>{away && <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} transition={{ duration: 0.15 }} className="pointer-events-none absolute inset-x-0 bottom-2 grid place-items-center"><button type="button" onClick={() => down()} className="pointer-events-auto flex h-8 items-center gap-1.5 rounded-full bg-[var(--k-bg-raise)] px-3 text-[13px] font-medium shadow-[var(--k-shadow-pop)] transition-colors hover:bg-[var(--k-bg-mute)]"><ArrowDown className="size-3.5" /><Morph>{unseen ? `${unseen} new` : "Latest"}</Morph></button></motion.div>}</AnimatePresence>
            </div>
            <div className="shrink-0 p-2"><PromptInput onSend={(t) => add("me", t)} /></div></>}
        </div>
      </section>
      <Button variant="outline" className="self-start" onClick={() => { setTab("Chat"); add("ai", LATER[n.current++ % LATER.length]); }}>Add a reply</Button>
    </div>
  );
}

/* ── Result cards: what an answer can carry ── */
export const ResultCard = ({ title, meta, children, actions }: { title: ReactNode; meta?: ReactNode; children?: ReactNode; actions?: ReactNode }) => (
  <section className="w-full min-w-0 overflow-hidden rounded-xl border bg-[var(--k-bg)] text-sm">
    <header className="flex items-center justify-between gap-3 px-4 pt-3"><h3 className="font-semibold">{title}</h3>{meta && <span className="shrink-0 text-[13px] text-[var(--k-ink-3)]">{meta}</span>}</header>
    <div className="px-4 pb-3 pt-2">{children}</div>{actions && <footer className="flex items-center justify-end gap-1.5 border-t px-3 py-2">{actions}</footer>}
  </section>
);
/** Quotes every cell, and stops a spreadsheet from running a cell that starts like a formula. */
const csv = (rows: (string | number)[][]) => rows.map((r) => r.map((c) => { const s = typeof c === "string" && /^[=+\-@\t]/.test(c) ? `'${c}` : String(c); return `"${s.replace(/"/g, '""')}"`; }).join(",")).join("\r\n");
const LOAD: (string | number)[][] = [["Person", "Open tasks", "Late"], ["Meera Nair", 6, 1], ["Kabir Shah", 4, 0], ["Jonas Dahl", 3, 0]];
const saveCsv = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["﻿" + csv(LOAD)], { type: "text/csv" })); a.download = "open-tasks.csv"; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000); };
const TableCard = () => (
  <ResultCard title="Open tasks by person" meta="3 people" actions={<Button size="sm" variant="ghost" onClick={saveCsv}><Download />Download CSV</Button>}>
    <table className="w-full"><thead><tr>{LOAD[0].map((h, i) => <th key={h} scope="col" className={cn("pb-1.5 text-[13px] font-medium text-[var(--k-ink-2)]", i ? "text-right" : "text-left")}>{h}</th>)}</tr></thead><tbody>{LOAD.slice(1).map((r) => <tr key={r[0]} className="border-t border-[var(--k-line-soft)]">{r.map((c, i) => i ? <td key={i} className="py-2 text-right tabular-nums">{c}</td> : <th key={i} scope="row" className="py-2 text-left font-medium">{c}</th>)}</tr>)}</tbody></table>
  </ResultCard>
);
function ImpactCard() {
  const [s, setS] = useState<"ask" | "done" | "no">("ask");
  return (
    <ResultCard title={<Morph>{s === "done" ? "Three dates moved" : s === "no" ? "Nothing was changed" : "This will move three dates"}</Morph>} actions={s === "ask" ? <><Button size="sm" variant="ghost" onClick={() => setS("no")}>Leave them</Button><Button size="sm" onClick={() => setS("done")}>Move 3 dates</Button></> : <Button size="sm" variant="ghost" onClick={() => setS("ask")}>{s === "done" ? "Undo" : "Show it again"}</Button>}>
      <ul className="space-y-2">{[["Write the launch email", "Thu", "Mon"], ["Pricing page copy", "Fri", "Tue"], ["Icon set for the app grid", "Fri", "Tue"]].map(([n, a, b]) => <li key={n} className="flex items-center gap-2"><span className="min-w-0 flex-1 truncate">{n}</span><span className="text-[var(--k-ink-3)]">{a}</span><span className="sr-only">to</span><ArrowRight aria-hidden className="size-3.5 text-[var(--k-ink-3)]" /><span className="font-medium">{b}</span></li>)}</ul>
    </ResultCard>
  );
}
function JobCard() {
  const [n, setN] = useState(96), [on, setOn] = useState(true), size = useSize(0.4), done = n >= 240;
  useEffect(() => { if (!on || done) return; const t = setTimeout(() => setN((x) => Math.min(240, x + 16)), 700); return () => clearTimeout(t); }, [n, on, done]);
  return (
    <ResultCard title={<Morph>{done ? "Import finished" : on ? "Importing tasks" : "Import stopped"}</Morph>} meta={<Morph>{`${n} of 240`}</Morph>} actions={done || !on ? <Button size="sm" variant="ghost" onClick={() => { if (done) setN(0); setOn(true); }}>{done ? "Run it again" : "Continue"}</Button> : <Button size="sm" variant="ghost" onClick={() => setOn(false)}>Stop</Button>}>
      <div role="progressbar" aria-label="Import" aria-valuenow={n} aria-valuemin={0} aria-valuemax={240} className="h-1.5 overflow-hidden rounded-full bg-[var(--k-bg-mute)]"><motion.div initial={false} animate={{ width: `${(n / 240) * 100}%` }} transition={size} className={cn("h-full rounded-full", done ? "bg-[var(--k-done-fill)]" : "bg-[var(--k-progress-fill)]")} /></div>
      <p className="mt-2 text-[13px] text-[var(--k-ink-2)]">{done ? "All of them are in Spring launch." : on ? "You can close this. We'll tell you when it ends." : "The tasks already imported stay."}</p>
    </ResultCard>
  );
}
export function ResultCards() {
  const t = TASKS[4], [asked, setAsked] = useState(false);
  const cards: [string, ReactNode][] = [
    ["One record", <ResultCard title={t.name} meta={t.due} actions={<Button size="sm" variant="ghost" onClick={() => toast(`${t.name} opened`)}>Open<ExternalLink /></Button>}><div className="flex flex-wrap items-center gap-2"><StatusPill status={t.status} size="sm" /><Tag hue={t.hue}>{t.tag}</Tag><span className="text-[var(--k-ink-2)]">{t.who.name}</span></div></ResultCard>],
    ["A table", <TableCard />], ["What would change", <ImpactCard />], ["Work in the background", <JobCard />],
    ["Not allowed", <ResultCard title={<span className="flex items-center gap-2"><ShieldAlert className="size-4 text-[var(--k-amber-tx)]" />Scout can't delete lists</span>} actions={<Button size="sm" variant="outline" disabled={asked} onClick={() => setAsked(true)}><Morph>{asked ? "Meera was asked" : "Ask Meera"}</Morph></Button>}><p className="text-[var(--k-ink-2)]">Only admins can. Meera Nair is one.</p></ResultCard>],
    ["Finished", <ResultCard title={<span className="flex items-center gap-2"><Check className="size-4 text-[var(--k-green-tx)]" />Two tasks created</span>} actions={<Button size="sm" variant="ghost" onClick={() => toast("Two tasks removed")}>Undo</Button>}><ul className="space-y-1.5"><li>Ask legal about the refund line</li><li>Send the press list</li></ul></ResultCard>],
  ];
  return <div className="grid w-full items-start gap-x-4 gap-y-6 md:grid-cols-2">{cards.map(([n, el]) => <div key={n} className="min-w-0"><p className="mb-2 text-[13px] text-[var(--k-ink-2)]">{n}</p>{el}</div>)}</div>;
}

/* ── Source panel: the passage an answer stands on ── */
const SOURCES = [
  { name: "Legal sign-off on terms", kind: "Task", when: "today, 9:12", ok: true, before: "Terms are fine apart from one point. ", hit: "The refund line has to say 14 days before we can sign.", after: " Please send the new text back to us." },
  { name: "Launch brief", kind: "Doc", when: "12 March", ok: false, before: "Pricing and checkout ship together. ", hit: "Nothing goes public until legal has signed.", after: " Support gets the notes two days early." },
];
export function SourcePanel() {
  const [i, setI] = useState(0), s = SOURCES[i];
  const open = (k: number) => <SheetTrigger aria-label={`Source ${k + 1}: ${SOURCES[k].name}`} onClick={() => setI(k)} className="mx-0.5 inline-grid h-[18px] min-w-[18px] -translate-y-px place-items-center rounded bg-[var(--k-bg-mute)] px-1 text-[11px] font-semibold text-[var(--k-ink-2)] hover:bg-[var(--k-bg-press)] hover:text-[var(--k-ink)]">{k + 1}</SheetTrigger>;
  return (
    <Sheet>
      <p className="max-w-[46ch] text-[15px] leading-relaxed">The launch waits on one line in the terms.{open(0)} Nothing goes public before that.{open(1)}</p>
      <SheetContent side="right" className="w-full gap-0 p-0 data-[side=right]:w-full data-[side=right]:sm:max-w-[400px]">
        <div className="border-b p-5 pr-12"><SheetTitle className="text-base font-semibold">{s.name}</SheetTitle><SheetDescription className="mt-1 text-[13px] text-[var(--k-ink-2)]">{s.kind}, changed {s.when}</SheetDescription></div>
        <div className="flex-1 overflow-y-auto p-5 text-[15px] leading-relaxed"><p className="text-[var(--k-ink-2)]">{s.before}<mark className="rounded-sm bg-[var(--k-amber-bg)] text-[var(--k-ink)]">{s.hit}</mark>{s.after}</p>
          <p className={cn("mt-5 flex gap-2 rounded-lg p-3 text-sm", s.ok ? "bg-[var(--k-green-bg)] text-[var(--k-green-tx)]" : "bg-[var(--k-amber-bg)] text-[var(--k-amber-tx)]")}>{s.ok ? <Check className="mt-0.5 size-4 shrink-0" /> : <ShieldAlert className="mt-0.5 size-4 shrink-0" />}{s.ok ? "The answer says the same as this passage." : "This doc is older than the task above. Check it still holds."}</p></div>
        <div className="flex items-center justify-between border-t p-3"><Button variant="ghost" onClick={() => setI(1 - i)}>{i ? "Previous source" : "Next source"}</Button><Button variant="outline" onClick={() => toast(`${s.name} opened`)}>Open {s.kind.toLowerCase()}<ExternalLink /></Button></div>
      </SheetContent>
    </Sheet>
  );
}

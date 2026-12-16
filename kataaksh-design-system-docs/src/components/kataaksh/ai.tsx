import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Check, ChevronDown, FileText, LoaderCircle, SquareCheck } from "lucide-react";
import { cn } from "@/lib/utils";
import { Fold, Turn } from "./motion";
import { Switch } from "@/components/ui/switch";
import { AiBadge, Avatar, Button, AiMark, PriorityFlag, StatusPill, type Priority, type Status } from "./kit";
import { PromptInput } from "./assist";
import { PEOPLE, TASKS } from "./work";

export const AiText = ({ generating, children }: { generating?: boolean; children: ReactNode }) => <span className={cn(generating && "k-ai-text k-shimmer font-medium")}>{children}</span>;

/** A field that AI fills in, then returns to ink. */
export function AiFill() {
  const [state, setState] = useState<"empty" | "busy" | "done">("empty");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const run = () => { setState("busy"); timer.current = window.setTimeout(() => setState("done"), 2200); };
  const levels: Priority[] = ["urgent", "normal", "low"];
  return (
    <div className="w-full max-w-[440px]">
      <div className="grid grid-cols-[1fr_130px] border-b pb-2 text-[13px] text-[var(--k-ink-3)]"><span>Name</span><span className="flex items-center gap-1.5">Priority <AiBadge /></span></div>
      {[TASKS[0], TASKS[2], TASKS[6]].map((t, i) => <div key={t.id} className="grid h-9 grid-cols-[1fr_130px] items-center border-b border-[var(--k-line-soft)] text-sm"><span className="truncate pr-3">{t.name}</span>{state === "busy" ? <AiText generating>Setting priority</AiText> : state === "done" ? <motion.span initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.08 }}><PriorityFlag level={levels[i]} /></motion.span> : <span className="text-[var(--k-ink-3)]">Not set</span>}</div>)}
      <div className="mt-4 flex items-center gap-3"><Button variant="outline" loading={state === "busy"} onClick={state === "done" ? () => setState("empty") : run}>{state === "done" ? "Start again" : "Set priorities"}</Button><span role="status" className="text-[13px] text-[var(--k-ink-2)]">{state === "done" && "3 priorities set"}</span></div>
    </div>
  );
}

const Mention = ({ name, status }: { name: string; status: Status }) => <span className="flex flex-wrap items-center gap-2 py-1"><span className="border-b border-[var(--k-line-strong)] font-medium">{name}</span><StatusPill status={status} size="sm" /></span>;

export function Reasoning() {
  const [open, setOpen] = useState(false);
  return (
    <div className="text-sm text-[var(--k-ink-2)]">
      <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className="flex items-center gap-1 hover:text-[var(--k-ink)]">Read 4 tasks and 1 doc<Turn on={open}><ChevronDown className="size-3.5" /></Turn></button>
      <Fold open={open}><ul className="ml-1.5 mt-2 space-y-1.5 border-l pl-4">{["Opened the Spring launch list", "Checked tasks due this week", "Read the launch brief"].map((s, i) => <li key={s} className="flex items-center gap-2">{i === 2 ? <FileText className="size-3.5" /> : <SquareCheck className="size-3.5" />}{s}</li>)}</ul></Fold>
    </div>
  );
}

export function ToolCall() {
  const [state, setState] = useState<"approval" | "running" | "done" | "skipped">("approval");
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const text = { approval: "Move the launch email to Friday?", running: "Moving the launch email", done: "Moved the launch email to Friday", skipped: "Left the launch email on Thursday" }[state];
  return (
    <div className="flex min-h-12 w-full max-w-[520px] flex-wrap items-center gap-2.5 rounded-lg border px-3 py-2 text-sm">
      {state === "running" ? <LoaderCircle className="size-4 animate-spin text-[var(--k-ink-2)] motion-reduce:animate-none" /> : state === "done" ? <Check className="size-4 text-[var(--k-green-tx)]" /> : <AiMark className="size-4" />}
      <span role="status" className="flex-1">{text}</span>
      {state === "approval" ? <span className="flex gap-1.5"><Button size="sm" variant="ghost" onClick={() => setState("skipped")}>Skip</Button><Button size="sm" onClick={() => { setState("running"); timer.current = window.setTimeout(() => setState("done"), 1400); }}>Move it</Button></span>
        : state !== "running" && <Button size="sm" variant="ghost" onClick={() => setState("approval")}>Undo</Button>}
    </div>
  );
}

const Answer = ({ children }: { children: ReactNode }) => <li aria-label="Kataaksh" className="space-y-3"><AiMark />{children}</li>;
const Mine = ({ children }: { children: ReactNode }) => <li aria-label="You" className="ml-auto w-fit max-w-[85%] rounded-xl bg-[var(--k-bg-soft)] px-4 py-2.5">{children}</li>;
export function Conversation({ extra }: { extra?: ReactNode }) {
  return (
    <div role="log" aria-label="Conversation" className="w-full"><ul className="space-y-6 text-[15px] leading-relaxed">
      <Mine>What's blocking the launch?</Mine>
      <Answer><Reasoning /><p>One thing. Legal hasn't signed off on the terms, and the pricing page waits on it.</p><div><Mention name="Legal sign-off on terms" status="blocked" /><Mention name="Pricing page copy" status="review" /></div></Answer>
      {extra}
    </ul></div>
  );
}

export function AskPanel() {
  const [turns, setTurns] = useState<{ q: string; a?: string }[]>([]);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  const busy = turns.length > 0 && !turns[turns.length - 1].a;
  const finish = (a: string) => setTurns((t) => t.map((x, i) => (i === t.length - 1 ? { ...x, a } : x)));
  return (
    <div className="w-full max-w-[640px] space-y-6">
      <Conversation extra={turns.flatMap((t, i) => [<Mine key={`q${i}`}>{t.q}</Mine>, <Answer key={`a${i}`}><p>{t.a ?? <AiText generating>Checking the Spring launch list</AiText>}</p></Answer>])} />
      <PromptInput busy={busy} onStop={() => { clearTimeout(timer.current); finish("Stopped."); }} onSend={(q) => { setTurns((t) => [...t, { q }]); timer.current = window.setTimeout(() => finish("This is a design preview, so there is no model behind it. A real answer would appear here."), 1800); }} />
    </div>
  );
}

export function AgentCard() {
  const [on, setOn] = useState(true);
  return (
    <div className="w-full max-w-[400px] rounded-xl border p-4 text-sm"><div className="flex items-center gap-3"><Avatar person={PEOPLE.scout} size={40} /><div className="flex-1"><p className="font-semibold">Scout</p><p className="text-[var(--k-ink-2)]">Sorts new tasks</p></div><Switch aria-label="Scout" checked={on} onCheckedChange={setOn} /></div>
      <dl className="mt-4 space-y-2 border-t pt-3"><div className="flex justify-between gap-4"><dt className="text-[var(--k-ink-2)]">Can change</dt><dd>Priority and team</dd></div><div className="flex justify-between gap-4"><dt className="text-[var(--k-ink-2)]">Last run</dt><dd>{on ? "9:40, sorted 3 tasks" : "Paused"}</dd></div></dl></div>
  );
}

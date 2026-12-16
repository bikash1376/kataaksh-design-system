import { useEffect, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUp, Check, Plus } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { cn } from "@/lib/utils";
import { Morph, useSize } from "./motion";
import { AppIcon, type AppName } from "./icons";
import { Button, AiMark, Segmented } from "./kit";

type Point = string | [title: string, line: string];
export type Tip = { title: string; lead?: string; points?: Point[]; foot?: string; media?: ReactNode };
type Chip = { tone: "value" | "term"; text: string };
type Line = { text: string; note?: string; tip?: Tip; chip?: Chip; apps?: AppName[]; plus?: boolean };
type Plan = { name: string; m: number; y: number; unit: string; cta: string; best?: boolean; ai: Line & { tip: Tip }; aiLines: Line[]; after?: string; lines: Line[] };

/** A dotted term that explains itself. Opens on hover, press or Enter, so it works on a phone and from the keyboard. Always dark, so it stands off both the white and the night card. */
export function PlanTip({ tip, className, children }: { tip: Tip; className?: string; children: ReactNode }) {
  return (
    <Popover>
      <PopoverTrigger openOnHover delay={120} closeDelay={120} render={<button type="button" className={cn("rounded-sm text-left underline decoration-[var(--k-indigo)] decoration-dotted decoration-[1.5px] underline-offset-4 transition-colors hover:text-[var(--k-indigo)] data-popup-open:text-[var(--k-indigo)]", className)} />}>{children}</PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} aria-label={tip.title} className="dark w-[min(320px,calc(100vw-32px))] gap-0 rounded-xl bg-[var(--k-bg-raise)] p-4 text-sm leading-snug text-[var(--k-ink)]">
        {tip.media && <div className="mb-4 overflow-hidden rounded-lg">{tip.media}</div>}
        {tip.lead && <p className="mb-3 text-[var(--k-ink-2)]">{tip.lead}</p>}
        <p className="flex items-center gap-2 font-semibold">{tip.media && <AiMark />}{tip.title}</p>
        {tip.points && <ul className="mt-3 space-y-2.5">{tip.points.map((p) => { const [t, l] = typeof p === "string" ? [p] : p; return <li key={t} className="flex gap-2.5"><Check aria-hidden className="mt-0.5 size-4 shrink-0" /><span className={cn(l && "font-medium")}>{t}{l && <span className="block font-normal text-[var(--k-ink-2)]">{l}</span>}</span></li>; })}</ul>}
        {tip.foot && <p className="mt-4 border-t pt-3 text-[13px] text-[var(--k-ink-2)]">{tip.foot}</p>}
      </PopoverContent>
    </Popover>
  );
}

const ASK = "What is blocking the launch?";
/** The moving picture inside a tip. Plays once when the tip opens, then rests on the answer. Under five seconds, so it needs no pause button. */
export function AskScene() {
  const still = useReducedMotion(), [n, setN] = useState(still ? ASK.length + 10 : 0);
  useEffect(() => { if (still) return; const t = setInterval(() => setN((x) => { if (x > ASK.length + 9) clearInterval(t); return x + 1; }), 55); return () => clearInterval(t); }, [still]);
  const done = n > ASK.length + 8;
  return (
    <div aria-hidden className="light relative grid h-[164px] place-items-center overflow-hidden bg-[var(--k-bg-soft)] text-[var(--k-ink)]">
      <div className="absolute inset-3 grid grid-cols-3 gap-2 blur-[2px]">{["open", "progress", "review"].map((c, i) => <div key={c} className="space-y-1.5"><span className="block h-2.5 w-10 rounded-full" style={{ background: `var(--k-${c}-fill)` }} />{[0, 1, 2].slice(i % 2).map((k) => <div key={k} className="space-y-1.5 rounded-md border bg-[var(--k-bg)] p-2"><span className="block h-1.5 w-4/5 rounded-full bg-[var(--k-line-strong)]" /><span className="block h-1.5 w-1/2 rounded-full bg-[var(--k-line)]" /></div>)}</div>)}</div>
      <div className="relative w-[232px] rounded-xl border-[1.5px] border-transparent p-2.5 text-[12px] shadow-[var(--k-shadow-pop)] [background:linear-gradient(var(--k-bg),var(--k-bg))_padding-box,var(--k-grad-glance)_border-box]">
        <p className="h-4 font-medium">{ASK.slice(0, n)}{n < ASK.length && <span className="ml-px inline-block h-3 w-px translate-y-0.5 bg-current" />}</p>
        <div className="mt-3 flex h-6 items-center gap-1.5">{done ? <motion.span initial={still ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-1.5"><AiMark className="size-4" />Legal sign-off on terms</motion.span> : <span className="ml-auto grid size-6 place-items-center rounded-md bg-[var(--k-ink)] text-[var(--k-on-ink)]"><ArrowUp className="size-3.5" /></span>}</div>
      </div>
    </div>
  );
}

const CHIP = { value: "bg-[var(--k-green-bg)] text-[var(--k-green-tx)]", term: "bg-[var(--k-indigo-bg)] text-[var(--k-indigo-tx)]" };
const askTip = (title: string, foot: string): Tip => ({ title, media: <AskScene />, points: [["Answers from your work", "From tasks, docs and chats you can open"], ["Drafts", "Updates and briefs, ready to edit"], ["Finds what is stuck", "And who can clear it"]], foot });
const questions: Tip = { title: "What counts as a question", lead: "Everyone in the workspace shares one pot of questions.", points: ["Each question you send counts once", "Follow-ups count too", "Searching is always free"], foot: "The pot fills up again on the 1st." };
const PLANS: Plan[] = [
  { name: "Solo", m: 0, y: 0, unit: "for one person", cta: "Start Solo", ai: { text: "Ask Kataaksh trial", tip: askTip("Ask Kataaksh includes", "Free to try for 30 days.") }, aiLines: [{ text: "50 questions", note: "a month", tip: questions, plus: true }],
    lines: [{ text: "Tasks, docs and chat", apps: ["tasks", "docs", "chat"] }, { text: "Three spaces" }, { text: "30 days of history" }, { text: "100 automations", note: "a month" }] },
  { name: "Team", m: 10, y: 8, unit: "per person, per month", cta: "Start Team", best: true, ai: { text: "Ask Kataaksh", tip: askTip("Ask Kataaksh includes", "Included for everyone on the plan.") }, aiLines: [{ text: "Answers with sources" }, { text: "500 questions", note: "per person, a month", tip: questions, plus: true }], after: "Solo",
    lines: [{ text: "Unlimited spaces" }, { text: "5,000 automations", note: "a month", chip: { tone: "value", text: "$20 value" } }, { text: "Guest access", tip: { title: "Guests can", points: ["Open the spaces you share", "Comment and finish tasks"], foot: "Guests are free." } }, { text: "Full history" }] },
  { name: "Company", m: 18, y: 15, unit: "per person, per month", cta: "Start Company", ai: { text: "Ask Kataaksh for teams", tip: askTip("Everything in Ask, for teams", "Admins choose what it can read.") }, aiLines: [{ text: "Agents" }, { text: "2,000 questions", note: "per person, a month", tip: questions, plus: true }], after: "Team",
    lines: [{ text: "Single sign-on" }, { text: "Roles you define", tip: { title: "Set who can", points: ["Invite people", "Change automations", "See private spaces", "Export data"] } }, { text: "50,000 automations", note: "a month", chip: { tone: "value", text: "$100 value" } }, { text: "Choose where data is kept", chip: { tone: "term", text: "Yearly only" } }] },
];

function Row({ line, ai }: { line: Line; ai?: boolean }) {
  const I = line.plus ? Plus : Check;
  return (
    <li className="flex gap-2.5">
      <I aria-hidden className={cn("mt-0.5 size-4 shrink-0", ai ? "text-[var(--k-indigo)]" : "text-[var(--k-ink-3)]")} />
      <span className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1"><span>{line.tip ? <PlanTip tip={line.tip}>{line.text}</PlanTip> : line.text}{line.note && <> <span className="inline-block text-[var(--k-ink-3)]">{line.note}</span></>}</span>
        {line.apps && <span className="flex gap-1">{line.apps.map((a) => <AppIcon key={a} name={a} size={16} />)}</span>}
        {line.chip && <span className={cn("whitespace-nowrap rounded-full px-2 text-xs font-semibold leading-5", CHIP[line.chip.tone])}>{line.chip.text}</span>}</span>
    </li>
  );
}

/** Plans on the website. Inside the product, use PlanCards. */
export function PricingCards() {
  const [per, setPer] = useState<"Monthly" | "Yearly">("Yearly"), size = useSize(0.35);
  return (
    <div className="@container">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-5"><h2 className="k-h3 max-w-[16ch]">One price for the whole team</h2><div className="flex flex-col items-center gap-2"><p className="text-[13px] font-medium text-[var(--k-indigo)]">Save up to 20% with yearly</p><Segmented size="lg" id="billing" label="Billing period" options={["Monthly", "Yearly"] as const} value={per} onChange={setPer} /></div></div>
      <div className="grid gap-4 @3xl:grid-cols-3">
        {PLANS.map((p) => (
          <section key={p.name} className={cn("flex flex-col rounded-[20px] border p-6 text-[var(--k-ink)]", p.best ? "dark order-first bg-black @3xl:order-none" : "bg-[var(--k-bg)]")}>
            {/* The tag follows the name, so the two are read together. */}
            <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-display text-xl font-[650] tracking-[-.025em]">{p.name}{p.best && <span className="whitespace-nowrap rounded-full bg-white/15 px-2.5 py-0.5 font-sans text-[13px] font-medium tracking-normal">Most teams</span>}</h3>
            <p className="mt-4 font-display text-[40px] font-[650] leading-none tracking-[-.04em] tabular-nums"><Morph>{`$${per === "Yearly" ? p.y : p.m}`}</Morph></p>
            <p className="mt-2 text-[13px] text-[var(--k-ink-2)]">{p.unit}</p>
            {/* Real height, not a scale, so the frame and the cards beside it move with it. Solo keeps an empty row to hold the buttons in line. */}
            <AnimatePresence initial={false}>{per === "Yearly" && <motion.div key="yearly" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={size} className={cn("overflow-hidden", p.m === 0 && "hidden @3xl:block")}>
              <p className="pt-1 text-[13px]">{p.m > 0 ? `$${p.y * 12} a year, $${(p.m - p.y) * 12} less` : "\u00a0"}</p>
            </motion.div>}</AnimatePresence>
            <Button size="lg" variant={p.best ? "night" : "secondary"} className="mt-5 w-full">{p.cta}</Button>
            <div className="-mx-6 mt-6 border-t px-6 pt-5 text-sm leading-snug">
              <p className="flex items-center gap-2 font-semibold"><AiMark className="-ml-0.5 size-5" /><PlanTip tip={p.ai.tip}>{p.ai.text}</PlanTip></p>
              <ul className="mt-3 space-y-2.5">{p.aiLines.map((l) => <Row key={l.text} line={l} ai />)}</ul>
            </div>
            <p className="-mx-6 mt-5 flex items-center gap-2.5 bg-[var(--k-bg-soft)] px-6 py-2.5 text-sm"><span aria-hidden className="grid size-4 shrink-0 place-items-center rounded-full bg-[var(--k-ink)] text-[var(--k-on-ink)]"><Plus className="size-3" strokeWidth={2.5} /></span><span>{p.after ? <>Everything in <b className="font-semibold">{p.after}</b>, plus</> : "Includes"}</span></p>
            <ul className="mt-4 space-y-2.5 text-sm leading-snug">{p.lines.map((l) => <Row key={l.text} line={l} />)}</ul>
          </section>
        ))}
      </div>
    </div>
  );
}

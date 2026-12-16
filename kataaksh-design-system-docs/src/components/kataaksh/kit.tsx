import { useId, useLayoutEffect, useRef, useState, type ComponentProps, type ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, LoaderCircle } from "lucide-react";
import open from "@skill/assets/icons/status-open.svg?raw";
import progress from "@skill/assets/icons/status-progress.svg?raw";
import review from "@skill/assets/icons/status-review.svg?raw";
import done from "@skill/assets/icons/status-done.svg?raw";
import blocked from "@skill/assets/icons/status-blocked.svg?raw";
import flag from "@skill/assets/icons/priority-flag.svg?raw";
import subtask from "@skill/assets/icons/subtask.svg?raw";
import { cn } from "@/lib/utils";
import { Morph } from "./motion";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/* ── The brand slot. There is no logo yet: set the name here, and put the real logo in Wordmark and BrandMark when it exists. ── */
export const BRAND = "Kataaksh";
/** A plain tile with letters cut out of it, in the text colour. A stand-in, not a logo. */
export const LetterMark = ({ text, className }: { text: string; className?: string }) => { const id = useId(); return (
  <svg aria-hidden viewBox="0 0 24 24" className={cn("size-5 shrink-0", className)}><mask id={id}><rect width="24" height="24" fill="#fff" /><text x="12" y="16.700" textAnchor="middle" fontSize={text.length > 1 ? 12.5 : 14} fontWeight="800" style={{ fontFamily: "var(--k-font-display)" }}>{text}</text></mask><rect x="1" y="1" width="22" height="22" rx="6" fill="currentColor" mask={`url(#${id})`} /></svg>); };
export const BrandMark = ({ className }: { className?: string }) => <LetterMark text={BRAND[0]} className={className} />;
export const AiMark = ({ className }: { className?: string }) => <LetterMark text="AI" className={className} />;
export const Wordmark = ({ className }: { className?: string }) => <span className={cn("font-display text-xl font-bold leading-none tracking-[-.04em]", className)}>{BRAND}</span>;

/* ── Work icons, drawn in currentColor ── */
const RAW = { open, progress, review, done, blocked, flag, subtask };
export const WorkIcon = ({ name, className, style }: { name: keyof typeof RAW; className?: string; style?: React.CSSProperties }) => (
  <span aria-hidden className={cn("inline-block size-4 shrink-0 [&>svg]:block [&>svg]:size-full", className)} style={style} dangerouslySetInnerHTML={{ __html: RAW[name] }} />
);

/* ── Button ── */
export const buttonVariants = cva(
  "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap font-semibold tracking-[-.01em] transition-colors duration-200 disabled:opacity-40 aria-busy:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-[var(--k-ink)] text-[var(--k-on-ink)] enabled:hover:bg-[var(--k-ink-hover)]",
        secondary: "bg-[var(--k-bg-mute)] text-[var(--k-ink)] enabled:hover:bg-[var(--k-bg-press)]",
        outline: "border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] text-[var(--k-ink)] enabled:hover:bg-[var(--k-bg-soft)]",
        ghost: "text-[var(--k-ink)] enabled:hover:bg-[var(--k-bg-mute)]",
        danger: "bg-[var(--k-blocked-solid)] text-white enabled:hover:brightness-90",
        night: "bg-white text-[#202020] enabled:hover:bg-[#e8e8e8]",
      },
      size: {
        sm: "h-7 rounded-lg px-2.5 text-[13px] [&_svg]:size-3.5",
        md: "h-8 rounded-lg px-3 text-sm [&_svg]:size-4",
        lg: "h-10 rounded-lg px-4 text-sm [&_svg]:size-4",
        xl: "h-[52px] rounded-[15px] px-5 text-lg font-[650] tracking-[-.02em] [&_svg]:size-5",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);
export function Button({ variant, size, loading, className, children, type = "button", ...props }: ComponentProps<"button"> & VariantProps<typeof buttonVariants> & { loading?: boolean }) {
  return (
    <button type={type} aria-busy={loading || undefined} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {loading && <LoaderCircle className="animate-spin motion-reduce:animate-none" />}{children}
    </button>
  );
}

export function IconButton({ label, size = 28, className, children, ...props }: ComponentProps<"button"> & { label: string; size?: 24 | 28 | 32 }) {
  return (
    <Tooltip>
      <TooltipTrigger render={<button type="button" aria-label={label} style={{ width: size, height: size }} className={cn("grid shrink-0 place-items-center rounded-lg text-[var(--k-ink-2)] transition-colors hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)] aria-pressed:bg-[var(--k-bg-select)] aria-pressed:text-[var(--k-ink)] [&_svg]:size-4", size === 24 && "rounded-md", className)} {...props}>{children}</button>} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export function CopyButton({ value, label = "Copy" }: { value: string; label?: string }) {
  const [state, setState] = useState<"idle" | "done" | "fail">("idle");
  const copy = async () => {
    try { await navigator.clipboard.writeText(value); setState("done"); } catch { setState("fail"); }
    setTimeout(() => setState("idle"), 1400);
  };
  return (
    <Button variant="ghost" size="sm" onClick={copy}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span key={state} initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.6, opacity: 0 }} transition={{ duration: 0.12 }}>
          {state === "done" ? <Check className="text-[var(--k-green-tx)]" /> : <Copy />}
        </motion.span>
      </AnimatePresence>
      <span aria-live="polite"><Morph>{state === "done" ? "Copied" : state === "fail" ? "Press Ctrl+C" : label}</Morph></span>
    </Button>
  );
}

/* ── Status, priority, tags ── */
export type Status = "open" | "progress" | "review" | "done" | "blocked";
export const STATUS: Record<Status, { label: string; solid: string; fill: string; tint: string; text: string }> = {
  progress: { label: "In progress", solid: "var(--k-progress-solid)", fill: "var(--k-progress-fill)", tint: "var(--k-blue-bg)", text: "var(--k-blue-tx)" },
  review: { label: "In review", solid: "var(--k-review-solid)", fill: "var(--k-review-fill)", tint: "var(--k-plum-bg)", text: "var(--k-plum-tx)" },
  blocked: { label: "Blocked", solid: "var(--k-blocked-solid)", fill: "var(--k-blocked-fill)", tint: "var(--k-red-bg)", text: "var(--k-red-tx)" },
  open: { label: "Open", solid: "var(--k-gray-bg)", fill: "var(--k-open-fill)", tint: "var(--k-gray-bg)", text: "var(--k-gray-tx)" },
  done: { label: "Done", solid: "var(--k-done-solid)", fill: "var(--k-done-fill)", tint: "var(--k-green-bg)", text: "var(--k-green-tx)" },
};
export const STATUS_ORDER = Object.keys(STATUS) as Status[];

export const StatusIcon = ({ status, className }: { status: Status; className?: string }) => <WorkIcon name={status} className={className} style={{ color: STATUS[status].fill }} />;
export function StatusPill({ status, size = "md" }: { status: Status; size?: "sm" | "md" }) {
  const s = STATUS[status];
  return (
    <span className={cn("inline-flex w-fit shrink-0 items-center gap-1 whitespace-nowrap rounded-md text-[11px] font-semibold uppercase tracking-[.02em]", size === "md" ? "h-6 pl-1.5 pr-2" : "h-[18px] px-1.5")} style={{ background: s.solid, color: status === "open" ? "var(--k-ink-2)" : "#fff" }}>
      <WorkIcon name={status} className={size === "md" ? "size-3.5" : "size-3"} /><Morph>{s.label}</Morph>
    </span>
  );
}

export type Priority = "urgent" | "high" | "normal" | "low";
export const PRIORITIES: Priority[] = ["urgent", "high", "normal", "low"];
export const PriorityFlag = ({ level, bare }: { level: Priority; bare?: boolean }) => (
  <span className="inline-flex items-center gap-1.5 text-sm capitalize text-[var(--k-ink-2)]">
    <WorkIcon name="flag" style={{ color: `var(--k-${level})` }} /><span className={cn(bare && "sr-only")}>{bare && "Priority: "}{level}</span>
  </span>
);

export const HUES = ["teal", "red", "indigo", "plum", "blue", "amber", "orange", "green", "gray"] as const;
export type Hue = (typeof HUES)[number];
export const Tag = ({ hue = "gray", children }: { hue?: Hue; children: ReactNode }) => (
  <span className="inline-flex h-[22px] w-fit items-center whitespace-nowrap rounded-md px-1.5 text-[13px] font-medium" style={{ background: `var(--k-${hue}-bg)`, color: `var(--k-${hue}-tx)` }}>{children}</span>
);
export const Count = ({ n, label }: { n: number; label: string }) => n > 0 && <span aria-label={`${n} ${label}`} className="grid h-4 min-w-4 shrink-0 place-items-center rounded-full bg-[var(--k-count)] px-1 text-[11px] font-semibold leading-none text-white"><Morph>{n > 99 ? "99+" : n}</Morph></span>;
export const NewBadge = ({ className, children = "New" }: { className?: string; children?: ReactNode }) => <span className={cn("inline-flex h-5 items-center rounded bg-[var(--k-indigo-bg)] px-[5px] align-middle font-mono text-xs font-medium uppercase leading-none text-[var(--k-indigo-tx)]", className)}>{children}</span>;
export const AiBadge = () => <span className="rounded bg-[var(--k-plum-bg)] px-1 text-[11px] font-semibold leading-4 text-[var(--k-plum-tx)]">AI</span>;
export const Kbd = ({ keys }: { keys: string[] }) => <span className="inline-flex gap-0.5">{keys.map((k) => <kbd key={k} className="grid h-[18px] min-w-[18px] place-items-center rounded bg-[var(--k-bg-mute)] px-1 font-sans text-[11px] font-medium text-[var(--k-ink-2)]">{k}</kbd>)}</span>;

/* ── People ── */
export type Person = { name: string; role: string; hue: Hue; agent?: boolean; online?: boolean };
export function Avatar({ person, size = 24, presence }: { person: Person; size?: number; presence?: boolean }) {
  const initials = person.name.split(" ").map((w) => w[0]).slice(0, 2).join("");
  return (
    <span className="relative inline-block shrink-0" style={{ width: size, height: size }} title={person.name}>
      <span role="img" aria-label={person.name} className="grid size-full place-items-center font-semibold leading-none" style={{ background: person.agent ? "#202020" : `var(--k-${person.hue}-tx)`, color: person.agent ? "#fff" : "var(--k-on-hue)", fontSize: size * 0.4, borderRadius: person.agent ? size * 0.28 : 999 }}>
        {person.agent ? <AiMark className="size-[60%]" /> : initials}
      </span>
      {presence && person.online && <span className="absolute -bottom-px -right-px size-[30%] min-h-2 min-w-2 rounded-full bg-[var(--k-done-fill)] ring-2 ring-[var(--k-bg)]"><span className="sr-only">online</span></span>}
    </span>
  );
}
export const AvatarStack = ({ people, size = 24, max = 3 }: { people: Person[]; size?: number; max?: number }) => (
  <span role="group" aria-label={people.map((p) => p.name).join(", ")} className="inline-flex items-center -space-x-1.5 [&>*]:ring-2 [&>*]:ring-[var(--k-bg)]">
    {people.slice(0, max).map((p) => <span key={p.name} className="flex rounded-full"><Avatar person={p} size={size} /></span>)}
    {people.length > max && <span className="grid place-items-center rounded-full bg-[var(--k-bg-mute)] text-[11px] font-semibold text-[var(--k-ink-2)]" style={{ width: size, height: size }}>+{people.length - max}</span>}
  </span>
);

/* ── Segmented control ── */
export function Segmented<T extends string>({ options, value, onChange, label, id, size = "sm" }: { options: readonly T[]; value: T; onChange: (v: T) => void; label: string; id: string; size?: "sm" | "lg" }) {
  const lg = size === "lg"; // lg is the pill used on pages, sm is the one used in toolbars
  // A hidden copy at full size tells us how much room the labels want. Short of room: tighter padding, then a select. Text never wraps.
  const box = useRef<HTMLDivElement>(null), ghost = useRef<HTMLDivElement>(null), [fit, setFit] = useState<"full" | "tight" | "select">("full"), slim = lg ? 20 : 12;
  useLayoutEffect(() => {
    const read = () => { const room = box.current?.clientWidth ?? 0, want = ghost.current?.scrollWidth ?? 0; if (room) setFit(want <= room + 1 ? "full" : want - options.length * slim <= room + 1 ? "tight" : "select"); };
    read(); const o = new ResizeObserver(read); if (box.current) o.observe(box.current); document.fonts?.ready.then(read); return () => o.disconnect();
  }, [options.length, slim]);
  const move = (d: number) => { const n = options[(options.indexOf(value) + d + options.length) % options.length]; onChange(n); document.getElementById(`${id}-${n}`)?.focus(); };
  const track = lg ? "grid auto-cols-fr grid-flow-col rounded-full bg-[var(--k-bg-soft)] p-1 dark:bg-[var(--k-bg-mute)]" : "flex rounded-lg bg-[var(--k-bg-mute)] p-[3px]";
  const part = (tight: boolean) => cn("whitespace-nowrap font-medium", lg ? "h-9 rounded-full text-sm" : "h-[26px] rounded-[5px] text-[13px]", tight ? (lg ? "px-2.5" : "px-1.5") : lg ? "px-5" : "px-3");
  return (
    <div ref={box} className="inline-grid min-w-0 max-w-full grid-cols-[minmax(0,1fr)] align-middle">
      <div aria-hidden className="h-0 overflow-hidden"><div ref={ghost} className={cn(track, "invisible w-max")}>{options.map((o) => <span key={o} className={part(false)}>{o}</span>)}</div></div>
      {fit === "select" ? (
        <Select value={value} onValueChange={(v) => v && onChange(v as T)}><SelectTrigger aria-label={label} className="w-full min-w-0"><SelectValue /></SelectTrigger><SelectContent>{options.map((o) => <SelectItem key={o} value={o}>{o}</SelectItem>)}</SelectContent></Select>
      ) : (
        <div role="radiogroup" aria-label={label} className={track} onKeyDown={(e) => { if (e.key === "ArrowRight") move(1); if (e.key === "ArrowLeft") move(-1); }}>
          {options.map((o) => (
            <button key={o} id={`${id}-${o}`} type="button" role="radio" aria-checked={o === value} tabIndex={o === value ? 0 : -1} onClick={() => onChange(o)} className={cn("relative transition-colors", fit === "tight" && "flex-auto", part(fit === "tight"), o === value ? "text-[var(--k-ink)]" : "text-[var(--k-ink-2)] hover:text-[var(--k-ink)]")}>
              {o === value && <motion.span layoutId={id} className="absolute inset-0 bg-[var(--k-thumb)] shadow-[var(--k-shadow-raise)]" style={{ borderRadius: lg ? 999 : 5 }} transition={{ type: "spring", bounce: 0.12, duration: 0.4 }} />}
              <span className="relative">{o}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

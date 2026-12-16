import { useState } from "react";
import { Check, ChevronDown, LayoutTemplate, Link2, Plus, Settings, Tag as TagIcon, Users, Workflow } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { Morph } from "./motion";
import { SoftIcon, type AppName } from "./icons";
import { Button, NewBadge, Segmented } from "./kit";

/* ── Plans inside the product. The website uses PricingCards. ── */
const PLANS = [
  { name: "Solo", m: 0, y: 0, unit: "for one person", items: ["Tasks, docs and chat", "Three spaces", "30 days of history"] },
  { name: "Team", m: 10, y: 8, unit: "per person, per month", items: ["Everything in Solo", "Unlimited spaces", "Ask Kataaksh", "Automations", "Full history"], best: true },
  { name: "Company", m: 18, y: 15, unit: "per person, per month", items: ["Everything in Team", "Single sign-on", "Permissions by role", "Agents"] },
];
export function PlanCards() {
  const [per, setPer] = useState<"Yearly" | "Monthly">("Yearly"), [now, setNow] = useState("Solo"), at = PLANS.findIndex((p) => p.name === now);
  return (
    <div className="@container w-full">
      <div className="flex flex-wrap items-center justify-between gap-3"><h3 className="text-lg font-semibold">Plans</h3><div className="flex items-center gap-3"><span className="text-[13px] font-medium text-[var(--k-indigo)]">Save up to 20% with yearly</span><Segmented id="plan-period" label="Billing period" options={["Monthly", "Yearly"] as const} value={per} onChange={setPer} /></div></div>
      <p className="mb-4 mt-1 text-sm text-[var(--k-ink-2)]" role="status">You are on <span className="font-semibold text-[var(--k-ink)]">{now}</span>, with 4 people and 2 of 3 spaces in use.</p>
      <div className="grid gap-3 @2xl:grid-cols-3">{PLANS.map((p, i) => { const mine = p.name === now, next = p.best && at < i; return (
        <section key={p.name} className={cn("flex flex-col rounded-xl border bg-[var(--k-bg-raise)] p-4", next && "border-[var(--k-ink)] shadow-[inset_0_0_0_1px_var(--k-ink)]")}>
          <h4 className="flex items-center gap-2 text-[15px] font-semibold">{p.name}{next && <span className="rounded bg-[var(--k-bg-mute)] px-1.5 text-xs font-medium leading-5 text-[var(--k-ink-2)]">Suggested</span>}</h4>
          <p className="mt-3 flex items-baseline gap-2"><span className="text-[26px] font-semibold leading-none tracking-[-.03em] tabular-nums"><Morph>{`$${per === "Yearly" ? p.y : p.m}`}</Morph></span><span className="text-[13px] text-[var(--k-ink-3)]">{p.unit}</span></p>
          <Button className="mt-4 w-full" variant={next ? "primary" : "secondary"} disabled={mine} onClick={() => setNow(p.name)}><Morph>{mine ? "Your plan" : i > at ? `Upgrade to ${p.name}` : `Move to ${p.name}`}</Morph></Button>
          <ul className="mt-4 space-y-1.5 border-t border-[var(--k-line-soft)] pt-3 text-[13px] text-[var(--k-ink-2)]">{p.items.map((x) => <li key={x} className="flex gap-2"><Check aria-hidden className="mt-0.5 size-3.5 shrink-0" />{x}</li>)}</ul>
        </section>); })}</div>
    </div>
  );
}

/* ── Workspace menu ── */
const Letter = ({ big }: { big?: boolean }) => <span aria-hidden className={cn("grid shrink-0 place-items-center bg-[color-mix(in_srgb,var(--k-app-teal)_76%,black)] font-semibold text-white", big ? "size-10 rounded-lg text-lg" : "size-[18px] rounded text-[11px]")}>L</span>;
const inner = "flex h-8 items-center justify-center gap-2 rounded-lg border text-sm transition-colors bg-[var(--k-bg)] hover:bg-[var(--k-bg-mute)]";
export function WorkspaceMenu() {
  const [open, setOpen] = useState(false), shut = () => setOpen(false);
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="flex h-8 max-w-full items-center gap-2 rounded-lg px-2 text-sm font-semibold transition-colors hover:bg-[var(--k-bg-mute)] aria-expanded:bg-[var(--k-bg-select)]"><Letter /><span className="truncate">Lantern Studio</span><ChevronDown className="size-4 text-[var(--k-ink-3)]" /></PopoverTrigger>
      <PopoverContent align="start" className="w-[300px] max-w-[calc(100vw-32px)] gap-0 rounded-xl p-0 text-sm shadow-[var(--k-shadow-pop)] ring-0" aria-label="Workspace">
        <div className="p-3"><div className="flex items-center gap-3"><Letter big /><div className="min-w-0"><p className="truncate text-[15px] font-semibold">Lantern Studio</p><p className="text-[13px] text-[var(--k-ink-3)]">Solo plan, 4 people</p></div></div>
          <div className="mt-3 grid grid-cols-2 gap-1.5"><button type="button" className={inner} onClick={shut}><Settings className="size-4" />Settings</button><button type="button" className={inner} onClick={shut}><Users className="size-4" />People</button></div></div>
        <div className="border-t border-[var(--k-line-soft)] p-1.5"><p className="px-2 pb-1 pt-1.5 text-[13px] text-[var(--k-ink-3)]">Manage</p>{([[Link2, "Connections"], [LayoutTemplate, "Templates"], [Workflow, "Automations"], [TagIcon, "Tags"]] as const).map(([I, n]) => <button key={n} type="button" onClick={shut} className="flex h-8 w-full items-center gap-2.5 rounded-lg px-2 text-left transition-colors hover:bg-[var(--k-bg-mute)]"><I className="size-4 text-[var(--k-ink-2)]" />{n}</button>)}</div>
        <div className="p-3 pt-1"><button type="button" onClick={shut} className={cn(inner, "w-full")}><Plus className="size-4" />New workspace</button></div>
      </PopoverContent>
    </Popover>
  );
}

/* ── Early access ── */
const TRIALS: { app: AppName; tint: string; name: string; text: string; stage: string }[] = [
  { app: "whiteboard", tint: "amber", name: "Whiteboard links", text: "Join two notes with a line, and turn either one into a task.", stage: "Beta" },
  { app: "automations", tint: "indigo", name: "Rules from a sentence", text: "Write what should happen. Check the rule before it runs.", stage: "Alpha" },
  { app: "inbox", tint: "orange", name: "Reply from the inbox", text: "Answer a comment without opening the task.", stage: "Beta" },
  { app: "docs", tint: "blue", name: "Doc history", text: "See who changed a line, and bring it back.", stage: "Beta" },
];
export function EarlyAccess() {
  const [on, setOn] = useState<string[]>(["Doc history"]);
  return (
    <div className="@container w-full"><ul className="grid gap-3 @xl:grid-cols-2">{TRIALS.map((t) => { const live = on.includes(t.name); return (
      <li key={t.name}><label className="flex h-full gap-3 rounded-xl border p-4 transition-colors hover:border-[var(--k-line-strong)]" style={{ background: `linear-gradient(120deg, var(--k-${t.tint}-bg), transparent 60%), var(--k-bg-raise)` }}>
        <SoftIcon name={t.app} size={40} /><span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-1.5 text-sm font-semibold">{t.name}<NewBadge>{t.stage}</NewBadge></span><span className="mt-1 block text-[13px] leading-[18px] text-[var(--k-ink-2)]">{t.text}</span></span>
        <Switch checked={live} onCheckedChange={(v) => setOn(v ? [...on, t.name] : on.filter((x) => x !== t.name))} aria-label={t.name} /></label></li>); })}</ul></div>
  );
}

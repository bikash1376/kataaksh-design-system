import { Link } from "react-router";
import { cn } from "@/lib/utils";

/* Page layouts, drawn as named areas. Each area names the component that fills it, and links to it. */
type Layout = { name: string; use: string; cols: string; rows: string; areas: string; parts: Record<string, [name: string, slug?: string]> };
const LAYOUTS: Layout[] = [
  { name: "My work", use: "What needs me today", cols: "1fr 1fr 1fr 1.2fr", rows: "28px 40px 126px", areas: `"t t t t" "s s s s" "m m m a"`, parts: { t: ["Title"], s: ["Stats", "stat"], m: ["Task list", "task-list"], a: ["Updates", "activity-feed"] } },
  { name: "Filtered list", use: "Finding and changing many things", cols: "1fr", rows: "28px 28px 100px 28px", areas: `"v" "f" "m" "p"`, parts: { v: ["Saved views", "saved-views"], f: ["Filter bar", "filter-bar"], m: ["Data table", "data-table"], p: ["Pagination", "pagination"] } },
  { name: "One record", use: "Everything about one thing", cols: "1.5fr 1fr", rows: "28px 28px 138px", areas: `"b b" "t t" "m a"`, parts: { b: ["Breadcrumb, title, actions", "breadcrumb"], t: ["Section nav", "section-nav"], m: ["Main"], a: ["Key facts", "key-facts"] } },
  { name: "Approvals", use: "Reading, then yes or no", cols: "1fr 2fr", rows: "28px 130px 36px", areas: `"t t" "l m" "l a"`, parts: { t: ["Waiting, done", "segmented-control"], l: ["List", "split-view"], m: ["Message and sources", "source-panel"], a: ["Approve, reject", "decision-card"] } },
  { name: "Review inbox", use: "Many small decisions", cols: "1fr", rows: "28px 52px 52px 50px", areas: `"t" "a" "b" "c"`, parts: { t: ["Tabs with counts", "tabs"], a: ["Decision card", "decision-card"], b: ["Decision card", "decision-card"], c: ["Decision card", "decision-card"] } },
  { name: "Pipeline", use: "Things that move through steps", cols: "1fr 1fr 1fr", rows: "28px 172px", areas: `"f f f" "a b c"`, parts: { f: ["Filters, list or board", "view-toolbar"], a: ["Board", "board"], b: ["Column", "board"], c: ["Column", "board"] } },
  { name: "Reports", use: "How it is going", cols: "1fr 1fr 1fr", rows: "28px 40px 70px 50px", areas: `"d d d" "a b c" "m m m" "t t t"`, parts: { d: ["Date range", "date-range-picker"], a: ["Stat", "stat"], b: ["Stat", "stat"], c: ["Stat", "stat"], m: ["Chart", "chart"], t: ["Funnel table", "funnel-table"] } },
  { name: "Long settings", use: "Many settings on one page", cols: "96px 1fr", rows: "28px 60px 64px 36px", areas: `"t t" "n a" "n b" "s s"`, parts: { t: ["Title"], n: ["Section nav", "section-nav"], a: ["Fields", "field"], b: ["Generated form", "generated-form"], s: ["Publish, with what changes", "risky-action"] } },
  { name: "Editor and result", use: "Changing rules and seeing the effect", cols: "1.6fr 1fr", rows: "28px 172px", areas: `"t t" "m a"`, parts: { t: ["Title, save status", "save-status"], m: ["Rule builder", "rule-builder"], a: ["Live result", "meter"] } },
  { name: "Setup", use: "Getting started, one step at a time", cols: "1fr 3fr 1fr", rows: "28px 130px 36px", areas: `"s s s" ". m ." ". a ."`, parts: { s: ["Stepper", "stepper"], m: ["One form", "field"], a: ["Back, continue", "button"] } },
  { name: "Builder", use: "Making something from parts", cols: "110px 1fr", rows: "28px 172px", areas: `"t t" "n m"`, parts: { t: ["Edit or read", "tabs"], n: ["Parts", "sortable-list"], m: ["Editor", "rich-text-editor"] } },
  { name: "Sign in", use: "Getting in", cols: "1fr 2fr 1fr", rows: "20px 154px 20px", areas: `". . ." ". m ." ". . ."`, parts: { m: ["Email, code, then workspace", "auth-form"] } },
];
const box = "grid min-w-0 place-items-center rounded-md bg-[var(--k-bg-mute)] px-1.5 text-center leading-tight";
export const Layouts = () => (
  <div className="grid gap-x-5 gap-y-8 sm:grid-cols-2">{LAYOUTS.map((l) => (
    <section key={l.name}><h3 className="text-sm font-semibold">{l.name}</h3><p className="mb-3 text-[13px] text-[var(--k-ink-2)]">{l.use}</p>
      <div className="grid gap-1.5 rounded-xl border p-2.5 text-[13px]" style={{ gridTemplateColumns: l.cols, gridTemplateRows: l.rows, gridTemplateAreas: l.areas }}>{Object.entries(l.parts).map(([k, [name, slug]]) => slug
        ? <Link key={k} to={`/${slug}`} style={{ gridArea: k }} className={cn(box, "font-medium transition-colors hover:bg-[var(--k-bg-press)]")}>{name}</Link>
        : <span key={k} style={{ gridArea: k }} className={cn(box, "text-[var(--k-ink-2)]")}>{name}</span>)}</div></section>))}</div>
);

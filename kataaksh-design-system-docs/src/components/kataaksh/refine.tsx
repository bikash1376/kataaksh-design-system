import { useState } from "react";
import refine from "@skill/references/refine.md?raw";
import { cn } from "@/lib/utils";
import { Button, CopyButton } from "./kit";

/* The questions come from the skill, so people and agents always see the same ones. */
const QUESTIONS = refine.replace(/\r/g, "").split("## Questions to choose from")[1].split("\n## ")[0].split("\n").filter((l) => l.startsWith("|")).slice(2).map((l) => { const [about, q, c] = l.split("|").slice(1, 4).map((x) => x.trim()); return { about, q, choices: c.split(" · ") }; });

export function RefineForm() {
  const [part, setPart] = useState(""), [got, setGot] = useState<Record<string, string>>({});
  const said = QUESTIONS.filter((q) => got[q.about]);
  const text = [`Use the Kataaksh design system to refine ${part.trim() || "this page"}.`, ...said.map((q) => `- ${q.q} ${got[q.about]}`), said.length ? "Change only what these answers cover." : "Ask me a few questions before you change anything."].join("\n");
  return (
    <div className="rounded-[20px] border p-5 sm:p-7">
      <label htmlFor="refine-part" className="text-sm font-medium">What do you want to refine?</label>
      <input id="refine-part" value={part} onChange={(e) => setPart(e.target.value)} placeholder="The plan list on the pricing page" className="mt-2 h-10 w-full rounded-lg border border-[var(--k-line-strong)] bg-transparent px-3 text-sm outline-none placeholder:text-[var(--k-ink-3)] focus-visible:ring-2 focus-visible:ring-[var(--k-blue)]" />
      <p className="mt-6 text-sm text-[var(--k-ink-2)]">Answer the ones that matter. Skip the rest.</p>
      <div className="mt-2 divide-y divide-[var(--k-line-soft)]">{QUESTIONS.map((q) => (
        <div key={q.about} role="group" aria-label={q.q} className="grid gap-2 py-3.5 text-sm sm:grid-cols-[200px_1fr] sm:gap-4"><p className="font-medium sm:pt-1">{q.q}</p>
          <div className="flex flex-wrap gap-1.5">{q.choices.map((c) => { const on = got[q.about] === c; return <button key={c} type="button" aria-pressed={on} onClick={() => setGot((g) => ({ ...g, [q.about]: on ? "" : c }))} className={cn("rounded-lg border px-2.5 py-1 transition-colors", on ? "border-[var(--k-ink)] bg-[var(--k-ink)] text-[var(--k-on-ink)]" : "hover:bg-[var(--k-bg-soft)]")}>{c}</button>; })}</div>
        </div>))}</div>
      <div className="mt-4 rounded-xl bg-[var(--k-bg-soft)] p-4"><div className="flex min-h-8 items-center justify-between gap-3"><p className="text-sm font-semibold">Send this to your agent</p><div className="flex items-center gap-1">{(said.length > 0 || part) && <Button variant="ghost" size="sm" onClick={() => { setGot({}); setPart(""); }}>Clear</Button>}<CopyButton value={text} label="Copy message" /></div></div>
        <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[var(--k-ink-2)]">{text}</p></div>
    </div>
  );
}

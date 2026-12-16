import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { Morph } from "@/components/kataaksh/motion";

/** Where the skill is published. Change it here if it moves. */
export const INSTALL = "npx skills add bikash1376/kataaksh-design-system --skill kataaksh-design-system";

export function Install() {
  const [done, setDone] = useState(false), t = useRef(0);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = async () => { try { await navigator.clipboard.writeText(INSTALL); setDone(true); clearTimeout(t.current); t.current = window.setTimeout(() => setDone(false), 1600); } catch { /* the command can still be selected by hand */ } };
  return (
    <section aria-label="Install the skill" className="text-[13px]">
      <p className="mb-2 text-[var(--k-ink-3)]">Install the skill</p>
      <div className="rounded-lg border bg-[var(--k-bg-soft)]">
        <code className="block select-all break-words px-2.5 py-2 font-mono text-xs leading-[1.6] text-[var(--k-ink-2)]">{INSTALL.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}<span className={w.length < 10 ? "whitespace-nowrap" : undefined}>{w}</span></span>)}</code>
        <button type="button" onClick={copy} className="flex h-8 w-full items-center justify-center gap-1.5 rounded-b-[7px] border-t font-medium transition-colors hover:bg-[var(--k-bg-mute)]">{done ? <Check className="size-3.5 text-[var(--k-green-tx)]" /> : <Copy className="size-3.5" />}<Morph>{done ? "Copied" : "Copy"}</Morph></button>
      </div>
      <p role="status" className="sr-only">{done ? "Command copied" : ""}</p>
      <p className="mt-2 leading-snug text-[var(--k-ink-2)]">Run it in a terminal, then pick your agent: Claude Code, Codex, Cursor and others.</p>
    </section>
  );
}

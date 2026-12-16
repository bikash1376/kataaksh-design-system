import { createContext, useContext, useState, type ReactNode } from "react";
import { motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { IconButton } from "@/components/kataaksh/kit";

type Mode = "human" | "agent";
const Ctx = createContext<{ mode: Mode; setMode: (m: Mode) => void }>({ mode: "human", setMode: () => {} });
export const useMode = () => useContext(Ctx);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, set] = useState<Mode>(() => (localStorage.getItem("kataaksh-docs-mode") === "agent" ? "agent" : "human"));
  const setMode = (m: Mode) => { set(m); localStorage.setItem("kataaksh-docs-mode", m); };
  return <Ctx.Provider value={{ mode, setMode }}>{children}</Ctx.Provider>;
}

export function ModeToggle() {
  const { mode, setMode } = useMode();
  return (
    <div role="group" aria-label="View" className="flex rounded-lg bg-[var(--k-bg-mute)] p-[3px]">
      {(["human", "agent"] as const).map((m) => (
        <button key={m} aria-pressed={mode === m} onClick={() => setMode(m)} className={cn("relative h-[26px] rounded-md px-3 text-[13px] font-medium capitalize", mode === m ? "text-[var(--k-ink)]" : "text-[var(--k-ink-2)]")}>
          {mode === m && <motion.span layoutId="mode" className="absolute inset-0 rounded-md bg-[var(--k-thumb)] shadow-[var(--k-shadow-raise)]" transition={{ type: "spring", bounce: 0.12, duration: 0.4 }} />}
          <span className="relative">{m}</span>
        </button>
      ))}
    </div>
  );
}

/** Follows the system until someone picks. index.html applies the class before first paint. */
export function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains("dark"));
  const flip = () => {
    const next = !dark, root = document.documentElement;
    root.classList.add("k-no-transition");
    root.classList.toggle("dark", next);
    localStorage.setItem("kataaksh-theme", next ? "dark" : "light");
    setDark(next);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("k-no-transition")));
  };
  return <IconButton label={dark ? "Use light theme" : "Use dark theme"} size={32} onClick={flip}>{dark ? <Sun /> : <Moon />}</IconButton>;
}

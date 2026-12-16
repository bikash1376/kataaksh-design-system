import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CircleAlert, CirclePlus, Eye as Show, EyeOff, KeyRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { Turn } from "./motion";
import { BrandMark, Button } from "./kit";

/* ── Sign in and sign up. One component, two modes. Separate from Field and Contact form. ── */
const Google = () => <svg aria-hidden viewBox="0 0 24 24" className="size-[18px]"><path fill="#4285f4" d="M23 12.300c0-.8-.1-1.600-.2-2.300H12v4.500h6.200a5.300 5.300 0 0 1-2.300 3.500v2.900h3.700c2.200-2 3.400-5 3.400-8.600Z" /><path fill="#34a853" d="M12 23.500c3.100 0 5.700-1 7.600-2.800l-3.700-2.900c-1 .7-2.400 1.100-3.900 1.100-3 0-5.500-2-6.400-4.700H1.800v3a11.500 11.500 0 0 0 10.200 6.300Z" /><path fill="#fbbc05" d="M5.600 14.200a6.900 6.900 0 0 1 0-4.400v-3H1.800a11.500 11.500 0 0 0 0 10.400l3.800-3Z" /><path fill="#ea4335" d="M12 5.100c1.700 0 3.200.6 4.400 1.700l3.300-3.300A11.500 11.500 0 0 0 1.800 6.800l3.800 3C6.500 7.100 9 5.100 12 5.100Z" /></svg>;
const Provider = ({ icon, children, onClick }: { icon: ReactNode; children: ReactNode; onClick: () => void }) => <button type="button" onClick={onClick} className="grid h-10 w-full grid-cols-[18px_1fr_18px] items-center gap-2 rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3 text-sm font-medium transition-colors hover:border-[color-mix(in_srgb,var(--k-blue)_40%,var(--k-line-strong))] hover:bg-[var(--k-blue-bg)]">{icon}<span>{children}</span></button>;

export function AuthForm({ initial = "in", level: H = "h2" }: { initial?: "in" | "up"; level?: "h1" | "h2" | "h3" }) {
  const [mode, setMode] = useState(initial), [er, setEr] = useState<Record<string, string>>({}), [show, setShow] = useState(false), [state, setState] = useState<"idle" | "busy" | string>("idle");
  const t = useRef(0), up = mode === "up";
  useEffect(() => () => clearTimeout(t.current), []);
  const go = (how: string) => { setState("busy"); t.current = window.setTimeout(() => setState(how), 900); };
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = e.currentTarget, v = (n: string) => String(new FormData(f).get(n) ?? "").trim(), x: Record<string, string> = {};
    if (up && !v("name")) x.name = "Add your name";
    if (!/^\S+@\S+\.\S+$/.test(v("email"))) x.email = "Use a full address, like meera@lantern.studio";
    if (up ? v("password").length < 8 : !v("password")) x.password = up ? "Use 8 characters or more" : "Add your password";
    setEr(x);
    const first = Object.keys(x)[0];
    if (first) (f.elements.namedItem(first) as HTMLElement).focus(); else go(v("email"));
  };
  const swap = () => { setMode(up ? "in" : "up"); setEr({}); setShow(false); };
  const field = (name: string, label: string, auto: string, type = "text") => (
    <div><div className="mb-1.5 flex justify-between text-sm"><label htmlFor={`au-${name}`} className="font-medium">{label}</label>{name === "password" && !up && <a href="#main" onClick={(e) => e.preventDefault()} className="text-[var(--k-indigo)] hover:underline">Forgot it?</a>}</div>
      <div className="relative"><input id={`au-${name}`} name={name} type={type} autoComplete={auto} aria-invalid={!!er[name] || undefined} aria-describedby={er[name] ? `au-${name}-e` : undefined} className={cn("h-10 w-full rounded-lg border border-[var(--k-line-strong)] bg-[var(--k-bg-raise)] px-3 text-base outline-none focus:border-[var(--k-blue)] focus:ring-3 focus:ring-[#0091ff33] aria-invalid:border-[var(--k-red-tx)] sm:text-sm", name === "password" && "pr-11")} />
        {name === "password" && <button type="button" aria-label={show ? "Hide password" : "Show password"} aria-pressed={show} onClick={() => setShow(!show)} className="absolute right-1 top-1 grid size-8 place-items-center rounded-md text-[var(--k-ink-2)] hover:bg-[var(--k-bg-mute)]">{show ? <EyeOff className="size-4" /> : <Show className="size-4" />}</button>}</div>
      {er[name] && <p id={`au-${name}-e`} className="mt-1.5 flex items-center gap-1.5 text-[13px] text-[var(--k-red-tx)]"><CircleAlert className="size-3.5 shrink-0" />{er[name]}</p>}</div>
  );
  return (
    <div className="relative isolate w-full overflow-hidden px-5 pb-10 pt-16">
      <span aria-hidden className="absolute inset-x-0 top-0 -z-10 h-60" style={{ background: "var(--k-wash-top)" }} />
      <div className="mx-auto w-full max-w-[360px]">
        <div className="text-center"><BrandMark className="mx-auto size-11" /><H className="mt-4 font-display text-2xl font-[650] tracking-[-.035em]">{up ? "Create your workspace" : "Sign in to Kataaksh"}</H>
          <p className="mt-1.5 text-sm text-[var(--k-ink-2)]">{up ? "Have an account?" : "New here?"} <button type="button" onClick={swap} className="font-medium text-[var(--k-indigo)] hover:underline">{up ? "Sign in" : "Create an account"}</button></p></div>
        {state !== "idle" && state !== "busy" ? <div role="status" className="py-10 text-center text-sm"><p className="font-semibold">You're in</p><p className="mt-1 text-[var(--k-ink-2)]">Signed in with {state}.</p><Button variant="outline" className="mt-4" onClick={() => setState("idle")}>Start again</Button></div> : <>
          <div className="mt-7 space-y-2"><Provider icon={<Google />} onClick={() => go("Google")}>Continue with Google</Provider>{!up && <Provider icon={<KeyRound className="size-4 justify-self-center text-[var(--k-ink-2)]" />} onClick={() => go("single sign-on")}>Continue with single sign-on</Provider>}</div>
          <div className="my-5 flex items-center gap-3 text-[13px] text-[var(--k-ink-3)] before:h-px before:flex-1 before:bg-[var(--k-line)] after:h-px after:flex-1 after:bg-[var(--k-line)]">or</div>
          <form noValidate onSubmit={submit} className="space-y-4">{up && field("name", "Full name", "name")}{field("email", "Work email", "email", "email")}{field("password", "Password", up ? "new-password" : "current-password", show ? "text" : "password")}
            <Button type="submit" size="lg" loading={state === "busy"} className="w-full">{up ? "Create account" : "Sign in"}</Button></form>
          {up && <p className="mt-5 text-balance text-center text-[13px] leading-relaxed text-[var(--k-ink-3)]">By continuing you agree to the <a href="#main" onClick={(e) => e.preventDefault()} className="text-[var(--k-ink-2)] underline underline-offset-2">terms</a> and <a href="#main" onClick={(e) => e.preventDefault()} className="text-[var(--k-ink-2)] underline underline-offset-2">privacy policy</a>.</p>}</>}
      </div>
    </div>
  );
}

/* ── Expandable chip ── */
const CHIPS = [["Remembers", "Scout keeps what you told it about the project, and you can read or delete any of it."], ["Works while you sleep", "New tasks are sorted by the time you open the list."], ["Asks first", "It suggests changes. Nothing moves until someone says yes."], ["Knows your docs", "It reads the briefs and notes you have access to, and links to them."]];
export function ExpandableChips({ items = CHIPS }: { items?: string[][] }) {
  const [open, setOpen] = useState<string | null>(null), spring = { type: "spring", bounce: 0.1, duration: 0.4 } as const;
  return (
    <ul className="flex w-full max-w-[330px] flex-col items-start gap-2">{items.map(([name, text]) => { const on = open === name, id = `chip-${name.replace(/\W/g, "")}`; return (
      <motion.li layout key={name} transition={spring} style={{ borderRadius: 19 }} className={cn("overflow-hidden transition-colors duration-200", on ? "w-full bg-[var(--k-bg-soft)]" : "bg-[var(--k-bg-soft)] hover:bg-[var(--k-bg-mute)]")}>
        <motion.div layout="position" transition={spring}>
          <button type="button" aria-expanded={on} aria-controls={on ? id : undefined} onClick={() => setOpen(on ? null : name)} className={cn("flex h-[38px] items-center gap-2 rounded-[19px] pl-4 pr-2.5 text-left text-[15px] font-medium -outline-offset-2", on && "w-full justify-between")}>{name}<Turn on={on} by={45} className="text-[var(--k-ink-2)]"><CirclePlus className="size-4" strokeWidth={1.75} /></Turn></button>
          <AnimatePresence initial={false}>{on && <motion.p id={id} initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.12 } }} exit={{ opacity: 0, transition: { duration: 0.05 } }} className="px-4 pb-4 pt-0.5 text-[15px] leading-relaxed text-[var(--k-ink-2)]">{text}</motion.p>}</AnimatePresence>
        </motion.div>
      </motion.li>); })}</ul>
  );
}

import { useId, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { LayoutGroup, motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion } from "motion/react";
import { ArrowRight, CalendarDays, ListFilter, Pause, PenLine, Play, Search, NotebookPen } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandMark, Button, LetterMark, StatusIcon } from "./kit";
import { Mark, MARKS, SubscribeForm } from "./cards";
import { ProductFrame, TASKS, TaskCard, WorkSidebar, AppRail } from "./work";

/* Pieces for the last ask on a page. Mix a ground, a picture and a layout. These are starting points, not a fixed set. */
const GROUND = {
  night: "bg-black text-white",
  ink: "bg-[#202020] text-white",
  glance: "k-grain bg-[image:var(--k-grad-stage)] text-white",
  soft: "bg-[var(--k-bg-hover)] text-[var(--k-ink)]",
};
export const CtaStage = ({ ground, className, children }: { ground: keyof typeof GROUND; className?: string; children: ReactNode }) => (
  <div className="@container"><section className={cn("relative isolate overflow-hidden rounded-[20px] @xl:rounded-[35px]", GROUND[ground], className)}>{children}</section></div>
);
const OUT = [0.22, 1, 0.36, 1] as const;
/** Rises into place once, when first seen. */
const Rise = ({ delay = 0, y = 40, className, style, children }: { delay?: number; y?: number; className?: string; style?: CSSProperties; children: ReactNode }) => <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay, ease: OUT }} className={className} style={style}>{children}</motion.div>;
/** The product as a picture: real parts, not pressable, read by nobody twice. */
const Still = ({ className, style, children }: { className?: string; style?: CSSProperties; children: ReactNode }) => <div aria-hidden inert className={cn("light text-[var(--k-ink)]", className)} style={style}><LayoutGroup id={useId()}>{children}</LayoutGroup></div>;

const Phone = () => (
  <div className="dark w-[216px] rounded-t-[34px] border-[5px] border-b-0 border-black bg-[var(--k-bg)] px-3.5 pb-10 pt-4 text-left text-[var(--k-ink)] shadow-[var(--k-shadow-pop)] ring-1 ring-white/30">
    <p className="flex items-center gap-2 text-sm font-semibold"><LetterMark text="L" />Lantern Studio</p>
    <div className="mt-4 grid grid-cols-2 gap-2 text-xs">{[["Today", "3 tasks", "indigo"], ["Replies", "2 new", "plum"]].map(([t, n, h]) => <div key={t} className="rounded-xl p-2.5" style={{ background: `var(--k-${h}-bg)` }}><p className="font-semibold">{t}</p><p className="mt-0.5 text-[var(--k-ink-2)]">{n}</p></div>)}</div>
    <ul className="mt-4 space-y-3 text-[13px]">{TASKS.slice(0, 4).map((t) => <li key={t.id} className="flex items-center gap-2"><StatusIcon status={t.status} className="size-4" /><span className="truncate">{t.name}</span></li>)}</ul>
  </div>
);

/** Words only, in the middle. Any ground. */
export const CtaCentred = ({ ground = "night", eyebrow, title, action, second }: { ground?: keyof typeof GROUND; eyebrow?: string; title: string; action: string; second?: string }) => { const soft = ground === "soft"; return (
  <CtaStage ground={ground} className="px-6 py-16 text-center @3xl:py-20">
    {ground === "night" && <span aria-hidden className="absolute -bottom-40 left-1/2 -z-10 h-56 w-[80%] -translate-x-1/2 rounded-[50%] opacity-60 blur-[60px]" style={{ background: "linear-gradient(90deg,#0091ff,#6647f0 36%,#ff02f0 70%,#fc6d2d)" }} />}
    {eyebrow && <p className={cn("text-balance font-mono text-[19px] font-bold uppercase leading-snug", soft && "text-[var(--k-ink-2)]")}>{eyebrow}</p>}
    <h2 className="k-h2 mx-auto mt-4 max-w-[20ch]">{title}</h2>
    <div className="mt-8 flex flex-wrap items-center justify-center gap-2"><Button variant={soft ? "primary" : "night"} size="xl">{action}</Button>{second && <Button size="xl" className={cn("bg-transparent text-[19px] font-bold", soft ? "text-[var(--k-ink)] enabled:hover:bg-[var(--k-bg-mute)]" : "text-white enabled:hover:bg-white/15")}>{second}<ArrowRight /></Button>}</div>
  </CtaStage>); };

/** Glance ground, words on top, the product rising from the bottom edge. */
export const CtaProduct = () => (
  <CtaStage ground="glance" className="px-5 pt-14 text-center @3xl:pt-16">
    <span className="mx-auto grid size-[72px] place-items-center rounded-[20px] bg-white shadow-[0_12px_28px_rgb(0_0_0/.22),inset_0_-3px_8px_rgb(5_136_240/.25)]"><BrandMark className="size-10 text-[#202020]" /></span>
    <h2 className="k-h1 mx-auto mt-6 max-w-[15ch]">See what's stuck at a glance</h2>
    <Button variant="night" size="xl" className="mt-7">Start a workspace</Button>
    <div className="relative mx-auto mt-12 h-[250px] max-w-[900px] @3xl:h-[330px]">
      <Rise className="absolute left-0 top-0 w-[820px] max-w-none rounded-t-[26px] bg-white/25 p-1.5 pb-0 ring-1 ring-white/40 @3xl:w-[calc(100%-24px)]"><Still><ProductFrame id="cta-p" className="rounded-b-none border-0 shadow-none" /></Still></Rise>
      <Rise delay={0.15} y={70} className="absolute right-0 top-12 hidden @2xl:block"><Still><Phone /></Still></Rise>
      <span aria-hidden className="pointer-events-none absolute -inset-x-[50cqw] bottom-0 h-24 bg-[linear-gradient(transparent,rgb(58_94_240/.75))]" />
    </div>
  </CtaStage>
);

const CAST = [["Sorter", "green", 0.72, "0%", ListFilter], ["Note taker", "blue", 0.86, "18%", NotebookPen], ["Scout", "orange", 1.2, "50%", Search], ["Release writer", "violet", 0.86, "82%", PenLine], ["Planner", "pink", 0.72, "100%", CalendarDays]] as const;
/** One member of the cast: shoulders in their own colour, and the icon of their job for a face. Swap in real cut-out photographs when you have them. */
const Bust = ({ hue }: { hue: string }) => { const id = useId(), c = `var(--k-app-${hue})`; return (
  <svg viewBox="0 0 220 230" className="block w-full overflow-visible"><defs>
    <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1"><stop stopColor={`color-mix(in srgb, ${c} 82%, white)`} /><stop offset="1" stopColor={`color-mix(in srgb, ${c} 84%, black)`} /></linearGradient>
    <radialGradient id={`${id}h`} cx=".35" cy=".15" r="1"><stop stopColor="#4a4a4a" /><stop offset=".55" stopColor="#1f1f1f" /><stop offset="1" stopColor="#0c0c0c" /></radialGradient></defs>
    <path d="M6 232c0-52 30-74 70-82l12-18h44l12 18c40 8 70 30 70 82Z" fill={`url(#${id}b)`} /><path d="M80 148c8 14 52 14 60 0l-8-18H88Z" fill={`color-mix(in srgb, ${c} 66%, black)`} />
    <rect x="48" y="12" width="124" height="124" rx="38" fill={`url(#${id}h)`} /><rect x="48.750" y="12.750" width="122.500" height="122.500" rx="37.250" fill="none" stroke="#fff" strokeOpacity=".16" strokeWidth="1.500" />
  </svg>); };
/** Glance ground, big words, a cast standing along the bottom. */
export const CtaCast = () => (
  <CtaStage ground="glance" className="px-5 pt-14 text-center @3xl:pt-20">
    <h2 className="k-hero mx-auto max-w-[12ch]">Meet the night shift</h2><p className="mx-auto mt-4 max-w-[34ch] text-balance text-[19px] font-bold leading-snug">Agents that sort, write and chase while you sleep.</p>
    <div className="relative mx-auto mt-10 h-[236px] max-w-[940px] @xl:h-[230px] @3xl:h-[300px]">{CAST.map(([name, hue, size, at, I], i) => { const d = Math.abs(i - 2); return (
      <div key={name} className={cn("absolute bottom-0 w-[46%] @xl:w-[31%]", d === 2 && "hidden @xl:block")} style={{ left: at, translate: `-${at} 0`, zIndex: 3 - d }}><Rise delay={d * 0.1} y={90}><div aria-hidden className="relative origin-bottom" style={{ scale: size }}><Bust hue={hue} /><I className="absolute left-1/2 top-[32%] size-[26%] text-white -translate-x-1/2 -translate-y-1/2" /></div></Rise></div>); })}
      <Button variant="night" size="xl" className="absolute bottom-4 left-1/2 z-10 @xl:bottom-7 -translate-x-1/2 shadow-[0_8px_24px_rgb(0_0_0/.25)]">Try an agent</Button></div>
  </CtaStage>
);

/** Slow line of logos, right to left. Stops under the pointer, off screen, with the button, and for people who ask for less motion. */
export function LogoLine({ speed = 26 }: { speed?: number }) {
  const box = useRef<HTMLDivElement>(null), set = useRef<HTMLDivElement>(null), x = useMotionValue(0), seen = useInView(box), still = useReducedMotion();
  const [held, setHeld] = useState(false), over = useRef(false);
  useAnimationFrame((_, ms) => { const w = set.current?.offsetWidth; if (!w || !seen || held || still || over.current) return; const n = x.get() - (Math.min(ms, 50) / 1000) * speed; x.set(n <= -w ? n + w : n); });
  const row = (hide?: boolean) => <div ref={hide ? undefined : set} aria-hidden className={cn("flex shrink-0 items-center gap-14 pr-14", still && "flex-wrap gap-y-4 pr-0")}>{MARKS.map((m) => <Mark key={m[0]} m={m} />)}</div>;
  return (
    <div ref={box} className="group/line relative" onPointerEnter={() => (over.current = true)} onPointerLeave={() => (over.current = false)}>
      <ul className="sr-only">{MARKS.map(([n]) => <li key={n}>{n}</li>)}</ul>
      <div className={cn("overflow-hidden text-white/85", !still && "[mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]")}><motion.div style={{ x }} className={cn("flex", !still && "w-max")}>{row()}{!still && row(true)}</motion.div></div>
      {!still && <button type="button" aria-label={held ? "Play logos" : "Pause logos"} onClick={() => setHeld(!held)} className="absolute -right-1 top-1/2 grid size-7 -translate-y-1/2 place-items-center rounded-md bg-black/30 text-white opacity-0 transition-opacity focus-visible:opacity-100 group-hover/line:opacity-100 [@media(hover:none)]:opacity-100">{held ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}</button>}
    </div>
  );
}
/** Glance ground, one low strip: words left, button right, logos passing below. */
export const CtaStrip = () => (
  <CtaStage ground="glance" className="px-6 py-12 @3xl:px-11 @4xl:px-14 @4xl:py-16">
    <div className="mb-10 flex flex-wrap items-center justify-between gap-6"><h2 className="font-display text-[clamp(28px,4.6cqw,44px)] font-[650] leading-tight tracking-[-.04em]">Give the list a night off</h2><Button variant="night" size="xl">Start a workspace<ArrowRight /></Button></div>
    <LogoLine />
  </CtaStage>
);

/** Soft ground for a small ask: one field, with the product fading out beside it. */
export const CtaNewsletter = () => (
  <CtaStage ground="soft" className="px-6 py-10 @3xl:px-11 @3xl:py-12">
    <div className="relative z-10 max-w-[440px]"><h2 className="k-h3">One good idea, every other Friday</h2><p className="mb-7 mt-2 text-[15px] text-[var(--k-ink-2)]">Short notes on planning and shipping.</p><SubscribeForm /></div>
    <div aria-hidden inert className="absolute inset-y-0 right-0 -z-10 hidden w-[52%] [mask-image:linear-gradient(90deg,transparent_4%,#000_55%)] @3xl:block"><div className="absolute left-[6%] top-1/2 flex w-[640px] -translate-y-1/2 items-start gap-4" style={{ transform: "translateY(-50%) rotate(-30deg) skewX(-16deg)" }}><LayoutGroup id="cta-news">
      <div className="mt-6 w-[230px] space-y-4"><TaskCard task={TASKS[4]} /><TaskCard task={TASKS[0]} /><TaskCard task={TASKS[2]} /></div><AppRail labels /><div className="overflow-hidden rounded-xl border shadow-[var(--k-shadow-card)]"><WorkSidebar /></div></LayoutGroup></div></div>
  </CtaStage>
);

/** Ink ground. The product leans in from the right and breaks out of the top edge. */
export const CtaSide = () => (
  <div className="@container"><div className="relative isolate @3xl:pt-16">
    <section className="rounded-[20px] bg-[#202020] px-6 py-12 text-white @xl:rounded-[35px] @3xl:px-14 @3xl:py-14"><div className="max-w-[400px]">
      <h2 className="k-h2">See your own work <span className="text-[#969696]">in one list</span></h2><p className="mt-4 text-[17px] leading-snug text-[var(--k-night-ink-2)]">Show us one project. We set it up with you on the call.</p>
      <div className="mt-7 flex flex-wrap items-center gap-2"><Button variant="night" size="lg">Book a demo</Button><Button size="lg" className="bg-transparent text-white enabled:hover:bg-white/10">Ask a question</Button></div></div></section>
    <div className="pointer-events-none absolute inset-0 hidden overflow-hidden rounded-b-[35px] [mask-image:linear-gradient(90deg,#000_78%,transparent)] @3xl:block">
      <Rise y={30} className="absolute left-[56%] top-7"><Still className="w-[860px] origin-top-left" style={{ transform: "skewY(-6deg) skewX(24deg) scale(.82)" }}><ProductFrame id="cta-b" /></Still></Rise></div>
  </div></div>
);

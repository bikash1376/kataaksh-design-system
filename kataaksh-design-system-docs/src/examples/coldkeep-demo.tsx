import { useState } from "react";
import { CircleCheck, Pause, Phone as PhoneIcon, Play, Snowflake, TriangleAlert } from "lucide-react";
import { Avatar, Button } from "@/components/kataaksh/kit";
import { LockScreen, Notification, Phone, Stage, type Act } from "@skill/vendor/stageshow/kit";
import { cn } from "@/lib/utils";
import { Mark } from "./coldkeep";

/* The story, in beats. `p` drives the dot, the line and the number together, so they can never disagree.
   1 a steady load (p 0)   2 it warms (p 0 to 1)   3 the alert, and the cursor calls Imran
   4 his phone rings, he fixes it (p 1 to 2)   5 cold again, hold, start over behind a fade */
type S = { p: number; alert: boolean; calling: boolean; fixed: boolean; away: boolean };
const START: S = { p: 0, alert: false, calling: false, fixed: false, away: false }, POSTER: S = { p: 2, alert: true, calling: true, fixed: true, away: false };
const POINTS: [number, number][] = [[0, 4.6], [1, 4.2], [2, 4.5], [3, 4], [4, 4.3], [5, 4.1], [5.8, 4.4], [6.6, 5.4], [7.3, 6.5], [7.8, 7.1], [8.3, 6.9], [9, 5.8], [9.7, 4.9], [10.4, 4.4], [11, 4.2]];
const temp = (h: number) => { const i = Math.max(1, POINTS.findIndex(([x]) => x >= h)), [a, u] = POINTS[i - 1], [b, v] = POINTS[i], k = Math.min(1, Math.max(0, (h - a) / (b - a))); return u + (v - u) * k * k * (3 - 2 * k); };
const hourOf = (p: number) => (p <= 1 ? 5.6 + p * 2.2 : 7.8 + (p - 1) * 3.2), deg = (t: number) => `${t.toFixed(1).replace("-", "−")}°`;
const clock = (h: number) => { const m = Math.round((19.8 + h) * 60) % 1440; return `${String(Math.floor(m / 60)).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`; };

async function script(a: Act<S>) {
  const run = async (from: number, to: number, ms: number) => { const n = Math.round(ms / 33); for (let i = 1; i <= n; i++) { const k = i / n, e = k < 0.5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; a.put({ p: from + (to - from) * e }); await a.wait(33); } };
  await a.wait(900);
  await run(0, 1, 2400);
  a.mark("alert"); await a.set({ alert: true });
  await a.wait(900);
  await a.click("call");
  await a.set({ calling: true });
  await a.wait(500);
  await a.move("rest");
  await a.wait(900);
  a.mark("fixed"); await a.set({ fixed: true });
  await run(1, 2, 2200);
  await a.wait(2800);
  await a.set({ away: true });
  await a.wait(300);
  await a.snap({ ...START, away: true });
  await a.set({ away: false });
  await a.wait(300);
}

function Line({ p, w, h }: { p: number; w: number; h: number }) {
  const L = 34, R = 18, T = 14, B = 26, x = (v: number) => L + (v / 11.6) * (w - L - R), y = (t: number) => T + ((9.4 - t) / 8.6) * (h - T - B), now = hourOf(p), t = temp(now), warm = t > 6.4;
  const d = Array.from({ length: 121 }, (_, i) => (now * i) / 120).map((v, i) => `${i ? "L" : "M"}${x(v).toFixed(1)} ${y(temp(v)).toFixed(1)}`).join("");
  return (
    <svg width={w} height={h} className="block overflow-visible">
      <rect x={L} y={y(8)} width={w - L - R} height={y(2) - y(8)} rx={6} fill="var(--k-green-bg)" />
      {[8, 2].map((v) => <text key={v} x={L - 8} y={y(v) + 4} textAnchor="end" className="fill-[var(--k-ink-2)] text-xs tabular-nums">{v}°</text>)}
      {[[0, "Pune", "start"], [5, "Aurangabad", "middle"], [11.6, "Akola", "end"]].map(([v, n, anchor]) => <text key={n} x={x(v as number)} y={h - 6} textAnchor={anchor as "start"} className="fill-[var(--k-ink-2)] text-xs">{n}</text>)}
      <path d={d} fill="none" stroke="var(--k-blue)" strokeWidth={2.5} strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={x(now)} cy={y(t)} r={6} fill={warm ? "var(--k-blocked-fill)" : "var(--k-blue)"} stroke="var(--k-bg-raise)" strokeWidth={2.5} />
    </svg>
  );
}

const TRUCKS = [["Ice cream", "Mumbai to Surat", "−22.4°"], ["Cut roses", "Nashik to Hyderabad", "2.7°"], ["Chocolate", "Hosur to Kochi", "14.1°"]];

/** Coldkeep working, in fourteen seconds. The words for screen readers are in the figure's label. */
export function ColdkeepDemo() {
  const [on, setOn] = useState(() => !matchMedia("(prefers-reduced-motion: reduce)").matches);
  return (
    <div className="relative">
      <div role="img" aria-label="Coldkeep on a planner's screen. A box of vaccines between Pune and Akola warms to 7.1 degrees. The planner calls the driver, Imran, who restarts the cooler, and the box cools to 4.2 degrees.">
        <div aria-hidden inert>
          <Stage<S> key={String(on)} width={1080} height={520} compact={{ below: 860, width: 358, height: 490 }} fill initial={on ? START : POSTER} poster={POSTER} script={on ? script : undefined} cursor={on ? { at: { wide: "rest", compact: "rest" } } : undefined} className="ck-demo overflow-x-clip border-b"
            tokens={{ "--ss-font": "var(--k-font-ui, Inter, sans-serif)", "--ss-surface": "var(--k-bg-raise)", "--ss-well": "transparent" }}>
            {(s, _rect, layout) => {
              const small = layout === "compact", t = temp(hourOf(s.p)), hot = t > 6.4, cold = s.fixed && s.p > 1.6;
              return <>
                <div className={cn("absolute overflow-hidden border bg-[var(--k-bg-raise)] text-[var(--k-ink)] shadow-[var(--k-shadow-frame)]", small ? "left-0 top-0 h-[490px] w-[358px] rounded-t-2xl rounded-b-none" : "left-0 top-0 h-[520px] w-[900px] rounded-t-[20px] rounded-b-none")}>
                  <div className="flex h-12 items-center gap-2 border-b px-5 text-sm"><Mark className="size-5" /><span className="font-semibold">Tonight</span><span className="text-[var(--k-ink-2)]">4 trucks</span></div>
                  <div className={cn("grid h-full", !small && "grid-cols-[232px_1fr]")}>
                    {!small && <div className="space-y-1 border-r bg-[var(--k-bg-soft)] p-3 text-sm">
                      <div className="rounded-xl bg-[var(--k-bg-raise)] p-3 shadow-[var(--k-shadow-raise)]"><div className="flex justify-between font-semibold"><span>Vaccines</span><span className="tabular-nums">{deg(t)}</span></div><div className="text-[13px] text-[var(--k-ink-2)]">Pune to Nagpur</div></div>
                      {TRUCKS.map(([n, r, c]) => <div key={n} className="rounded-xl p-3"><div className="flex justify-between font-semibold"><span>{n}</span><span className="font-normal tabular-nums text-[var(--k-ink-2)]">{c}</span></div><div className="text-[13px] text-[var(--k-ink-2)]">{r}</div></div>)}</div>}
                    <div className={cn("transition-opacity duration-300", small ? "p-5" : "p-6", s.away && "opacity-0")}>
                      <div className={cn("flex items-end justify-between", !small && "w-[490px]")}><div><div className="text-[13px] tabular-nums text-[var(--k-ink-2)]">{clock(hourOf(s.p))}, {small ? "vaccines" : "Pune to Nagpur"}</div><div className="font-display text-[44px] font-bold leading-[1.15] tracking-[-.04em] tabular-nums">{deg(t)}</div></div>
                        <span className={cn("mb-2 inline-flex h-7 items-center gap-1.5 whitespace-nowrap rounded-md px-2 text-sm font-medium transition-colors duration-200", hot ? "bg-[var(--k-red-bg)] text-[var(--k-red-tx)]" : cold ? "bg-[var(--k-green-bg)] text-[var(--k-green-tx)]" : "bg-[var(--k-blue-bg)] text-[var(--k-blue-tx)]")}>{hot ? <TriangleAlert className="size-4" /> : cold ? <CircleCheck className="size-4" /> : <Snowflake className="size-4" />}{hot ? (s.fixed ? "Cooling" : "Warming") : cold ? "Cold again" : "Cold"}</span></div>
                      <div className="mt-3"><Line p={s.p} w={small ? 316 : 490} h={small ? 150 : 190} /></div>
                      <div data-target="rest" className={cn("absolute size-px", small ? "left-[300px] top-[290px]" : "left-[764px] top-[300px]")} />
                      <div className={cn("mt-4 rounded-xl border p-4 text-sm transition-colors duration-300", s.alert && !s.fixed && "border-[var(--k-blocked-fill)]", small ? "w-[316px]" : "w-[490px]")}>
                        <div className="flex items-center gap-3"><Avatar person={{ name: "Imran Sheikh", role: "Driver", hue: "blue" }} size={36} /><div className="min-w-0 flex-1"><div className="font-semibold">{s.fixed ? "Imran restarted the cooler" : s.alert ? "8° in 25 minutes" : "Imran Sheikh"}</div><div className="text-[13px] text-[var(--k-ink-2)]">{s.fixed ? "Answered on the first call" : s.alert ? "Imran is driving" : "Driving, nothing to do"}</div></div>
                          <span data-target="call" data-cursor="pointer" className={cn("inline-flex h-9 w-[104px] shrink-0 items-center justify-center gap-1.5 rounded-lg text-sm font-medium transition-[background-color,color,opacity] duration-200", !s.alert && "opacity-0", s.fixed ? "bg-[var(--k-green-bg)] text-[var(--k-green-tx)]" : s.calling ? "bg-[var(--k-bg-mute)] text-[var(--k-ink)]" : "bg-[var(--k-ink)] text-[var(--k-on-ink)]")}>{s.fixed ? <CircleCheck className="size-4" /> : <PhoneIcon className="size-4" />}{s.fixed ? "Fixed" : s.calling ? "Calling" : "Call"}</span></div></div>
                    </div></div></div>
                {!small && <div className="absolute bottom-0 right-0 top-[72px]" style={{ clipPath: "inset(-60px -60px 0 -60px)" }}><Phone time={clock(hourOf(s.p))} width={290} frame="pro" dark wallpaper="linear-gradient(165deg, #16324f, #0a1220 70%)" className="shadow-[0_30px_60px_-20px_rgb(0_0_0/.45)]"><LockScreen size="satellite" stack="top" time={clock(hourOf(s.p))} date="Wednesday, December 16"><div className={cn("w-full transition-[opacity,translate] duration-500 ease-out", (!s.calling || s.away) && "-translate-y-4 opacity-0")}><Notification icon={<span className="grid size-full place-items-center rounded-[inherit] bg-[#111] text-white"><Mark className="size-5" /></span>} title="Your load is warming" body="Vaccines, now 7.1°. Stop when it's safe and restart the cooler." /></div></LockScreen></Phone></div>}
              </>;
            }}
          </Stage>
        </div>
      </div>
      <Button variant="outline" size="sm" className="mt-4" onClick={() => setOn(!on)}>{on ? <Pause /> : <Play />}{on ? "Stop the demo" : "Play the demo"}</Button>
    </div>
  );
}

import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/* Kataaksh app icons. Drawn here on a 20 grid: filled shapes on a solid tile. w = shape, k = tile showing through. */
type Hue = "green" | "teal" | "blue" | "indigo" | "violet" | "plum" | "pink" | "red" | "orange" | "amber" | "gray";
type Draw = (w: string, k: string) => ReactNode;
const r = (x: number, y: number, width: number, height: number, rx: number, fill: string) => <rect key={`${x}-${y}`} x={x} y={y} width={width} height={height} rx={rx} fill={fill} />;
const line = (d: string, stroke: string, strokeWidth: number) => <path d={d} fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />;

const SET = {
  tasks: ["green", (w) => line("M5.8 10.4l2.8 2.8 5.6-6", w, 2.2)],
  list: ["gray", (w) => [5.2, 9, 12.8].map((y) => <g key={y}>{r(4.8, y, 2, 2, 1, w)}{r(8.2, y, 7, 2, 1, w)}</g>)],
  board: ["indigo", (w) => <>{r(4.8, 4.8, 4.4, 10.4, 1.3, w)}{r(10.8, 4.8, 4.4, 6.4, 1.3, w)}</>],
  timeline: ["red", (w) => <>{r(4.4, 4.7, 6.6, 2.6, 1.3, w)}{r(7.4, 8.7, 8.2, 2.6, 1.3, w)}{r(5.8, 12.7, 5.6, 2.6, 1.3, w)}</>],
  table: ["teal", (w, k) => <>{r(4.6, 4.6, 10.8, 10.8, 2.2, w)}{r(4.6, 7.9, 10.8, 1.2, 0, k)}{r(8.3, 7.9, 1.2, 7.5, 0, k)}</>],
  calendar: ["pink", (w) => <>{r(4.4, 6.4, 11.2, 1.7, 0.85, w)}{[10, 13.2].map((y) => [4.6, 8.9, 13.2].map((x) => r(x, y, 2.2, 2.2, 0.7, w)))}</>],
  docs: ["blue", (w) => <>{r(5, 6.4, 5, 1.8, 0.9, w)}{r(5, 9.9, 10, 1.8, 0.9, w)}{r(5, 13.4, 7.4, 1.8, 0.9, w)}</>],
  notes: ["pink", (w) => <path d="M12.3 5.2l2.5 2.5-6.6 6.6-3.1.6.6-3.1Z" fill={w} stroke={w} strokeWidth=".9" strokeLinejoin="round" />],
  whiteboard: ["amber", (w) => line("M4.8 12.6c1-4 2.3-6 3.4-5.3 1.3.8-1.5 5 .2 5.6 1.5.5 2.3-4.2 3.7-3.7 1 .4-.2 2.7.9 3.1.7.2 1.5-.5 2.2-1.3", w, 1.8)],
  wiki: ["plum", (w) => <>{r(5.4, 4.2, 9.2, 1.8, 0.9, w)}{r(5.4, 7.6, 6, 1.8, 0.9, w)}{r(3.2, 15, 15.3, 1.7, 0.85, w)}</>],
  forms: ["violet", (w) => <>{r(6.8, 1.1, 6.4, 2.6, 1.3, w)}{line("M5.6 11.2l2.2 2.2 5-5.2", w, 2)}</>],
  chat: ["violet", (w, k) => <><path d="M6.2 4.8h7.6a1.9 1.9 0 0 1 1.9 1.9v4.8a1.9 1.9 0 0 1-1.9 1.9H10l-3 2.5v-2.5h-.8a1.9 1.9 0 0 1-1.9-1.9V6.7a1.9 1.9 0 0 1 1.9-1.9Z" fill={w} />{[7.3, 10, 12.7].map((x) => <circle key={x} cx={x} cy={9.1} r={0.85} fill={k} />)}</>],
  inbox: ["orange", (w, k) => <><path d="M6.6 5h6.8a1.5 1.5 0 0 1 1.5 1.2l.8 4.3v3a1.5 1.5 0 0 1-1.5 1.5H5.8a1.5 1.5 0 0 1-1.5-1.5v-3l.8-4.3A1.5 1.5 0 0 1 6.6 5Z" fill={w} />{line("M5.3 10.5h2.3l.8 1.5h3.2l.8-1.5h2.3", k, 1.3)}</>],
  video: ["red", (w) => <>{r(3.9, 6, 7.8, 8, 2, w)}<path d="M12.9 9 16 7.2v5.6L12.9 11Z" fill={w} stroke={w} strokeWidth=".7" strokeLinejoin="round" /></>],
  dashboards: ["pink", (w) => <><path d="M8.9 5.4a5 5 0 1 0 5.7 5.7H9.7a.8.8 0 0 1-.8-.8Z" fill={w} /><path d="M11 4.3a5 5 0 0 1 4.7 4.7H11.7a.7.7 0 0 1-.7-.7Z" fill={w} /></>],
  goals: ["orange", (w) => <><circle cx="10" cy="10" r="4.9" fill="none" stroke={w} strokeWidth="1.9" /><circle cx="10" cy="10" r="1.9" fill={w} /></>],
  time: ["teal", (w, k) => <><circle cx="10" cy="10" r="5.8" fill={w} />{line("M10 6.9V10l2 1.4", k, 1.6)}</>],
  automations: ["violet", (w) => <path d="M11.1 4.3 5.8 11h3.5l-.5 4.7L14.4 9h-3.7Z" fill={w} stroke={w} strokeWidth=".8" strokeLinejoin="round" />],
  mindmap: ["red", (w) => <>{line("M6 10l7.8-4.1M6 10l7.8 4.1", w, 1.5)}<circle cx="6" cy="10" r="2.1" fill={w} /><circle cx="13.8" cy="5.9" r="1.8" fill={w} /><circle cx="13.8" cy="14.1" r="1.8" fill={w} /></>],
  files: ["amber", (w) => <path d="M4.4 6.3A1.3 1.3 0 0 1 5.7 5h2.5l1.5 1.6h4.6a1.3 1.3 0 0 1 1.3 1.3v5.8a1.3 1.3 0 0 1-1.3 1.3H5.7a1.3 1.3 0 0 1-1.3-1.3Z" fill={w} />],
  people: ["blue", (w) => <><circle cx="10" cy="7.1" r="2.6" fill={w} /><path d="M4.9 15.3c.3-2.8 2.2-4.3 5.1-4.3s4.8 1.5 5.1 4.3Z" fill={w} stroke={w} strokeWidth=".6" strokeLinejoin="round" /></>],
  templates: ["plum", (w) => <>{r(4.8, 4.8, 10.4, 3.9, 1.2, w)}{r(4.8, 10.1, 4.6, 5.1, 1.2, w)}{r(10.8, 10.1, 4.4, 5.1, 1.2, w)}</>],
} satisfies Record<string, [Hue, Draw]>;

export type AppName = keyof typeof SET;
export const APP_NAMES = Object.keys(SET) as AppName[];
export const APP_HUES: Hue[] = ["green", "teal", "blue", "indigo", "violet", "plum", "pink", "red", "orange", "amber", "gray"];
/* Four things look like themselves, so their tile does too. */
const SHAPE: Partial<Record<AppName, ReactNode>> = {
  docs: <path d="M6 0h6.8a3 3 0 0 1 2.1.9l3.2 3.2a3 3 0 0 1 .9 2.1V15a5 5 0 0 1-5 5H6a5 5 0 0 1-5-5V5a5 5 0 0 1 5-5Z" />,
  calendar: <><rect x=".5" y="1.8" width="19" height="18.2" rx="5" /><rect x="4.6" width="2.4" height="5" rx="1.2" /><rect x="13" width="2.4" height="5" rx="1.2" /></>,
  forms: <rect x="1.5" y="1" width="17" height="19" rx="4.5" />,
  wiki: <rect x="1.5" width="17" height="20" rx="4" />,
};

/** The app tile: 20px in menus and tabs, 24px in large menus. Decorative; the name beside it is the label. */
export function AppIcon({ name, size = 20, className }: { name: AppName; size?: number; className?: string }) {
  const [hue, draw] = SET[name] as [Hue, Draw], k = `var(--k-app-${hue})`;
  return <svg aria-hidden viewBox="0 0 20 20" width={size} height={size} className={cn("shrink-0", className)}><g fill={k}>{SHAPE[name] ?? <rect width="20" height="20" rx="5" />}</g>{draw(hue === "amber" ? "#202020" : "#fff", k)}</svg>;
}

const PAIR: Record<Hue, string> = { green: "green", teal: "teal", blue: "blue", indigo: "blue", violet: "indigo", plum: "plum", pink: "plum", red: "red", orange: "orange", amber: "amber", gray: "gray" };
/** The soft tile: 44px tint with the shape in the darker shade. For feature lists and featured links. `neutral` drops the colour. */
export function SoftIcon({ name, size = 44, neutral }: { name: AppName; size?: number; neutral?: boolean }) {
  const [hue, draw] = SET[name] as [Hue, Draw], p = neutral ? "gray" : PAIR[hue];
  const bg = neutral ? "var(--k-bg-mute)" : `var(--k-${p}-bg)`;
  return <span aria-hidden className="grid shrink-0 place-items-center" style={{ width: size, height: size, borderRadius: size * 0.27, background: bg } as CSSProperties}><svg viewBox="3.5 3.5 13 13" width={size * 0.5} height={size * 0.5}>{draw(neutral ? "var(--k-ink)" : `var(--k-${p}-tx)`, "var(--k-bg)")}</svg></span>;
}

/** Four small tiles that stand for "all of these". */
export const AppCluster = ({ names = ["tasks", "docs", "chat"], size = 20 }: { names?: AppName[]; size?: number }) => (
  <span aria-hidden className="grid shrink-0 grid-cols-2 place-items-center" style={{ width: size, height: size, gap: size * 0.1 }}>{names.slice(0, 3).map((n) => <AppIcon key={n} name={n} size={size * 0.45} />)}<svg viewBox="0 0 20 20" width={size * 0.45} height={size * 0.45}><circle cx="10" cy="10" r="10" fill="var(--k-app-gray)" /><path d="M10 5.5v9M5.5 10h9" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" /></svg></span>
);

import { Morph } from "@/components/kataaksh/motion";
import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, CircleCheck, Menu, PhoneCall, PhoneMissed, RotateCcw, X } from "lucide-react";
import { Avatar, Button, type Person } from "@/components/kataaksh/kit";
import { RangeSlider } from "@/components/kataaksh/slider";
import { ThemeToggle } from "@/components/docs/mode";
import { cn } from "@/lib/utils";
import { Brand, DemoDialog, useWidth } from "./coldkeep";
import { ColdkeepDemo } from "./coldkeep-demo";

const deg = (n: number) => `${String(n).replace("-", "−")}°`;

/* ── One trip, two records. Hourly readings, 18:00 to 08:00 ── */
const TRIP = [4.1, 4.3, 4.4, 4.1, 4.2, 4.6, 6.8, 9.4, 10.8, 9.1, 6.2, 5, 4.6, 4.9, 5.2];
const hour = (i: number) => `${String((18 + i) % 24).padStart(2, "0")}:00`;
function TwoRecords() {
  const hot = TRIP.map((t, i) => [t, i]).filter(([t]) => t > 8).map(([, i]) => i);
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_2.1fr]">
      <div className="rounded-[20px] border p-6"><h3 className="text-lg font-[650] tracking-[-.02em]">The paper record</h3>
        <dl className="mt-6 text-[15px] [&>div]:flex [&>div]:justify-between [&>div]:border-b [&>div]:border-dashed [&>div]:py-3 [&_dt]:text-[var(--k-ink-2)]"><div><dt>Left Pune, 18:00</dt><dd className="tabular-nums">{deg(TRIP[0])}</dd></div><div><dt>Reached Nagpur, 08:00</dt><dd className="tabular-nums">{deg(TRIP[14])}</dd></div><div><dt>Limits</dt><dd>2° to 8°</dd></div></dl>
        <p className="mt-5 flex items-center gap-2 font-medium text-[var(--k-green-tx)]"><CircleCheck aria-hidden className="size-[18px]" />Accepted</p></div>
      <div className="min-w-0 rounded-[20px] border p-6"><h3 className="text-lg font-[650] tracking-[-.02em]">The same trip, hour by hour</h3>
        <ol className="mt-6 grid grid-cols-5 gap-1.5 sm:grid-cols-[repeat(15,minmax(0,1fr))] sm:gap-1">{TRIP.map((t, i) => { const bad = t > 8; return (
          <li key={i} className="text-center tabular-nums"><motion.span initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.6 }} transition={{ duration: 0.4, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }} className={cn("grid h-14 place-items-center rounded-lg text-[13px] font-semibold sm:h-[104px]", bad ? "bg-[var(--k-blocked-solid)] text-white" : "bg-[var(--k-green-bg)] text-[var(--k-green-tx)]")}>{t.toFixed(1)}</motion.span><span className={cn("mt-1.5 block text-xs text-[var(--k-ink-2)]", i % 2 && "sm:invisible")}><span className="sr-only">at </span>{hour(i).slice(0, 2)}</span></li>); })}</ol>
        <p className="mt-5 font-medium text-[var(--k-red-tx)]">Over 8° at {hot.slice(0, -1).map(hour).join(", ")} and {hour(hot[hot.length - 1])}</p></div>
    </div>
  );
}

/* ── It calls down the list ── */
const PEOPLE: (Person & { at: string; does: string })[] = [
  { name: "Imran Sheikh", role: "Driver", hue: "blue", at: "In the truck", does: "Imran stops and restarts the cooler." },
  { name: "Nisha Rao", role: "Night planner", hue: "plum", at: "Pune office", does: "Nisha sends the truck to a cold store in Akola." },
  { name: "Ravi Kumar", role: "Store manager", hue: "orange", at: "Akola, 11 minutes away", does: "Ravi opens the cold store and waits at the gate." },
];
function CallList() {
  const [n, setN] = useState(0), [got, setGot] = useState(false), out = n >= PEOPLE.length, again = () => { setN(0); setGot(false); };
  return (
    <div className="rounded-[20px] border bg-[var(--k-bg-raise)] p-5 sm:p-6">
      <ol className="space-y-2">{PEOPLE.map((x, i) => { const now = i === n && !got, missed = i < n, yes = i === n && got; return (
        <li key={x.name} className={cn("flex items-center gap-3 rounded-xl border p-3 transition-colors", now ? "border-[var(--k-ink)]" : yes ? "border-[var(--k-done-fill)] bg-[var(--k-green-bg)]" : "")}><Avatar person={x} size={40} /><div className="min-w-0 flex-1"><p className="font-semibold">{x.name}</p><p className="text-[13px] text-[var(--k-ink-2)]">{x.role}, {x.at.toLowerCase().startsWith("in") ? "in the truck" : x.at}</p></div>
          <span className={cn("flex shrink-0 items-center gap-1.5 text-[13px] font-medium", yes ? "text-[var(--k-green-tx)]" : now ? "text-[var(--k-ink)]" : "text-[var(--k-ink-2)]")}>{now && <><PhoneCall aria-hidden className="size-4" />Calling</>}{missed && <><PhoneMissed aria-hidden className="size-4" />No answer</>}{yes && <><CircleCheck aria-hidden className="size-4" />Answered</>}{i > n && "Next"}</span></li>); })}</ol>
      <p aria-live="polite" className="mt-5 min-h-12 text-[15px] leading-relaxed">{got ? PEOPLE[n].does : out ? "Nobody yet. Coldkeep starts again from Imran." : `${PEOPLE[n].name.split(" ")[0]}'s phone is ringing. What happens?`}</p>
      <div className="mt-3 flex flex-wrap gap-2">{got || out ? <Button variant="secondary" size="lg" onClick={again}><RotateCcw />{out ? "Call them again" : "Try it another way"}</Button> : <><Button size="lg" onClick={() => setGot(true)}>Answer</Button><Button variant="secondary" size="lg" onClick={() => setN(n + 1)}>Miss the call</Button></>}</div>
    </div>
  );
}

/* ── Limits: drag them and count the calls ── */
const NIGHT = Array.from({ length: 169 }, (_, i) => { const h = i / 12; return +(4.4 + Math.sin(h * 1.7) * 0.7 + Math.sin(h * 4.3) * 0.35 + 3.1 * Math.exp(-(((h - 3.1) / 0.32) ** 2)) + 2.4 * Math.exp(-(((h - 10.6) / 0.28) ** 2)) + 5.6 * Math.exp(-(((h - 7.2) / 0.75) ** 2)) - 1.9 * Math.exp(-(((h - 12.6) / 0.4) ** 2))).toFixed(2); });
function Limits() {
  const [lim, setLim] = useState<[number, number]>([4, 5]), [ref, w] = useWidth(), clip = useId(), H = 250, lo = 0, hi = 12, L = 4, R = 4, x = (i: number) => L + (i / (NIGHT.length - 1)) * (w - L - R), y = (t: number) => 10 + ((hi - t) / (hi - lo)) * (H - 20);
  const out = NIGHT.map((t) => t < lim[0] || t > lim[1]), starts = out.flatMap((o, i) => (o && !out[i - 1] ? [i] : [])), d = NIGHT.map((t, i) => `${i ? "L" : "M"}${x(i).toFixed(1)} ${y(t).toFixed(1)}`).join(""), n = starts.length, right = lim[0] === 2 && lim[1] === 8;
  const peaks = starts.map((s) => { let e = s; while (out[e + 1]) e++; return NIGHT.slice(s, e + 1).reduce((m, t, k) => (Math.abs(t - 5) > Math.abs(NIGHT[m] - 5) ? s + k : m), s); });
  const hi5 = NIGHT.indexOf(Math.max(...NIGHT)) * 5, top = { t: Math.max(...NIGHT), at: `${String((18 + Math.floor(hi5 / 60)) % 24).padStart(2, "0")}:${String(hi5 % 60).padStart(2, "0")}` };
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_300px] lg:items-center lg:gap-14">
      <div ref={ref} className="min-w-0"><svg role="img" aria-label={`Temperature through one night. With limits of ${lim[0]} to ${lim[1]} degrees there are ${n} calls.`} width={w} height={H} className="block overflow-visible">
        <defs><clipPath id={clip}><rect x={0} y={y(lim[1])} width={w} height={Math.max(0, y(lim[0]) - y(lim[1]))} /></clipPath></defs>
        <rect x={0} y={y(lim[1])} width={w} height={Math.max(0, y(lim[0]) - y(lim[1]))} rx={6} fill="var(--k-green-bg)" />
        <path d={d} fill="none" stroke="var(--k-blocked-fill)" strokeWidth={2.5} strokeLinejoin="round" /><path d={d} clipPath={`url(#${clip})`} fill="none" stroke="var(--k-blue)" strokeWidth={2.5} strokeLinejoin="round" />
        {peaks.map((i) => <circle key={i} cx={x(i)} cy={y(NIGHT[i])} r={5} fill="var(--k-blocked-fill)" stroke="var(--k-bg)" strokeWidth={2} />)}</svg>
        <div aria-hidden className="mt-2 flex justify-between text-[13px] tabular-nums text-[var(--k-ink-2)]"><span>18:00</span><span>01:00</span><span>08:00</span></div></div>
      <div><p aria-live="polite" className="font-display text-[40px] font-bold leading-none tracking-[-.04em]"><Morph>{`${n} ${n === 1 ? "call" : "calls"}`}</Morph></p><p className="mb-8 mt-3 min-h-[66px] text-[15px] leading-snug text-[var(--k-ink-2)]">{right ? `The one that mattered. At ${top.at} the box reached ${top.t.toFixed(1)}°.` : n > 3 ? "Most of these are a door opening. People stop picking up." : n === 0 ? "The box still got too warm. Nobody was told." : lim[1] > 9 ? "The call comes late, when little can be done." : "Closer. Vaccines are usually kept between 2° and 8°."}</p>
        <RangeSlider size="lg" label="Limits" min={0} max={12} value={lim} onChange={setLim} format={deg} ends={["Coldest", "Warmest"]} />
        <div className="mt-3 h-8">{!right && <Button variant="outline" onClick={() => setLim([2, 8])}>Use 2° to 8°</Button>}</div></div>
    </div>
  );
}

/* ── The record ── */
const Record = () => (
  <div className="grid overflow-hidden rounded-[20px] bg-[var(--k-bg-mute)] sm:rounded-[28px] lg:grid-cols-2">
    <div className="p-7 sm:p-12 lg:py-20"><h2 className="k-h2 max-w-[12ch]">A record the buyer can check</h2><p className="mt-5 max-w-[36ch] text-lg leading-snug text-[var(--k-ink-2)]">Send one link with each load. It shows the route, every reading, and who signed at the door.</p></div>
    <div aria-hidden className="relative min-h-[320px] overflow-hidden px-5 lg:min-h-[400px] lg:px-0"><div className="mx-auto max-w-[420px] rounded-t-[20px] border border-b-0 bg-[var(--k-bg-raise)] p-6 text-sm shadow-[var(--k-shadow-frame)] lg:absolute lg:left-0 lg:right-12 lg:top-14 lg:mx-0 lg:h-[440px] lg:max-w-none">
      <div className="flex items-start justify-between"><div><p className="text-lg font-[650] tracking-[-.02em]">Ice cream, 1,200 boxes</p><p className="text-[var(--k-ink-2)]">Mumbai to Surat, 6 hours</p></div><span className="flex shrink-0 items-center gap-1.5 whitespace-nowrap font-medium text-[var(--k-green-tx)]"><CircleCheck className="size-4" />Stayed frozen</span></div>
      <svg viewBox="0 0 400 84" className="mt-6 w-full"><rect width="400" height="66" rx="6" y="18" fill="var(--k-green-bg)" /><path d="M0 58C30 66 60 52 96 60S150 62 186 60 214 24 230 26 262 54 300 60 370 56 400 58" fill="none" stroke="var(--k-blue)" strokeWidth="2.5" strokeLinecap="round" /></svg>
      <dl className="mt-5 [&>div]:flex [&>div]:justify-between [&>div]:border-b [&>div]:border-[var(--k-line-soft)] [&>div]:py-2.5 [&_dt]:text-[var(--k-ink-2)]"><div><dt>Warmest</dt><dd className="tabular-nums">−19.1° at 08:12</dd></div><div><dt>Limit</dt><dd className="tabular-nums">−18° or colder</dd></div><div><dt>Doors open</dt><dd>9 minutes, Vapi</dd></div><div><dt>Signed by</dt><dd>Leela Menon</dd></div></dl></div></div>
  </div>
);

const QS = [["What do we have to fit?", "One sensor in each box and one small unit in the truck. The unit sends the readings."], ["What if the truck loses signal?", "The sensors keep recording. The missing part arrives when the signal does, and until then the gap shows as a gap."], ["Who decides who gets called?", "You do. Each route has its own list, in the order you choose."], ["Can a buyer see our other loads?", "No. A link opens one load and nothing else."]];
function Questions() {
  const [open, setOpen] = useState<number | null>(null);
  return <div className="border-t">{QS.map(([q, a], i) => { const on = open === i; return <div key={q} className="border-b"><h3><button id={`kq${i}`} type="button" aria-expanded={on} aria-controls={`ka${i}`} onClick={() => setOpen(on ? null : i)} className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-medium">{q}<ChevronDown aria-hidden className={cn("size-5 shrink-0 text-[var(--k-ink-2)] transition-transform duration-200", on && "rotate-180")} /></button></h3><AnimatePresence initial={false}>{on && <motion.div id={`ka${i}`} role="region" aria-labelledby={`kq${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden"><p className="max-w-[60ch] pb-6 text-base leading-relaxed text-[var(--k-ink-2)]">{a}</p></motion.div>}</AnimatePresence></div>; })}</div>;
}

const LINKS = [["#trip", "One trip"], ["#calls", "Calls"], ["#limits", "Limits"], ["#questions", "Questions"]];
const Band = ({ children, id }: { children: ReactNode; id?: string }) => <section id={id} className="mx-auto max-w-[1120px] scroll-mt-16 px-5 pt-[var(--k-section)]">{children}</section>;

export function ColdkeepV2() {
  const [drawer, setDrawer] = useState(false), [ask, setAsk] = useState(false), book = () => { setDrawer(false); setAsk(true); }, year = useMemo(() => new Date().getFullYear(), []);
  useEffect(() => { document.title = "Coldkeep, temperature tracking for refrigerated trucks"; window.scrollTo(0, 0); }, []);
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-lg bg-[var(--k-bg)] px-3 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--k-bg)_92%,transparent)] backdrop-blur" onKeyDown={(e) => e.key === "Escape" && setDrawer(false)}><div className="mx-auto flex h-[60px] max-w-[1120px] items-center gap-2 px-5">
        <a href="#main" aria-label="Coldkeep, home" className="mr-5 rounded"><Brand /></a><nav aria-label="Main" className="hidden font-display text-[15px] md:flex">{LINKS.map(([h, l]) => <a key={h} href={h} className="flex h-8 items-center rounded-lg px-2.5 hover:bg-[var(--k-bg-mute)]">{l}</a>)}</nav>
        <div className="ml-auto flex items-center gap-2"><ThemeToggle /><Button onClick={book}>Book a demo</Button><button type="button" aria-label="Menu" aria-expanded={drawer} onClick={() => setDrawer(!drawer)} className="grid size-9 place-items-center rounded-lg hover:bg-[var(--k-bg-mute)] md:hidden">{drawer ? <X className="size-5" /> : <Menu className="size-5" />}</button></div></div>
        {drawer && <nav aria-label="Main" className="absolute inset-x-0 top-[60px] border-b bg-[var(--k-bg)] px-5 pb-4 font-display text-lg md:hidden">{LINKS.map(([h, l]) => <a key={h} href={h} onClick={() => setDrawer(false)} className="flex h-12 items-center border-b border-[var(--k-line-soft)] last:border-0">{l}</a>)}</nav>}
      </header>
      <main id="main">
        <div className="mx-auto max-w-[1120px] px-5 pt-12 sm:pt-16">
          <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1.5fr_1fr] lg:items-end"><h1 className="k-hero max-w-[11ch]">Save the load while it's still cold</h1><div><p className="k-lead max-w-[36ch]">Temperature tracking for refrigerated trucks. When a box starts to warm, Coldkeep calls the person who can fix it.</p><Button size="xl" className="mt-6" onClick={book}>Book a demo</Button></div></div>
          <div className="mt-10 sm:mt-12"><ColdkeepDemo /></div>
        </div>
        <Band id="trip"><h2 className="k-h2 mb-10 max-w-[20ch]">The paperwork missed three warm hours</h2><TwoRecords /></Band>
        <Band id="calls"><div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16"><div><h2 className="k-h2 max-w-[14ch]">It calls until someone answers</h2><p className="mt-5 max-w-[40ch] text-lg leading-snug text-[var(--k-ink-2)]">Put the people who can help on a list for each route. If the driver can't pick up, the next person's phone rings.</p></div><CallList /></div></Band>
        <Band id="limits"><div className="mx-auto mb-12 max-w-[680px] text-center"><h2 className="k-h2">Only get the calls that matter</h2><p className="mt-4 text-lg leading-snug text-[var(--k-ink-2)]">This is one night in a vaccine truck. Drag the limits and see how often the phone would ring.</p></div><Limits /></Band>
        <Band><Record /></Band>
        <Band id="questions"><div className="mx-auto max-w-[760px]"><h2 className="k-h3 mb-8">Questions from people who ship cold</h2><Questions /></div></Band>
        <div className="mx-auto max-w-[1224px] px-3 py-[var(--k-section)]"><section className="relative isolate overflow-hidden rounded-[20px] bg-black px-6 py-16 text-white sm:rounded-[35px] sm:p-20"><span aria-hidden className="absolute -bottom-44 -right-24 -z-10 h-64 w-[70%] rounded-[50%] bg-[#0091ff] opacity-50 blur-[80px]" /><h2 className="k-h1 max-w-[13ch]">See it on the route that worries you</h2><Button variant="night" size="xl" className="mt-8" onClick={book}>Book a demo</Button></section></div>
      </main>
      <footer className="border-t"><div className="mx-auto flex max-w-[1120px] flex-col gap-5 px-5 py-10 text-sm text-[var(--k-ink-2)] sm:flex-row sm:items-center sm:justify-between"><span className="text-[var(--k-ink)]"><Brand /></span><p>© {year} Coldkeep, a made-up company. <Link to="/" className="underline underline-offset-2 hover:text-[var(--k-ink)]">Built with Kataaksh</Link></p></div></footer>
      <DemoDialog open={ask} onOpenChange={setAsk} />
    </>
  );
}

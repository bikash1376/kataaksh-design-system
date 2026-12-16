// Reads the skill at build time. Markdown is the source; this file only parses it.
const MD = import.meta.glob(["@skill/**/*.md", "!@skill/node_modules/**", "!@skill/vendor/**"], { query: "?raw", import: "default", eager: true }) as Record<string, string>;
import tokensCss from "@skill/tokens/tokens.css?raw";

const ROOT = "kataaksh-design-system/";
const files = Object.fromEntries(Object.entries(MD).map(([k, v]) => [k.slice(k.indexOf(ROOT) + ROOT.length), v.replace(/\r\n/g, "\n")]));

export type Item = { title: string; slug: string; group: string; file: string };
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const doc = (group: string, list: [string, string][]): Item[] => list.map(([title, file]) => ({ title, file, group, slug: title === "Introduction" ? "" : slugify(title) }));

const components: Item[] = [...files["components/index.md"].matchAll(/^## (.+)$|^\| \[(.+?)\]\((.+?)\)/gm)].reduce<{ g: string; out: Item[] }>((a, m) => {
  if (m[1]) a.g = m[1];
  else a.out.push({ title: m[2], slug: slugify(m[2]), group: a.g, file: `components/${m[3]}` });
  return a;
}, { g: "", out: [] }).out;

export const ITEMS: Item[] = [
  ...doc("Kataaksh", [["Introduction", "SKILL.md"], ["Decisions", "DECISIONS.md"], ["Facts", "FACTS.md"], ["Update an existing app", "references/existing-app.md"], ["Refine with questions", "references/refine.md"], ["Your own brand", "references/your-own-product.md"], ["Guest skills", "references/guest-skills.md"], ["Sources", "SOURCES.md"]]),
  ...doc("Foundations", [["Color", "foundations/02-color.md"], ["Typography", "foundations/03-typography.md"], ["Website and product", "foundations/16-website-and-product.md"], ["Layout", "foundations/04-layout-grid-responsive.md"],
    ["Radius and elevation", "foundations/05-radius-elevation-surfaces.md"], ["Motion", "foundations/10-motion.md"], ["States and effects", "foundations/15-states-and-effects.md"], ["Iconography", "foundations/08-iconography.md"], ["Anti-slop", "foundations/12-anti-slop.md"]]),
  ...doc("Brand", [["Brand essence", "foundations/01-brand-essence.md"], ["Gradients and light", "foundations/06-gradients-and-light.md"],
    ["Imagery", "foundations/09-imagery.md"], ["Voice and tone", "foundations/13-voice-and-tone.md"], ["Copywriting", "foundations/14-copywriting.md"]]),
  ...components,
  ...doc("Formats", [["Web pages", "formats/web-pages.md"], ["Product screens", "formats/product-screens.md"], ["QA checklist", "checklists/qa.md"]]),
];
export const GROUPS = [...new Set(ITEMS.map((i) => i.group))].map((group) => ({ group, items: ITEMS.filter((i) => i.group === group) }));
export const COMPONENT_COUNT = components.length;
const isComponent = (i: Item) => i.file.startsWith("components/");

export type Token = [name: string, value: string, dark?: string];
const [lightCss, darkCss] = tokensCss.replace(/\r\n/g, "\n").replace(/\/\*[\s\S]*?\*\//g, "").split("\n.dark {");
const read = (s: string) => [...s.matchAll(/(--k-[a-z0-9-]+)\s*:\s*([^;]+);/g)].map((m) => [m[1], m[2].replace(/\s+/g, " ").trim()] as const);
const DARK = Object.fromEntries(read(darkCss));
const TOKENS: Token[] = read(lightCss).map(([n, v]) => [n, v, DARK[n] !== v ? DARK[n] : undefined]);
const BY_PAGE: Record<string, RegExp> = {
  color: /^--k-(ink|on|bg|thumb|night|line|blue|indigo|magenta|orange|done|progress|review|blocked|open|urgent|high|normal|low|count|teal|red|plum|amber|green|gray)/,
  typography: /^--k-(font|fs|fw|ls)/, layout: /^--k-(space|section|container|nav)/, "radius-and-elevation": /^--k-(r-|shadow|ring|glow)/,
  motion: /^--k-(ease|dur)/, "gradients-and-light": /^--k-(grad|wash)/,
};

export type Rule = { level: string; text: string; because?: string };
export type Doc = {
  item: Item; summary: string; raw: string; component: boolean; origin?: string; body: string; tokens: Token[];
  styles: string[]; use: string[]; notFor: string[]; rules: Rule[]; a11y: string[]; edge: string[][]; api: string[][]; related: Item[];
};
const bullets = (s = "") => s.split("\n").filter((l) => l.startsWith("- ")).map((l) => l.slice(2));
const rows = (s = "") => s.split("\n").filter((l) => l.startsWith("|")).slice(2).map((l) => l.replace(/^\||\|$/g, "").split(/(?<!\\)\|/).map((c) => c.trim().replace(/\\\|/g, "|")));

export function getDoc(slug = ""): Doc | undefined {
  const item = ITEMS.find((i) => i.slug === slug);
  if (!item) return;
  const raw = files[item.file];
  const front = raw.match(/^---\n([\s\S]*?)\n---\n/)?.[1] ?? "";
  const meta = (k: string) => front.match(new RegExp(`^${k}: "?(.*?)"?$`, "m"))?.[1];
  const text = raw.replace(/^---\n[\s\S]*?\n---\n/, "").trim().replace(/^# .*\n+/, "");
  const component = isComponent(item);
  const lead = text.split("\n\n")[0];
  const leadIsProse = !/^[#|>\-`]/.test(lead);
  const summary = component ? meta("summary")! : slug === "" ? "See what matters at a glance. A work-management brand and UI system, written so both people and coding agents can use it." : leadIsProse ? lead.replace(/\n/g, " ").replace(/[*`]/g, "") : "";
  const sec = Object.fromEntries(text.split(/^## /m).slice(1).map((s) => [s.slice(0, s.indexOf("\n")), s.slice(s.indexOf("\n") + 1)]));
  const [use, notFor] = (sec.Usage ?? "").split("### Not for");
  return {
    item, raw, component, summary, origin: meta("origin"),
    body: !component && leadIsProse ? text.slice(lead.length).trim() : text,
    tokens: component ? rows(sec.Tokens).map((r) => [r[0].replace(/`/g, ""), r[1], r[2] === "same" || r[2] === r[1] ? undefined : r[2]] as Token) : BY_PAGE[slug] ? TOKENS.filter(([n]) => BY_PAGE[slug].test(n)) : [],
    styles: bullets(sec.Styles), use: bullets(use), notFor: bullets(notFor), a11y: bullets(sec.Accessibility), edge: rows(sec["Edge cases"]), api: rows(sec.API),
    rules: component ? bullets(sec.Rules).map((l) => { const m = l.match(/^\*\*(\w+)\*\* (.*?)(?: Because (.*))?$/)!; return { level: m[1], text: m[2], because: m[3] }; }) : [],
    related: (meta("related") ?? "").replace(/[[\]]/g, "").split(",").map((s) => ITEMS.find((i) => i.slug === s.trim() && i.slug)).filter((i): i is Item => !!i),
  };
}

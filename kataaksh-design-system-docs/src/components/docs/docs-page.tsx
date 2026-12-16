import { useEffect, useState, type ReactNode } from "react";
import { Link, useParams } from "react-router";
import ReactMarkdown, { type Components } from "react-markdown";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import remarkGfm from "remark-gfm";
import { motion } from "motion/react";
import { ChevronDown, Menu } from "lucide-react";
import { GROUPS, getDoc, type Doc, type Item, type Token } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Install } from "./install";
import { CopyButton, IconButton, Wordmark } from "@/components/kataaksh/kit";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Preview } from "@/components/previews";
import { ModeToggle, ThemeToggle, useMode } from "./mode";

const EXAMPLES = [["/examples/coldkeep-v2", "Coldkeep v2", "Landing page, with a moving demo"], ["/examples/voltyard-v2", "Voltyard v2", "Dashboard, rebuilt"], ["/examples/coldkeep", "Coldkeep", "Landing page, cold freight"], ["/examples/voltyard", "Voltyard", "Dashboard, van charging"], ["/demo", "Kataaksh", "Landing page, task management"]];
/** Checklists are for reading here, so the box is a drawing. Empty table corners are not headings. */
const MD: Components = {
  input: () => <span aria-hidden className="mr-2.5 inline-block size-3.5 rounded-[4px] border border-[var(--k-line-strong)] align-[-2px]" />,
  th: ({ children }) => (children ? <th>{children}</th> : <td className="border-b border-[var(--k-line)]" />),
};

const href = (i: Item) => `/${i.slug}`;
const Inline = ({ children }: { children: string }) => (
  <ReactMarkdown components={{ p: ({ children }) => <>{children}</>, code: ({ children }) => <code className="code-k">{children}</code>, strong: ({ children }) => <strong className="font-semibold text-[var(--k-ink)]">{children}</strong> }}>{children}</ReactMarkdown>
);

function Nav({ slug, id, onNavigate }: { slug: string; id: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Docs">
      {GROUPS.map(({ group, items }) => (
        <div key={group} className="mb-6">
          <p className="mb-1 px-2.5 text-[13px] font-semibold text-[var(--k-ink)]">{group}</p>
          <ul>
            {items.map((i) => (
              <li key={i.slug}>
                <Link to={href(i)} onClick={onNavigate} aria-current={slug === i.slug ? "page" : undefined}
                  className={cn("relative flex h-[30px] items-center rounded-lg px-2.5 text-sm transition-colors", slug === i.slug ? "font-medium text-[var(--k-ink)]" : "text-[var(--k-ink-2)] hover:bg-[var(--k-bg-soft)] hover:text-[var(--k-ink)]")}>
                  {slug === i.slug && <motion.span layoutId={id} className="absolute inset-0 rounded-lg bg-[var(--k-bg-select)]" transition={{ type: "spring", bounce: 0.12, duration: 0.4 }} />}
                  <span className="relative">{i.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} data-toc={title} className="mt-14 scroll-mt-24">
      <h2 className="mb-4 font-display text-xl font-[650] tracking-[-.025em]">{title}</h2>
      {children}
    </section>
  );
}

const LEVEL: Record<string, string> = { Must: "bg-[var(--k-indigo-bg)] text-[var(--k-indigo-tx)]", Should: "bg-[var(--k-gray-bg)] text-[var(--k-gray-tx)]", Never: "bg-[var(--k-red-bg)] text-[var(--k-red-tx)]", Use: "bg-[var(--k-green-bg)] text-[var(--k-green-tx)]", "Not for": "bg-[var(--k-gray-bg)] text-[var(--k-gray-tx)]" };
const Line = ({ tag, children }: { tag: string; children: ReactNode }) => (
  <li className="grid grid-cols-[72px_1fr] items-baseline gap-3 border-b border-[var(--k-line-soft)] py-2.5 text-[15px] leading-relaxed text-[var(--k-ink-2)] last:border-0">
    <span className={cn("w-fit rounded-md px-1.5 py-0.5 text-[13px] font-medium", LEVEL[tag])}>{tag}</span><div>{children}</div>
  </li>
);
const isPaint = (v: string) => /^(#|rgb|linear-gradient|radial-gradient)/.test(v);

const Value = ({ v, theme, wide }: { v: string; theme: "light" | "dark"; wide?: boolean }) => (
  <dd className={cn("flex min-w-0 items-start gap-2 font-mono text-[var(--k-ink-2)]", wide && "sm:col-span-2")}>
    {isPaint(v) && <span className={cn(theme, "size-4 shrink-0 overflow-hidden rounded bg-[var(--k-bg)] shadow-[var(--k-shadow-edge)]")}><span className="block size-full" style={{ background: v }} /></span>}
    <span className="min-w-0 break-words"><span className="sr-only">{wide ? "" : `${theme}: `}</span>{v}</span>
  </dd>
);

function Tokens({ tokens }: { tokens: Token[] }) {
  return (
    <dl className="text-[13px]">
      {tokens.map(([n, v, d]) => (
        <div key={n} className="grid gap-x-6 gap-y-1 border-b border-[var(--k-line-soft)] py-2 last:border-0 sm:grid-cols-[200px_1fr_1fr]">
          <dt className="font-mono">{n}</dt>
          <Value v={v} theme="light" wide={!d} />{d && <Value v={d} theme="dark" />}
        </div>
      ))}
    </dl>
  );
}

const Grid = ({ head, rows, mono }: { head: string[]; rows: string[][]; mono?: boolean }) => (
  <div className="overflow-x-auto"><table className="w-full text-left text-sm">
    <thead><tr>{head.map((h) => <th key={h} scope="col" className="border-b py-2 pr-6 font-medium text-[var(--k-ink-3)]">{h}</th>)}</tr></thead>
    <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i} className={cn("border-b border-[var(--k-line-soft)] py-2.5 pr-6 align-top", i ? "text-[var(--k-ink-2)]" : "text-[var(--k-ink)]", mono && "font-mono text-[13px]")}>{mono ? c.replace(/`/g, "") : <Inline>{c}</Inline>}</td>)}</tr>)}</tbody>
  </table></div>
);

function Human({ doc }: { doc: Doc }) {
  const preview = Preview({ slug: doc.item.slug });
  return (
    <>
      {preview && <div id="preview" data-toc="Preview" className="mt-10 scroll-mt-24"><h2 className="sr-only">Preview</h2>{preview}</div>}
      {!doc.component ? (
        <>
          {doc.body && <div id="guide" data-toc="Guidance" className="prose-k mt-12 scroll-mt-24"><ReactMarkdown remarkPlugins={[remarkGfm]} components={MD}>{doc.body}</ReactMarkdown></div>}
          {doc.tokens.length > 0 && <Section id="tokens" title="Tokens"><Tokens tokens={doc.tokens} /></Section>}
        </>
      ) : (
        <>
          <Section id="usage" title="Usage"><ul>{doc.use.map((u) => <Line key={u} tag="Use"><Inline>{u}</Inline></Line>)}{doc.notFor.map((u) => <Line key={u} tag="Not for"><Inline>{u}</Inline></Line>)}</ul></Section>
          <Section id="rules" title="Rules"><ul>{doc.rules.map((r) => <Line key={r.text} tag={r.level}><span className="text-[var(--k-ink)]"><Inline>{r.text}</Inline></span>{r.because && <p><Inline>{`Because ${r.because}`}</Inline></p>}</Line>)}</ul></Section>
          <Section id="styles" title="Style"><ul className="prose-k list-disc">{doc.styles.map((s) => <li key={s}><Inline>{s}</Inline></li>)}</ul></Section>
          <Section id="access" title="Accessibility"><ul className="prose-k">{doc.a11y.map((s) => <li key={s}><Inline>{s}</Inline></li>)}</ul></Section>
          <Section id="edge" title="Edge cases"><Grid head={["When", "Do"]} rows={doc.edge} /></Section>
          <Section id="api" title="API"><Grid mono head={["Prop", "Type", "Default"]} rows={doc.api} /></Section>
          <Section id="tokens" title="Tokens"><Tokens tokens={doc.tokens} /></Section>
          <Section id="related" title="Related"><div className="flex flex-wrap gap-2">{doc.related.map((i) => <Link key={i.slug} to={href(i)} className="rounded-lg border px-3 py-1.5 text-sm hover:bg-[var(--k-bg-soft)]">{i.title}</Link>)}</div></Section>
        </>
      )}
    </>
  );
}

function Toc({ k }: { k: string }) {
  const [items, setItems] = useState<{ id: string; label: string }[]>([]);
  const [active, setActive] = useState("");
  useEffect(() => {
    const els = [...document.querySelectorAll<HTMLElement>("[data-toc]")];
    setItems(els.map((e) => ({ id: e.id, label: e.dataset.toc! })));
    setActive(els[0]?.id ?? "");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-96px 0px -70% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [k]);
  if (items.length < 2) return null;
  return (
    <nav aria-label="On this page" className="text-[13px]">
      <p className="mb-2 text-[var(--k-ink-3)]">On this page</p>
      <ul>{items.map((i) => <li key={i.id}><a href={`#${i.id}`} className={cn("block py-1 transition-colors", active === i.id ? "font-medium text-[var(--k-ink)]" : "text-[var(--k-ink-2)] hover:text-[var(--k-ink)]")}>{i.label}</a></li>)}</ul>
    </nav>
  );
}

export function DocsPage() {
  const { slug = "" } = useParams();
  const { mode } = useMode();
  const [open, setOpen] = useState(false);
  const doc = getDoc(slug);
  useEffect(() => { window.scrollTo(0, 0); document.title = doc && slug ? `${doc.item.title} · Kataaksh` : "Kataaksh design system"; }, [slug, doc]);
  return (
    <>
      <a href="#main" className="sr-only z-50 rounded-lg bg-[var(--k-bg)] px-3 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">Skip to content</a>
      <header className="sticky top-0 z-40 border-b border-[var(--k-line-soft)] bg-[color-mix(in_srgb,var(--k-bg)_90%,transparent)] backdrop-blur">
        <div className="mx-auto flex h-[60px] max-w-[1280px] items-center gap-4 px-5">
          <span className="lg:hidden"><IconButton label="Open navigation" size={32} onClick={() => setOpen(true)}><Menu /></IconButton></span>
          <Link to="/" aria-label="Kataaksh docs, home"><Wordmark /></Link>
          <div className="ml-auto flex items-center gap-2 sm:gap-4"><Popover><PopoverTrigger className="hidden h-8 items-center rounded-lg px-2.5 text-sm text-[var(--k-ink-2)] transition-colors hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)] aria-expanded:bg-[var(--k-bg-mute)] sm:flex min-[68.75rem]:hidden">Install</PopoverTrigger><PopoverContent align="end" className="w-72 rounded-xl p-4"><Install /></PopoverContent></Popover><DropdownMenu><DropdownMenuTrigger className="hidden h-8 sm:flex items-center gap-1 rounded-lg px-2.5 text-sm text-[var(--k-ink-2)] transition-colors hover:bg-[var(--k-bg-mute)] hover:text-[var(--k-ink)] aria-expanded:bg-[var(--k-bg-mute)]">Examples<ChevronDown className="size-3.5" /></DropdownMenuTrigger><DropdownMenuContent align="end" className="w-[260px] rounded-xl p-1.5">{EXAMPLES.map(([to, name, text]) => <DropdownMenuItem key={to} className="rounded-lg p-2" render={<Link to={to} />}><span><span className="block font-medium">{name}</span><span className="block text-[13px] text-[var(--k-ink-2)]">{text}</span></span></DropdownMenuItem>)}</DropdownMenuContent></DropdownMenu><ModeToggle /><ThemeToggle /></div>
        </div>
      </header>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-[300px] overflow-y-auto p-4"><SheetTitle className="mb-2 px-2.5">Docs</SheetTitle><Nav slug={slug} id="drawer" onNavigate={() => setOpen(false)} /><p className="mb-1 mt-6 px-2.5 text-sm font-semibold">Examples</p><ul>{EXAMPLES.map(([to, name, text]) => <li key={to}><Link to={to} className="block rounded-lg px-2.5 py-1.5 text-sm hover:bg-[var(--k-bg-mute)]">{name}<span className="block text-[13px] text-[var(--k-ink-2)]">{text}</span></Link></li>)}</ul><div className="mt-6 px-2.5"><Install /></div></SheetContent>
      </Sheet>
      <div className="mx-auto grid max-w-[1280px] px-5 lg:grid-cols-[212px_minmax(0,1fr)] lg:gap-10 min-[68.75rem]:grid-cols-[190px_minmax(0,1fr)_184px] min-[68.75rem]:gap-8 xl:grid-cols-[212px_minmax(0,1fr)_184px] xl:gap-10">
        <aside aria-label="All pages" className="no-scrollbar sticky top-[60px] hidden h-[calc(100vh-60px)] overflow-y-auto py-8 lg:block"><Nav slug={slug} id="rail" /></aside>
        <main id="main" className="min-w-0 pb-32 pt-10 lg:pt-12">
          {!doc ? <div><h1 className="k-h3">That page doesn't exist</h1><p className="mt-2 text-[var(--k-ink-2)]">It may have been renamed. <Link to="/" className="text-[var(--k-indigo)]">Go to the introduction</Link>.</p></div> : (
            <motion.article key={slug + mode} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.2 }}>
              <h1 className="font-display text-[34px] font-bold leading-tight tracking-[-.035em]">{slug ? doc.item.title : "Kataaksh design system"}</h1>
              {doc.summary && <p className="mt-2 max-w-[60ch] text-[17px] leading-relaxed text-[var(--k-ink-2)]">{doc.summary}</p>}
              {mode === "agent" ? (
                <div className="mt-8 rounded-xl bg-[var(--k-bg-soft)]">
                  <div className="flex items-center justify-between gap-3 border-b px-4 py-2"><span className="min-w-0 truncate font-mono text-[13px] text-[var(--k-ink-2)]">{doc.item.file}</span><CopyButton value={doc.raw} /></div>
                  <pre className="whitespace-pre-wrap break-words p-4 font-mono text-[13px] leading-6">{doc.raw}</pre>
                </div>
              ) : <Human doc={doc} />}
            </motion.article>
          )}
        </main>
        <aside aria-label="This page" className="no-scrollbar sticky top-[60px] hidden h-fit max-h-[calc(100vh-60px)] overflow-y-auto py-12 min-[68.75rem]:block">{mode === "human" && <Toc k={slug} />}<div className="mt-8 first:mt-0"><Install /></div></aside>
      </div>
    </>
  );
}

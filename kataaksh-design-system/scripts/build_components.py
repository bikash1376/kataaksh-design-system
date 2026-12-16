"""components.txt -> components/reference/<slug>.md. Token values are read from tokens.css.

  # Title | Group | m or d | summary | related slugs
  S styles (before the first +)   + use   - not for
  M must   S should (after a +)   N never      ">>" starts the reason
  V variant | Website, Product or Both | goes where | how it looks
  A accessibility   E case => fix   P prop | type | default   T token names
"""
import re, os

R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
css = re.sub(r"/\*.*?\*/", "", open(os.path.join(R, "tokens/tokens.css"), encoding="utf-8").read(), flags=re.S)
light, _, dark = css.partition("\n.dark {")
read = lambda s: {m[0]: " ".join(m[1].split()) for m in re.findall(r"--(k-[a-z0-9-]+)\s*:\s*([^;]+);", s)}
tok, night = read(light), read(dark)
out = os.path.join(R, "components/reference")
for f in os.listdir(out):
    os.remove(os.path.join(out, f))
src = open(os.path.join(R, "scripts/components.txt"), encoding="utf-8").read()


def slug(t):
    return re.sub(r"[^a-z0-9]+", "-", t.lower()).strip("-")


def ul(xs):
    return "\n".join(f"- {x}" for x in xs)


def save(path, text):
    with open(os.path.join(R, path), "w", encoding="utf-8", newline="\n") as fh:
        fh.write(text)


blocks = [b for b in re.split(r"(?m)^# ", src) if b.strip()]
slugs = {slug(b.split("|")[0]) for b in blocks}
groups = {}
for b in blocks:
    lines = b.strip().split("\n")
    title, group, origin, summary, related = [x.strip() for x in lines[0].split(" | ")]
    rel = [r.strip() for r in related.split(",")]
    for r in rel:
        assert r in slugs, f"{title}: unknown related {r}"
    d = {k: [] for k in ("styles", "use", "no", "rules", "v", "a", "e", "p", "t")}
    for l in lines[1:]:
        if not l.strip():
            continue
        k, v = l[0], l[2:].strip()
        if k == "+": d["use"].append(v)
        elif k == "-": d["no"].append(v)
        elif k == "S" and not d["use"]: d["styles"].append(v)
        elif k in "MSN":
            t, _, why = v.partition(" >> ")
            why = f" Because {why}{'' if why[-1:] in '?.!' else '.'}" if why else ""
            d["rules"].append(f"**{dict(M='Must', S='Should', N='Never')[k]}** {t}{why}")
        elif k == "V":
            row = [x.strip() for x in v.split(" | ")]
            assert len(row) == 4 and row[1] in ("Website", "Product", "Both"), f"{title}: bad variant {v}"
            d["v"].append(row)
        elif k == "A": d["a"].append(v)
        elif k == "E": d["e"].append([x.strip() for x in v.split("=>", 1)])
        elif k == "P": d["p"].append([x.strip() for x in re.split(r"(?<!\\)\|", v)])
        elif k == "T": d["t"] += v.split()
        else: raise SystemExit(f"{title}: bad line {l}")
    for t in d["t"]:
        assert t in tok, f"{title}: unknown token {t}"
    md = "\n".join([
        "---", f'title: "{title}"', f"slug: {slug(title)}", f"group: {group}",
        f"origin: {'measured' if origin == 'm' else 'derived'}", f'summary: "{summary}"', f"related: [{', '.join(rel)}]", "---", "",
        f"# {title}", "", summary, "", "## Styles", ul(d["styles"]), "", *(["## Variants", "| Variant | Where | Use it for | How it differs |", "|---|---|---|---|", *[f"| **{a}** | {b} | {c} | {e} |" for a, b, c, e in d["v"]], ""] if d["v"] else []), "## Usage", "### Use", ul(d["use"]), "### Not for", ul(d["no"]), "",
        "## Rules", ul(d["rules"]), "", "## Accessibility", ul(d["a"]), "",
        "## Edge cases", "| Scenario | Fix |", "|---|---|", *[f"| {a} | {c} |" for a, c in d["e"]], "",
        "## API", "| Prop | Type | Default |", "|---|---|---|", *[f"| `{p[0]}` | `{p[1]}` | `{p[2]}` |" for p in d["p"]], "",
        "## Tokens", "| Token | Light | Dark |", "|---|---|---|", *[f"| `--{t}` | {tok[t]} | {night.get(t, 'same')} |" for t in d["t"]], "",
    ])
    save(f"components/reference/{slug(title)}.md", md)
    groups.setdefault(group, []).append((title, slug(title), summary))

idx = "# Components\n\nOne file per component in `reference/`. Open only the ones the page needs.\n"
for g, xs in groups.items():
    idx += f"\n## {g}\n| Component | What it is |\n|---|---|\n" + "\n".join(f"| [{t}](reference/{s}.md) | {m} |" for t, s, m in xs) + "\n"
save("components/index.md", idx)
print(len(slugs), "components,", len(groups), "groups")

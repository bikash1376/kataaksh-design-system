"""Makes two files to share, in out/:
  kataaksh-design-system.zip       the skill alone, to add to Claude or any coding agent
  kataaksh-design-system-full.zip  the skill, the docs site with every component, and a README, laid out as a repository
Run: python scripts/package.py"""
import os, re, zipfile
SKILL = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = SKILL + "-docs"
OUT = os.path.join(SKILL, "out")
SKIP_DIRS = {"node_modules", "dist", "out", "__pycache__", ".git", ".vite"}
README = """# Kataaksh design system

A design system for B2B software, written as a skill for coding agents, with a docs site that shows every part working. Light and dark.

## Add it to your agent
**Claude Code:** copy `kataaksh-design-system` into `~/.claude/skills/`, then ask for a page "in the Kataaksh style".
**Claude app:** upload `kataaksh-design-system.zip` in the Skills settings.
**Other agents:** point them at `kataaksh-design-system/SKILL.md`.
**From GitHub:** `npx skills add bikash1376/kataaksh-design-system --skill kataaksh-design-system`. It asks which agent to add it to.

## Open the docs
```bash
cd kataaksh-design-system-docs
npm install
npm run dev
```
Then open http://localhost:3007. Keep the two folders side by side, because the docs read the skill directly. React components are in `src/components/`.

## For your own product
Start with `kataaksh-design-system/references/your-own-product.md`. It says what to change, beginning with the name and logo.

## For an app you already have
Open the app's folder in your agent and say: "Use the kataaksh-design-system skill to update this app. Change only how it looks and moves." It keeps your framework, logic and tests, and goes one screen at a time. The rules are in `references/existing-app.md`.

## Refine what you made
Ask your agent to "refine it with questions". It looks at the page, asks up to four, then changes only what you answered.

## Good to know
Kataaksh is an independent design study. It is not made by, linked to or approved by ClickUp. `SOURCES.md` in the skill lists what was studied and what to change before using it for a public product.

Three guides by other people are in `vendor/`, each with its MIT licence: Stageshow by Benji Taylor, Taste by Leonxlnx, and Copywriting by Corey Haines.

Code: MIT. Fonts: SIL Open Font License.
"""

def files(root):
    for d, ds, fs in os.walk(root):
        ds[:] = sorted(x for x in ds if x not in SKIP_DIRS)
        for f in sorted(fs):
            if f.endswith((".log", ".tsbuildinfo", ".pyc")) or f.startswith(".env"): continue
            yield os.path.join(d, f)

def check():
    head = open(os.path.join(SKILL, "SKILL.md"), encoding="utf-8").read()
    m = re.match(r"---\nname: ([a-z0-9-]+)\ndescription: (.+)\n---\n", head)
    assert m, "SKILL.md needs a name and a description"
    assert m[1] == os.path.basename(SKILL) and len(m[1]) <= 64, "the name must match the folder"
    assert len(m[2]) <= 1024, f"description is {len(m[2])} characters, the limit is 1024"
    for p in [p for r in (SKILL, DOCS) for p in files(r)]:
        if p.endswith((".md", ".ts", ".tsx", ".css", ".json", ".txt", ".html", ".js", ".py")):
            t = open(p, encoding="utf-8").read()
            assert not re.search(r"[A-Za-z]:[\\\\/]+Users[\\\\/]|/home/[a-z]+/", t) or p == os.path.abspath(__file__), f"a private path is in {p}"
            assert not re.search(r"[\w.]+@gmail\.com", t), f"an email address is in {p}"

def make(name, roots, extra=()):
    path = os.path.join(OUT, name)
    with zipfile.ZipFile(path, "w", zipfile.ZIP_DEFLATED) as z:
        for r in roots:
            for p in files(r): z.write(p, os.path.relpath(p, os.path.dirname(SKILL)).replace(os.sep, "/"))
        for n, t in extra: z.writestr(n, t)
    print(f"{name}: {len(zipfile.ZipFile(path).namelist())} files, {os.path.getsize(path) / 1e6:.1f} MB")

if __name__ == "__main__":
    check(); os.makedirs(OUT, exist_ok=True)
    make("kataaksh-design-system.zip", [SKILL])
    make("kataaksh-design-system-full.zip", [SKILL, DOCS], [("README.md", README), ("LICENSE", open(os.path.join(SKILL, "LICENSE"), encoding="utf-8").read())])

"""Build fonts (variable TTF -> latin woff2) and the work icons.

  python scripts/build_assets.py <folder with the OFL variable TTFs>   fonts + icons
  python scripts/build_assets.py                                        icons only
"""
import sys, glob, os
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
F, I = (os.path.join(ROOT, "assets", d) for d in ("fonts", "icons"))
LATIN = [*range(0x20, 0x250), *range(0x2000, 0x2070), 0x20AC, 0x20B9, 0x2122, *range(0x2190, 0x219A), 0x2212, 0x2318, 0x21E7]

if len(sys.argv) > 1:
    for name, pat in {"PlusJakartaSans": "Plus_Jakarta_Sans/PlusJakartaSans-Var*", "Inter": "Inter/Inter-Var*", "SometypeMono": "Sometype_Mono/SometypeMono-Var*"}.items():
        src = glob.glob(os.path.join(sys.argv[1], pat))[0]
        f = TTFont(src)
        o = Options(); o.layout_features = ["*"]; o.flavor = "woff2"
        s = Subsetter(o); s.populate(unicodes=LATIN); s.subset(f)
        f.flavor = "woff2"; f.save(os.path.join(F, f"{name}-VF.woff2"))
        print(name, os.path.getsize(os.path.join(F, f"{name}-VF.woff2")) // 1024, "KB")

def save(d, name, w, h, body, defs=""):
    with open(os.path.join(d, name), "w", encoding="utf-8", newline="\n") as fh:
        fh.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:g} {h:g}" fill="none">{"<defs>"+defs+"</defs>" if defs else ""}{body}</svg>\n')

# Work icons, 16-unit grid, currentColor
IC = {
 "status-open": '<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2.4 2.31"/>',
 "status-progress": '<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.5V8l2.6 2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>',
 "status-review": '<circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="1.5"/><path d="M8 4.5a3.5 3.5 0 0 1 0 7z" fill="currentColor"/>',
 "status-done": '<path fill-rule="evenodd" d="M8 1.25a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5Zm3.28 5.28a.75.75 0 0 0-1.06-1.06L7 8.69 5.78 7.47a.75.75 0 0 0-1.06 1.06l1.75 1.75c.3.3.77.3 1.06 0l3.75-3.75Z" fill="currentColor"/>',
 "status-blocked": '<path fill-rule="evenodd" d="M8 1.25a6.75 6.75 0 1 0 0 13.5 6.75 6.75 0 0 0 0-13.5ZM5 7.25a.75.75 0 0 0 0 1.5h6a.75.75 0 0 0 0-1.5H5Z" fill="currentColor"/>',
 "priority-flag": '<path d="M3.25 2.2c0-.4.33-.7.75-.7s.75.3.75.7c1.3-.5 2.6-.4 3.9.1 1.3.5 2.4.5 3.5.1.5-.2 1 .1 1 .6v5.6c0 .3-.2.6-.5.7-1.4.6-2.8.6-4.2.1-1.3-.5-2.5-.5-3.7 0v4.4a.75.75 0 0 1-1.5 0V2.2Z" fill="currentColor"/>',
 "subtask": '<circle cx="4" cy="3.5" r="1.75" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="1.75" stroke="currentColor" stroke-width="1.5"/><path d="M4 5.25V9.5A2.5 2.5 0 0 0 6.5 12h3.75" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>',
}
for n, b in IC.items(): save(I, n + ".svg", 16, 16, b)
print("icons", len(IC))

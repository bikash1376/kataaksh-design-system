"""tokens.css -> tokens.json (Figma, Style Dictionary or other tools)."""
import re, json, os
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "tokens")
css = re.sub(r"/\*.*?\*/", "", open(os.path.join(R, "tokens.css"), encoding="utf-8").read(), flags=re.S)
light, _, dark = css.partition("\n.dark {")
read = lambda s: {m[0][4:]: " ".join(m[1].split()) for m in re.findall(r"(--k-[a-z0-9-]+)\s*:\s*([^;]+);", s)}
L, D = read(light), read(dark)
assert D and not set(D) - set(L), f"dark tokens with no light value: {set(D) - set(L)}"
out = {k: {"$value": v, **({"$extensions": {"dark": D[k]}} if D.get(k, v) != v else {})} for k, v in L.items()}
json.dump(out, open(os.path.join(R, "tokens.json"), "w", encoding="utf-8", newline="\n"), indent=2)
print(len(out), "tokens,", sum("$extensions" in v for v in out.values()), "with a dark value")

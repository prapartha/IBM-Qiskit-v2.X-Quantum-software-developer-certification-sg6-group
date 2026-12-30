"""Usage: python build.py <picture folder> <output html>. Shuffles options with a fixed seed; one self-contained page."""
import base64, json, random, sys, html
from bank import Q
pics, out = sys.argv[1:3]; rng = random.Random(1779)
order = Q[:]; rng.shuffle(order)
im = lambda n: "data:image/png;base64," + base64.b64encode(open(f"{pics}/{n}.png", "rb").read()).decode()
data = []
for q in order:
    ix = list(range(len(q["opts"]))); rng.shuffle(ix)
    if q["id"] in ("p6", "n1", "n4"): ix.sort()
    o = []
    for i in ix:
        t = q["opts"][i]
        o.append({"img": im(t[4:])} if t.startswith("img:") else {"code": t[5:]} if t.startswith("code:") else {"text": t})
    data.append(dict(id=q["id"], kind=q["kind"], sec=q["sec"], q=q["q"], code=q.get("code"), img=im(q["img"]) if q.get("img") else None, opts=o, key=sorted(ix.index(k) for k in q["key"]), why=q["why"], ref=q["ref"]))
page = open("template.html", encoding="utf-8").read().replace("/*DATA*/[]", json.dumps(data).replace("</", "<\\/"))
open(out, "w", encoding="utf-8").write(page); print(len(data), "questions;", round(len(page)/1e6, 2), "MB; keys", ["".join("ABCDE"[k] for k in d["key"]) for d in data])

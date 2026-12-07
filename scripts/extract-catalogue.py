#!/usr/bin/env python3
"""Extrait les photos du catalogue ACTIU Workplace 2024 (brief §7.2).

Usage : python3 -I scripts/extract-catalogue.py <catalogue.pdf> <racine-du-site>
Dépendances : pymupdf, pillow.
Sorties : img/c/<slug>-<n>.webp (1500 px) + -s.webp (720 px), sec-<cat>.webp,
cut-<slug>.webp, et data/photos.json (nombre et ratio des photos par collection).
"""
import io, json, sys, re, unicodedata
from pathlib import Path
import pymupdf as fitz
from PIL import Image

PDF, ROOT = Path(sys.argv[1]), Path(sys.argv[2])
OUT = ROOT / "img" / "c"; OUT.mkdir(parents=True, exist_ok=True)
BG = (0xEF, 0xEC, 0xE7)
MIN_SIDE = 380
SKIP_PAGES = {172}
SECTIONS = {"desks": 14, "task": 61, "multi": 85, "conf": 108, "lounge": 126,
            "acoustic": 165, "agile": 180, "storage": 184, "bench": 202}

doc = fitz.open(PDF)
cols = json.load(open(ROOT / "data" / "collections.json"))


def pil_from_xref(xref):
    """Image RGB composée sur BG ; gère CMYK et smask."""
    pix = fitz.Pixmap(doc, xref)
    if pix.n - pix.alpha >= 4 or (pix.colorspace and pix.colorspace.n not in (1, 3)):
        pix = fitz.Pixmap(fitz.csRGB, pix)
    if pix.alpha:
        pix = fitz.Pixmap(pix, 0)
    mode = "L" if pix.n == 1 else "RGB"
    img = Image.frombytes(mode, (pix.width, pix.height), pix.samples).convert("RGB")
    info = doc.extract_image(xref)
    smask = info.get("smask") or 0
    if smask:
        m = fitz.Pixmap(doc, smask)
        if m.n > 1:
            m = fitz.Pixmap(fitz.csGRAY, m)
        mask = Image.frombytes("L", (m.width, m.height), m.samples).resize(img.size)
        base = Image.new("RGB", img.size, BG)
        base.paste(img, (0, 0), mask)
        img = base
    return img


def save(img, stem, big=1500, small=720):
    for size, suffix, q in ((big, "", 58), (small, "-s", 60)):
        im = img.copy()
        im.thumbnail((size, size), Image.LANCZOS)
        im.save(OUT / f"{stem}{suffix}.webp", "WEBP", quality=q, method=6)
    return img.size


def page_images(pno):
    page = doc[pno]
    res = []
    for it in page.get_images(full=True):
        xref = it[0]
        w, h = it[2], it[3]
        if min(w, h) < MIN_SIDE:
            continue
        rects = page.get_image_rects(xref)
        area = sum(r.width * r.height for r in rects) if rects else 0
        res.append((xref, w, h, area))
    return res


photos = {}
seen = set()
for c in cols:
    a, z = c["pages"]
    # Pages inclusives : c'est ce qui donne les 305 photos annoncées par le brief.
    pages = list(range(a, z + 1))
    found = []
    for p in pages:
        if p in SKIP_PAGES:
            continue
        for xref, w, h, area in page_images(p):
            if xref in seen:
                continue
            seen.add(xref)
            found.append(dict(xref=xref, w=w, h=h, page=p, opening=(p == a)))
    land = [f for f in found if f["w"] / f["h"] >= 1.15 and not f["opening"]]
    other = [f for f in found if f not in land and not f["opening"]]
    opening = [f for f in found if f["opening"]]
    ordered = land + other + opening
    meta = []
    for i, f in enumerate(ordered, 1):
        img = pil_from_xref(f["xref"])
        save(img, f"{c['slug']}-{i}")
        meta.append(dict(n=i, w=img.width, h=img.height, page=f["page"]))
    photos[c["slug"]] = meta
    print(f"{c['slug']:14} {len(meta):3} photos", flush=True)

# Bandeaux d'univers
for cat, p in SECTIONS.items():
    imgs = page_images(p)
    if not imgs:
        print("!! pas d'image section", cat, p); continue
    xref = max(imgs, key=lambda t: (t[3], t[1] * t[2]))[0]
    save(pil_from_xref(xref), f"sec-{cat}", big=1800, small=900)

# Détourés (index p.2-3) : vignette + libellé « NOM // page » juste en dessous
def norm(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", " ", s).strip()

ALIAS = {"ofimt plus": "ofimat-plus", "cool": "colectiva", "dynamic": "colectiva",
         "urban 10 20": "urban", "urban 30 50": "urban-plus", "caddy vc": "caddy",
         "caddy 500": "caddy", "auxiliary table": "grada", "mfc storage": "armarios",
         "sliding doors": "armarios", "metal storage": "armarios", "mfc pedestal": "bucks",
         "metal pedestal": "bucks", "s10 lockers": "taquillas", "s20 lockers": "taquillas",
         "longo credenza": "credenza", "prisma credenza": "credenza", "arkitek credenza": "credenza",
         "360": "360", "a s work": "as-work"}
names = {norm(c["nom"]): c["slug"] for c in cols}
names.update({norm(c["slug"].replace("-", " ")): c["slug"] for c in cols})

def label_to_slug(label):
    nm, _, pg = label.partition("//")
    key = norm(nm)
    if key == "longo":
        return "longo-lounge" if int(re.sub(r"\D", "", pg) or 0) > 200 else "longo"
    return ALIAS.get(key) or names.get(key)

cuts, unmatched = {}, []
for p in (2, 3):
    page = doc[p]
    lines = []
    for b in page.get_text("dict")["blocks"]:
        for ln in b.get("lines", []):
            t = "".join(sp["text"] for sp in ln["spans"]).strip()
            if "//" in t:
                lines.append((fitz.Rect(ln["bbox"]), t))
    for it in page.get_images(full=True):
        xref = it[0]
        if min(it[2], it[3]) < 120:
            continue
        for r in page.get_image_rects(xref):
            cx = (r.x0 + r.x1) / 2
            cand = [(lr, t) for lr, t in lines if r.y1 - 4 <= lr.y0 <= r.y1 + 45
                    and lr.x0 - 30 <= cx <= lr.x1 + 30]
            if not cand:
                unmatched.append(f"p{p} xref{xref} sans libellé"); continue
            lr, t = min(cand, key=lambda c: (c[0].y0, abs((c[0].x0 + c[0].x1) / 2 - cx)))
            slug = label_to_slug(t)
            if not slug:
                unmatched.append(t); continue
            if slug not in cuts:
                pil_from_xref(xref).save(OUT / f"cut-{slug}.webp", "WEBP", quality=70, method=6)
                cuts[slug] = t

json.dump(dict(photos=photos, cuts=sorted(cuts)), open(ROOT / "data" / "photos.json", "w"), indent=1)
print("TOTAL photos", sum(len(v) for v in photos.values()), "· détourés", len(cuts))
print("non associés :", unmatched)

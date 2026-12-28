#!/usr/bin/env python3
"""Выжимка Воббленда для карты ᚹ в «Кабинете зельевара» (docs/brew.md → Карта ᚹ).
Читает content/wobbleland.json, content/i18n/wobbleland.{ru,lv}.json, content/wobbleland-map.json, site/images/wobbleland/map-pixel.png.
Пишет site/assets/brew-map-data.js: window.PPBrewMapData = {w, h, land (RLE маска суши), zones: [...]}.
Район: key, x/y (% карты), name/motto [en, ru, lv], crest, жители (имя, занятие, медальон ch-*), 1–3 факта — только из данных Воббленда
(первая фраза описания, первый праздник, первое блюдо). Ничего не выдумывает.
Порядок открытия районов задаёт сервер (worker/brew-map.js ORDER), здесь — только данные.
Запуск: python3 tools/wobbleland/brew_map.py"""
import json
import re
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent.parent
C = ROOT / "content"
OUT = ROOT / "site" / "assets" / "brew-map-data.js"
W, H = 160, 116  # маска суши: клетка ≈ 8×8 пикселей карты 1280×928
WATER = {(40, 86, 164), (52, 120, 186), (86, 176, 200), (180, 226, 232)}


def load(p):
    return json.loads((C / p).read_text(encoding="utf-8"))


def first_sentence(s):
    s = (s or "").strip()
    m = re.match(r"(.+?[.!?…])(\s|$)", s)
    return (m.group(1) if m else s)[:180]


def land_rle():
    im = Image.open(ROOT / "site/images/wobbleland/map-pixel.png").convert("RGB")
    px = im.load()
    sw, sh = im.size
    bits = []
    for y in range(H):
        for x in range(W):
            land = 0
            for j in range(4):
                for i in range(4):
                    if px[int((x + (i + .5) / 4) * sw / W), int((y + (j + .5) / 4) * sh / H)] not in WATER:
                        land += 1
            bits.append(1 if land >= 8 else 0)
    # RLE: длины серий по очереди «вода, суша, вода…», числа base36 через точку
    out, cur, n = [], 0, 0
    for b in bits:
        if b == cur:
            n += 1
        else:
            out.append(n)
            cur, n = b, 1
    out.append(n)
    return ".".join(_b36(v) for v in out)


def _b36(v):
    s = ""
    while True:
        v, r = divmod(v, 36)
        s = "0123456789abcdefghijklmnopqrstuvwxyz"[r] + s
        if not v:
            return s


def main():
    en = load("wobbleland.json")["cities"]
    ru, lv = load("i18n/wobbleland.ru.json"), load("i18n/wobbleland.lv.json")
    chars = load("wobbleland-map.json").get("chars", [])
    face = {(c["city"], c.get("ri")): c["who"] for c in chars if "ri" in c}
    zones = []
    for c in en:
        k = c["key"]
        r, l = ru.get(k, {}), lv.get(k, {})
        name = [c["name"], r.get("name", c["name"]), l.get("name", c["name"])]
        short = [c.get("short", c["name"]), r.get("short", r.get("name", c["name"])), l.get("short", l.get("name", c["name"]))]
        res = []
        for i, p in enumerate(c.get("residents", [])[:6]):
            rr = (r.get("residents") or [])[i] if i < len(r.get("residents") or []) else {}
            ll = (l.get("residents") or [])[i] if i < len(l.get("residents") or []) else {}
            job = [p.get("job") or "", rr.get("job") or "", ll.get("job") or ""]
            item = {"n": [p["name"], rr.get("name", p["name"]), ll.get("name", p["name"])]}
            if job[0]:
                item["j"] = [job[0], job[1] or job[0], job[2] or job[0]]
            if (k, i) in face:
                item["ch"] = face[(k, i)]
            res.append(item)
        facts = []
        d = [first_sentence(x.get("desc")) for x in (c, r, l)]
        if d[0]:
            facts.append([d[0], d[1] or d[0], d[2] or d[0]])
        if c.get("holidays"):
            h = [((x.get("holidays") or [{}])[0]) for x in (c, r, l)]
            facts.append([f"{(y or h[0]).get('date', '')}: {(y or h[0]).get('title', '')}" for y in h])
        if c.get("dishes"):
            dd = [((x.get("dishes") or [{}])[0]).get("name") for x in (c, r, l)]
            facts.append([dd[0], dd[1] or dd[0], dd[2] or dd[0]])
        zones.append({"key": k, "x": c["coords"]["left"], "y": c["coords"]["top"], "name": name, "short": short,
                      "motto": [c.get("motto", ""), r.get("motto") or c.get("motto", ""), l.get("motto") or c.get("motto", "")],
                      "res": res, "facts": facts[:3]})
    data = {"w": W, "h": H, "land": land_rle(), "zones": zones}
    OUT.write_text("// сгенерировано tools/wobbleland/brew_map.py из данных Воббленда — не править руками (docs/brew.md → Карта ᚹ)\n"
                   "window.PPBrewMapData = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n", encoding="utf-8")
    print(OUT.relative_to(ROOT), OUT.stat().st_size, "байт,", len(zones), "районов")


if __name__ == "__main__":
    main()

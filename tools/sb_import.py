#!/usr/bin/env python3
"""Фото страниц годового скетчбука (HEIC/JPG) -> галерея sbXXXX, по порядку имён файлов.

  python3 tools/sb_import.py <галерея> <папка с фото> [--rot 7694,7695] [--crop 0.11,0.92]
--rot: номера кадров, где рисунок лежит на боку (поворот на 90° по часовой); --crop: сколько пустого стола оставить (по короткой стороне).
Нужен pip install pillow-heif. Уже добавленные кадры пропускает. Потом python3 build.py.
"""
import argparse, io, json, pathlib, re
from concurrent.futures import ThreadPoolExecutor
import pillow_heif
from PIL import Image, ImageCms, ImageOps

ROOT = pathlib.Path(__file__).resolve().parent.parent
a = argparse.ArgumentParser(); a.add_argument("gal"); a.add_argument("src")
a.add_argument("--rot", default=""); a.add_argument("--crop", default="0.11,0.92")
a = a.parse_args()
pillow_heif.register_heif_opener()
rot, (lo, hi) = set(a.rot.split(",")), map(float, a.crop.split(","))
out = ROOT / "site/images" / a.gal; out.mkdir(parents=True, exist_ok=True)
data = ROOT / "content/galleries" / f"{a.gal}.json"
items = json.loads(data.read_text()) if data.exists() else []


def one(f):
    num = re.findall(r"\d+", f.stem)[-1]
    im = ImageOps.exif_transpose(Image.open(f)); icc = im.info.get("icc_profile"); im = im.convert("RGB")
    if icc:  # iPhone снимает в Display P3 — иначе цвета на сайте блёклые
        im = ImageCms.profileToProfile(im, ImageCms.ImageCmsProfile(io.BytesIO(icc)), ImageCms.createProfile("sRGB"))
    w, h = im.size
    im = im.crop((0, int(h * lo), w, int(h * hi)) if w > h else (int(w * (1 - hi)), 0, int(w * (1 - lo)), h))
    if num in rot: im = im.transpose(Image.ROTATE_270)
    im.info.clear(); name = f"{a.gal}-{num}"
    for suf, size, q in (("", 1600, 84), ("-800", 800, 80)):
        t = im.copy(); t.thumbnail((size, size), Image.LANCZOS); t.save(out / f"{name}{suf}.jpg", quality=q, progressive=True, optimize=True)
    return {"full": f"images/{a.gal}/{name}.jpg", "thumb": f"images/{a.gal}/{name}-800.jpg", "w": t.width, "h": t.height, "caption": ""}


files = sorted(f for f in pathlib.Path(a.src).iterdir() if f.suffix.lower() in {".heic", ".jpg", ".jpeg", ".png"})
known = {i["full"] for i in items}
with ThreadPoolExecutor(4) as ex: new = [i for i in ex.map(one, files) if i["full"] not in known]
data.write_text(json.dumps(items + new, ensure_ascii=False, indent=2) + "\n")
print(f"{a.gal}: +{len(new)}, всего {len(items + new)}")

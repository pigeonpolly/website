import os
from PIL import Image, ImageOps, ImageEnhance
import numpy as np

AB = '/tmp/claude-0/s/125358087111/scratchpad/ab'
SITE = '/home/user/website/site/images'
OUT = AB + '/prep'
os.makedirs(OUT, exist_ok=True)


def levels(im, lo=0.6, hi=99.4, warm=1.0):
    """Gentle white balance + contrast: stretch each channel to paper white."""
    a = np.asarray(im.convert('RGB')).astype(np.float32)
    out = np.empty_like(a)
    for c in range(3):
        l, h = np.percentile(a[..., c], [lo, hi])
        out[..., c] = (a[..., c] - l) / max(h - l, 1) * 255
    out = np.clip(out, 0, 255)
    if warm != 1.0:
        out[..., 2] = np.clip(out[..., 2] * warm, 0, 255)
    im = Image.fromarray(out.astype(np.uint8))
    return ImageEnhance.Color(im).enhance(1.05)


def save(im, name, maxside=2600):
    im.thumbnail((maxside, maxside), Image.LANCZOS)
    im.save(f'{OUT}/{name}.jpg', quality=88)


def crop(src, box, name, fix=True, **kw):
    im = ImageOps.exif_transpose(Image.open(src))
    if box:
        im = im.crop(box)
    if fix:
        im = levels(im, **kw)
    save(im, name)


P = AB + '/photo'
S = AB + '/selfie'
crop(f'{P}/car_boat_2024.jpg', (172, 1949, 1879, 3616), 'car_boat')
crop(f'{P}/bus_ink_2026.jpg', (0, 602, 1204, 1938), 'bus_ink')
crop(f'{P}/train_portrait_2026.jpg', (551, 704, 1536, 2048), 'train_portrait')
crop(f'{P}/cafe_2024.jpg', (455, 832, 2920, 2983), 'cafe')
crop(f'{P}/boots.jpg', (92, 265, 1536, 1734), 'boots')
crop(f'{P}/plein_riga_2026.jpg', (408, 694, 1285, 1765), 'plein_riga')
crop(f'{P}/red_girl.jpg', (707, 0, 3024, 4032), 'red_girl')
crop(f'{P}/smoke_city.jpg', (0, 450, 1536, 1771), 'smoke_city')
crop(f'{P}/blue_dog.jpg', (600, 200, 1772, 1800), 'blue_dog')
crop(f'{P}/goat_lineart.jpg', (163, 214, 1536, 1836), 'goat_line', lo=1, hi=99)
crop(f'{P}/forest.jpg', (320, 310, 3440, 2472), 'forest', lo=0.3, hi=99.7)
crop(f'{P}/beetle_rider.jpg', None, 'beetle')
crop(f'{SITE}/calendar-2027/09-r.jpg', None, 'goat_mid', fix=False)
crop(f'{SITE}/calendar-2027/11.jpg', None, 'goat_final', fix=False)
crop(f'{SITE}/palettes/details/details-persimmon-pages.jpg', None, 'persimmon_pages', fix=False)
crop(AB + '/cover.jpg', None, 'cover', fix=False)
crop(f'{S}/tired.jpg', None, 'selfie_tired', fix=False)
crop(f'{S}/peace.jpg', None, 'selfie_peace', fix=False)
crop(f'{S}/red_jacket.jpg', None, 'selfie_red', fix=False)
crop(f'{S}/plein_night.jpg', None, 'selfie_plein', fix=False)
crop(f'{S}/morning.png', (0, 140, 1179, 2270), 'selfie_morning', fix=False)
print(sorted(os.listdir(OUT)))

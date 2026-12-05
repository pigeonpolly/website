import json, sys
from PIL import Image, ImageDraw, ImageFont
D = '/tmp/claude-0/s/125358087111/mock3/'
T = json.load(open(D + 'titles.json'))
F = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf', 15)
def sheet(ids, out, cols=4, W=560):
    H = W // 2; rows = (len(ids) + cols - 1) // cols
    im = Image.new('RGB', (cols * (W + 20) + 20, rows * (H + 50) + 20), '#4a4743'); d = ImageDraw.Draw(im)
    for k, i in enumerate(ids):
        s = Image.open(D + f's{i}.png').convert('RGB').resize((W, H), Image.LANCZOS)
        x, y = 20 + (k % cols) * (W + 20), 20 + (k // cols) * (H + 50)
        im.paste(s, (x, y))
        t, p = T[i - 1]; lab = (f'{p[0]}–{p[1]}  ' if p[0] else 'обложка  ') + t
        d.text((x, y + H + 6), lab[:72], fill='#f2ebdd', font=F)
    im.save(out, quality=85)
if __name__ == '__main__':
    a, b, out = int(sys.argv[1]), int(sys.argv[2]), sys.argv[3]
    sheet(range(a, b + 1), out, int(sys.argv[4]) if len(sys.argv) > 4 else 4)

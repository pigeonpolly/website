"""Wrap cover for Crooked First. Run after crooked_first.py (needs the page count)."""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import crooked_first as cf
from lib import write_cover, BLEED

b = cf.b
CSS = """
.f-art{position:absolute;inset:0;background:url(img/sk11.jpg) 60% 70%/cover}
.f-shade{position:absolute;inset:0;background:linear-gradient(180deg,rgba(255,253,249,.96) 0%,rgba(255,253,249,.9) 26%,rgba(255,253,249,0) 44%,rgba(35,31,32,0) 72%,rgba(35,31,32,.55) 100%)}
.f-t{position:absolute;left:.7in;right:.75in;top:.75in}
.f-t h1{font:600 54pt/0.95 Fraunces,serif;margin:0;letter-spacing:-.015em}
.f-t p{font:italic 400 14pt/1.35 Fraunces,serif;margin:.14in 0 0;color:#3d3633}
.f-a{position:absolute;left:.7in;bottom:.65in;font:700 10pt Karla;letter-spacing:.22em;text-transform:uppercase;color:#fff}
.f-n{position:absolute;right:.75in;bottom:.6in;font:400 19pt/1 Caveat,cursive;color:#ffe2c9;transform:rotate(-4deg);text-align:right}
.b-in{position:absolute;left:.75in;right:.6in;top:.75in}
.b-in h2{font:600 19pt/1.15 Fraunces,serif;margin:0 0 .16in}
.b-in p{font:400 10.4pt/1.5 Karla;margin:0 0 .1in}
.b-in .n{font:400 15pt/1.1 Caveat,cursive;color:#b4532a}
.b-strip{position:absolute;left:.75in;bottom:.6in;display:flex;gap:.1in;height:1.25in}
.b-strip img{height:100%;border-radius:.03in}
.sp{position:absolute;inset:0;background:#24384a;display:flex;align-items:center;justify-content:center}
.sp span{transform:rotate(90deg);white-space:nowrap;font:600 10pt Fraunces,serif;color:#f6efe4;letter-spacing:.04em}
.sp em{font:700 6.5pt Karla;letter-spacing:.2em;font-style:normal;margin-left:.25in;opacity:.8}
.b-site{position:absolute;left:.75in;bottom:.3in;font:700 8pt Karla;letter-spacing:.2em;color:#8a7f78}
"""
front = ('<div class="f-art"></div><div class="f-shade"></div>'
         '<div class="f-t"><h1>Crooked<br>First</h1><p>A watercolour &amp; liner sketchbook.<br>Behind the scenes, swatches,<br>and honest margin notes.</p></div>'
         '<div class="f-a">Alina Otkinska</div><div class="f-n">every drawing was ugly<br>at some point.</div>')
back = ('<div class="b-in"><h2>I thought you needed talent.<br>Turns out you need about two hundred cubes.</h2>'
        '<p>This is not a “best of”. It\'s the backstage of a watercolour sketchbook: the crooked pencil scribbles, the liner pages nobody posts, '
        'the swatches, the greys mixed right on the paper, and the notes I scribble in the margins when nobody\'s supposed to be reading.</p>'
        '<p>Inside: mugs, streets, breakfast tables, a pigeon with a job, a snail with a coffee problem, and a family with pumpkins for heads. '
        'Plus the actual kit, recipes for chromatic greys, how I build deep shadows (on the left, always on the left), and a lunch-break programme for anyone who\'s ever said “I can\'t draw”.</p>'
        '<p class="n">hand-painted on paper. no ai. some coffee damage.</p></div>'
        '<div class="b-strip"><img src="img/polly2019.jpg"><img src="img/polly-7years.jpg"></div>'
        '<div class="b-site">PIGEONPOLLY.COM</div>')
spine = '<div class="sp"><span>Crooked First<em>ALINA OTKINSKA</em></span></div>' if len(b.pages) >= 80 else ''
info = write_cover(b, front, back, spine, '#fffdf9', CSS)
print(info)

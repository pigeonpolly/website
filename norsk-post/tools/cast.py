#!/usr/bin/env python3
"""Пиксельные жители почты: python3 norsk-post/tools/cast.py → art/<имя>.png (48×56, увеличивает CSS)."""
import os
from PIL import Image, ImageDraw
A = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'art')
K = '#1d1a33'
def outline(m):
    p = m.load(); o = m.copy(); q = o.load(); w, h = m.size
    for x in range(w):
        for y in range(h):
            if p[x, y][3] == 0 and any(0 <= x+a < w and 0 <= y+b < h and p[x+a, y+b][3] for a, b in ((1,0),(-1,0),(0,1),(0,-1))):
                q[x, y] = (29, 26, 51, 255)
    return o
def make(name, f):
    m = Image.new('RGBA', (48, 56)); d = ImageDraw.Draw(m); d.fontmode = '1'; f(d); outline(m).save(f'{A}/{name}.png')
def E(d, x, y, X, Y, c): d.ellipse((x, y, X, Y), fill=c)
def R(d, x, y, X, Y, c): d.rectangle((x, y, X, Y), fill=c)
def eye(d, x, y, w=4, h=5, px=2):
    R(d, x, y, x+w-1, y+h-1, '#fff'); R(d, x+px, y+1, x+px+1, y+h-2, K)
def kari(d):
    R(d, 18, 48, 21, 54, '#7a4a34'); R(d, 27, 48, 30, 54, '#7a4a34')
    d.polygon([(17,28),(31,28),(37,49),(11,49)], fill='#c8402f'); d.polygon([(27,28),(31,28),(37,49),(31,49)], fill='#9f2f27')
    for i in range(14, 35, 4): R(d, i, 44, i+1, 45, '#fff')
    R(d, 11, 30, 15, 41, '#d95a43'); R(d, 33, 30, 36, 41, '#9f2f27'); R(d, 11, 42, 15, 44, '#f3c19b'); R(d, 33, 42, 36, 44, '#dba27c')
    E(d, 13, 6, 35, 27, '#f0c24c'); E(d, 16, 10, 32, 29, '#f7cda8'); d.polygon([(15,14),(24,8),(33,14),(24,13)], fill='#f0c24c')
    R(d, 11, 20, 14, 33, '#f0c24c'); R(d, 34, 20, 37, 33, '#d6a437'); R(d, 11, 31, 14, 32, '#c8402f'); R(d, 34, 31, 37, 32, '#c8402f')
    R(d, 20, 18, 21, 20, K); R(d, 27, 18, 28, 20, K); R(d, 18, 22, 19, 23, '#ee9a86'); R(d, 29, 22, 30, 23, '#ee9a86'); R(d, 22, 24, 26, 24, '#a8433b')
def elg(d):
    for x in (15, 21, 27, 32): R(d, x, 42, x+3, 54, '#5a3b2c')
    E(d, 10, 26, 40, 48, '#8a5a3e'); d.chord((10,26,40,48), 20, 160, fill='#6d452f')
    d.polygon([(16,34),(18,16),(31,16),(33,34)], fill='#8a5a3e'); E(d, 14, 10, 34, 25, '#96654a'); E(d, 16, 19, 32, 35, '#b98566')
    R(d, 19, 27, 20, 28, K); R(d, 28, 27, 29, 28, K); R(d, 21, 31, 27, 31, '#6d452f')
    c = '#e3c792'
    for s in (0, 1):
        def r(x, y, X, Y):
            if s: x, X = 48-X, 48-x
            R(d, x, y, X, Y, c)
        r(9, 9, 17, 12); r(4, 5, 11, 10); r(4, 1, 6, 6); r(9, 1, 11, 6); r(1, 7, 4, 9)
    R(d, 18, 15, 21, 19, '#fff'); R(d, 27, 15, 30, 19, '#fff'); R(d, 19, 17, 21, 19, K); R(d, 27, 17, 29, 19, K); R(d, 17, 14, 21, 16, '#6d452f'); R(d, 27, 14, 31, 16, '#6d452f')
def sau(d):
    for x in (15, 29): R(d, x, 44, x+3, 54, '#3b3346')
    for x, y, r in ((9,28,8),(17,24,9),(27,24,9),(35,29,8),(12,36,8),(22,36,10),(32,37,8)): E(d, x-r+3, y-r+4, x+r+3, y+r+4, '#fbf3e6')
    d.chord((8,32,44,51), 20, 160, fill='#ddd0c6')
    E(d, 14, 11, 34, 33, '#4a4058'); R(d, 9, 16, 15, 20, '#4a4058'); R(d, 33, 16, 39, 20, '#4a4058'); R(d, 10, 18, 13, 19, '#e79a93'); R(d, 35, 18, 38, 19, '#e79a93')
    for x in (15, 20, 25, 30): E(d, x-3, 5, x+5, 14, '#fbf3e6')
    E(d, 16, 16, 23, 23, '#fff'); E(d, 25, 16, 32, 23, '#fff'); R(d, 20, 19, 21, 20, K); R(d, 26, 18, 27, 19, K); R(d, 21, 27, 28, 28, '#e79a93')
def nisse(d):
    R(d, 15, 49, 21, 54, '#4a2f26'); R(d, 27, 49, 33, 54, '#4a2f26'); E(d, 11, 27, 37, 52, '#64778a'); d.chord((11,27,37,52), 10, 100, fill='#4c5d70')
    R(d, 11, 41, 37, 43, '#4a2f26'); R(d, 22, 41, 26, 43, '#f0c24c')
    E(d, 14, 17, 34, 34, '#f7cda8'); d.polygon([(12,26),(36,26),(32,38),(24,47),(16,38)], fill='#f6f1ea'); d.polygon([(30,27),(36,26),(32,38),(24,47)], fill='#d8d0cc')
    E(d, 20, 24, 28, 31, '#ee9a86'); R(d, 18, 22, 19, 24, K); R(d, 29, 22, 30, 24, K)
    d.polygon([(12,21),(36,21),(31,9),(39,3),(27,2),(18,8)], fill='#c8402f'); d.polygon([(28,21),(36,21),(31,9),(39,3),(30,6)], fill='#9f2f27'); R(d, 12, 19, 36, 22, '#e2574a'); E(d, 36, 1, 42, 7, '#fff')
def maake(d):
    R(d, 21, 46, 22, 53, '#e8862e'); R(d, 28, 46, 29, 53, '#e8862e'); R(d, 21, 53, 25, 54, '#e8862e'); R(d, 28, 53, 32, 54, '#e8862e')
    E(d, 10, 24, 38, 47, '#fff'); d.polygon([(6,34),(26,28),(30,38),(14,45),(3,44)], fill='#9fb2c4'); d.polygon([(3,44),(12,38),(16,42)], fill=K)
    E(d, 20, 8, 38, 28, '#fff'); R(d, 21, 20, 33, 32, '#fff'); d.polygon([(36,16),(46,19),(45,23),(36,22)], fill='#f0b429'); R(d, 42, 20, 43, 22, '#c8402f')
    eye(d, 30, 14); R(d, 28, 12, 34, 13, '#5c6b80')
    R(d, 37, 24, 46, 30, '#fdf3d8'); d.line((37,24,41,27,46,24), fill='#c8402f')
def troll(d):
    R(d, 13, 47, 20, 54, '#4f7056'); R(d, 28, 47, 35, 54, '#4f7056'); E(d, 7, 22, 41, 52, '#6d9670'); d.chord((7,22,41,52), 340, 90, fill='#527a5c')
    R(d, 3, 30, 9, 45, '#6d9670'); R(d, 39, 30, 44, 45, '#527a5c'); d.polygon([(10,38),(38,38),(36,49),(24,46),(12,49)], fill='#7a4f38')
    E(d, 8, 6, 40, 33, '#7dab7d'); d.polygon([(2,14),(10,16),(10,23)], fill='#7dab7d'); d.polygon([(46,14),(38,16),(38,23)], fill='#6d9670')
    for x, y in ((12,3),(16,0),(21,2),(26,0),(31,2),(35,4)): d.polygon([(x-3,y+9),(x,y),(x+4,y+9)], fill='#3f3358')
    eye(d, 15, 14, 5, 5, 2); eye(d, 28, 14, 5, 5, 1); R(d, 13, 12, 20, 13, '#3f3358'); R(d, 27, 12, 34, 13, '#3f3358')
    E(d, 19, 16, 29, 26, '#5f8f66'); R(d, 16, 28, 32, 29, '#33283f'); R(d, 18, 26, 19, 28, '#fff'); R(d, 29, 26, 30, 28, '#fff')
def pelle(d):
    R(d, 18, 48, 22, 54, '#e8862e'); R(d, 27, 48, 31, 54, '#e8862e'); E(d, 11, 14, 37, 51, '#26243d'); E(d, 16, 26, 34, 50, '#fff')
    E(d, 13, 5, 35, 27, '#26243d'); E(d, 18, 10, 34, 25, '#fff'); R(d, 26, 14, 28, 17, K)
    d.polygon([(32,13),(45,17),(44,21),(32,23)], fill='#e8562e'); d.polygon([(32,13),(36,14),(36,22),(32,23)], fill='#5b6f8f'); R(d, 37, 15, 38, 21, '#f0c24c')
for n, f in dict(kari=kari, elg=elg, sau=sau, nisse=nisse, maake=maake, troll=troll, pelle=pelle).items(): make(n, f)
def small(name, f):
    m = Image.new('RGBA', (32, 28)); d = ImageDraw.Draw(m); d.fontmode = '1'; f(d); outline(m).save(f'{A}/{name}.png')
def brev(d):
    R(d, 3, 6, 28, 23, '#fdf3d8'); d.line((3,6,15,16,16,16,28,6), fill='#c9a87a', width=1); R(d, 13, 13, 18, 18, '#c8402f')
def katt(d):
    E(d, 6, 11, 23, 26, '#e8923a'); E(d, 11, 5, 26, 18, '#f0a24c'); d.polygon([(11,10),(12,2),(17,7)], fill='#f0a24c'); d.polygon([(21,7),(25,2),(26,10)], fill='#f0a24c')
    R(d, 15, 10, 16, 12, K); R(d, 21, 10, 22, 12, K); R(d, 18, 13, 19, 13, '#c8402f'); d.line((6,22,2,18,2,12), fill='#e8923a', width=2)
def hus(d):
    R(d, 6, 13, 26, 26, '#c8402f'); d.polygon([(3,13),(16,2),(29,13)], fill='#4a4058'); R(d, 9, 16, 13, 20, '#ffd98a'); R(d, 18, 17, 22, 26, '#fff')
for n, f in dict(brev=brev, katt=katt, hus=hus).items(): small(n, f)
def tort(d):
    R(d, 4, 15, 27, 25, '#e58a86'); R(d, 20, 15, 27, 25, '#cf6d70'); R(d, 4, 13, 27, 17, '#fffaf0'); R(d, 4, 20, 27, 21, '#fff3dc'); R(d, 14, 6, 17, 13, '#ffd166'); R(d, 15, 2, 16, 5, '#f0642f')
    for x in (7, 22): R(d, x, 10, x+3, 13, '#c8402f')
def maane(d): E(d, 6, 3, 26, 24, '#ffe08f'); E(d, 13, 1, 30, 19, (0, 0, 0, 0)); R(d, 21, 9, 23, 11, '#fff')
def sol(d):
    for a in ((15,1,17,26),(3,13,29,15)): R(d, *a, '#f0a24c')
    d.line((6,4,26,24), fill='#f0a24c', width=3); d.line((26,4,6,24), fill='#f0a24c', width=3); E(d, 8, 6, 24, 22, '#ffd166')
def baal(d): d.polygon([(16,1),(25,14),(21,23),(11,23),(7,14),(12,9)], fill='#f0642f'); d.polygon([(16,9),(21,17),(18,23),(14,23),(11,17)], fill='#ffd166'); R(d, 5, 23, 27, 25, '#7a4f38')
def paraply(d):
    d.pieslice((3,3,29,29), 180, 360, fill='#c8402f'); d.pieslice((11,3,21,29), 180, 360, fill='#e58a86'); R(d, 15, 15, 16, 24, '#7a4f38'); R(d, 12, 23, 15, 24, '#7a4f38')
def fjaer(d): d.polygon([(26,2),(28,8),(18,20),(8,23),(9,14),(18,4)], fill='#fff'); d.line((25,5,4,26), fill='#9fb2c4', width=2)
def oere(d): E(d, 8, 2, 25, 20, '#f7cda8'); d.polygon([(10,14),(20,18),(16,26),(11,24)], fill='#f7cda8'); E(d, 13, 6, 21, 15, '#dba27c'); R(d, 3, 8, 4, 16, '#2f6f9a'); R(d, 0, 6, 1, 18, '#2f6f9a')
def bok(d): R(d, 3, 6, 15, 23, '#fdf3d8'); R(d, 17, 6, 29, 23, '#fdf3d8'); R(d, 15, 7, 17, 25, '#7a4f38'); [R(d, x, y, x+7, y, '#b9a88c') for x in (6, 19) for y in (10, 13, 16, 19)]
def penn(d): d.polygon([(4,25),(6,18),(11,23)], fill='#fdf3d8'); d.polygon([(6,18),(22,2),(27,7),(11,23)], fill='#ffd166'); d.polygon([(22,2),(27,7),(24,10),(19,5)], fill='#e58a86')
def stjerne(d): d.polygon([(16,1),(20,10),(30,10),(22,16),(25,26),(16,20),(7,26),(10,16),(2,10),(12,10)], fill='#ffd166')
def kopp(d): R(d, 7, 10, 21, 24, '#fff'); d.rectangle((21,13,26,20), outline='#fff', width=2); R(d, 9, 11, 19, 13, '#7a4f38'); R(d, 11, 3, 12, 7, '#d8c8d2'); R(d, 16, 2, 17, 6, '#d8c8d2')
for n, f in dict(tort=tort, maane=maane, sol=sol, baal=baal, paraply=paraply, fjaer=fjaer, oere=oere, bok=bok, penn=penn, stjerne=stjerne, kopp=kopp).items(): small(n, f)

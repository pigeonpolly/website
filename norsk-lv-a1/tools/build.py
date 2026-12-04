#!/usr/bin/env python3
"""Saliek norsk-lv-a1/dist/norsk-a1-lv.html: shell + style + plan + nodarbības + dzinējs. Viens fails bez ārējiem skriptiem."""
import glob, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rd = lambda p: open(os.path.join(R, p), encoding='utf-8').read()
data = ['window.LESSONS=[];function L(o){window.LESSONS.push(o);}']
for f in ['lessons/plan.js', 'lessons/cheat.js', 'lessons/exam.js', 'lessons/extra.js', 'lessons/missions.js'] + sorted(glob.glob(os.path.join(R, 'lessons', '[0-9][0-9].js'))):
    p = f if os.path.isabs(f) else os.path.join(R, f)
    if os.path.exists(p):
        data.append(open(p, encoding='utf-8').read())
# 🔊 iebūvētie ieraksti (tools/tts.py): window.AUD = {teksts: mp3 base64}
import json, base64
aud = {}
ip = os.path.join(R, 'audio', 'index.json')
if os.path.exists(ip):
    for text, k in json.load(open(ip, encoding='utf-8')).items():
        f = os.path.join(R, 'audio', k + '.mp3')
        if os.path.exists(f):
            aud[text] = base64.b64encode(open(f, 'rb').read()).decode()
data.append('window.AUD=' + json.dumps(aud, ensure_ascii=False) + ';')
html = rd('src/shell.html').replace('/*CSS*/', rd('src/style.css')).replace('/*DATA*/', '\n'.join(data).replace('</script', '<\\/script')).replace('/*JS*/', rd('src/pix.js') + '\n' + rd('src/viz.js') + '\n' + rd('src/engine.js'))
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(R, 'dist', 'norsk-a1-lv.html')
open(out, 'w', encoding='utf-8').write(html)
print(out, len(html) // 1024, 'KB')

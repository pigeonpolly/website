#!/usr/bin/env python3
"""Голосовые письма: одна запись на фразу, вшиваются в audio.js. Только задания с say. Повторный запуск озвучивает лишь новые.
  pip install edge-tts; python3 norsk-post/tools/voice.py"""
import asyncio, base64, json, os, re, subprocess, sys, tempfile
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(P), 'tools'))
import norsk_tts as T
F = os.path.join(P, 'audio.js')
old = json.loads(open(F).read().split('=', 1)[1].rstrip('; \n')) if os.path.exists(F) else {}
need = json.loads(subprocess.check_output(['node', '-e', f"const d=require('fs').readFileSync({json.dumps(P+'/data.js')},'utf8');console.log(JSON.stringify(eval(d+';BAGS.flatMap(b=>b.tasks).filter(t=>t.say).map(t=>[t.say,t.from])')))"]))
VO = {'elg': 'nb-NO-FinnNeural', 'troll': 'nb-NO-FinnNeural', 'nisse': 'nb-NO-FinnNeural'}
out = {}
for say, who in need:
    k = who + '|' + say
    if k not in old:
        T.VOICE = VO.get(who, 'nb-NO-PernilleNeural')
        b = asyncio.run(T.synth(say, 's'))
        if not b: sys.exit('нет записи: ' + k)
        with tempfile.TemporaryDirectory() as d:
            open(d+'/a.mp3', 'wb').write(b); assert T.pack(d+'/a.mp3', d+'/b.mp3'); old[k] = base64.b64encode(open(d+'/b.mp3', 'rb').read()).decode()
        print('новая запись', k)
    out[k] = old[k]
open(F, 'w').write('const VOICE=' + json.dumps(out, ensure_ascii=False, indent=0) + ';\n'); print(len(out), 'записей', os.path.getsize(F)//1024, 'КБ')

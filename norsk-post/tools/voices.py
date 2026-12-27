#!/usr/bin/env python3
"""Голосовые всех уровней: audio.json → audio/<номер>.mp3. Записывается один раз, готовые не трогает, ненужные удаляет. python3 norsk-post/tools/voices.py"""
import asyncio, json, os, sys, tempfile, time
P = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(os.path.dirname(P), 'tools'))
import norsk_tts as T, edge_tts
D = P + '/audio'; os.makedirs(D, exist_ok=True); need = json.load(open(P + '/audio.json')); MALE = ('elg', 'troll', 'nisse')
for f in set(os.listdir(D)) - {x[0] + '.mp3' for x in need}: os.remove(f'{D}/{f}')
todo = [x for x in need if not os.path.exists(f'{D}/{x[0]}.mp3')]; t0 = time.time(); LIM = int(os.environ.get('LIM', 50))
async def one(sem, f, who, say):
    async with sem:
        if time.time() - t0 > LIM: return
        for k in range(4):
            if time.time() - t0 > LIM: return
            try:
                with tempfile.TemporaryDirectory() as d:
                    await asyncio.wait_for(edge_tts.Communicate(say, 'nb-NO-FinnNeural' if who in MALE else 'nb-NO-PernilleNeural', rate='-12%', proxy=os.environ.get('HTTPS_PROXY')).save(d + '/a.mp3'), 25 + len(say) / 6)
                    if os.path.getsize(d + '/a.mp3') > 2000 and await asyncio.to_thread(T.pack, d + '/a.mp3', d + '/b.mp3'): os.replace(d + '/b.mp3', f'{D}/{f}.mp3') if os.stat(d).st_dev == os.stat(D).st_dev else open(f'{D}/{f}.mp3', 'wb').write(open(d + '/b.mp3', 'rb').read()); return
            except Exception as e: err = e; await asyncio.sleep(.5 + k)
        print('не вышло', say, err)
async def main(): sem = asyncio.Semaphore(6); await asyncio.gather(*[one(sem, *x) for x in todo])
asyncio.run(main()); have = [f for f in os.listdir(D)]
print(len(have), 'из', len(need), 'записей,', sum(os.path.getsize(f'{D}/{f}') for f in have) // 1024, 'КБ')

#!/usr/bin/env python3
"""Озвучка учебника /norsk/ заранее — один раз, чтобы в браузере ничего не генерировалось (как Norsk A1 latviski, docs/norsk-lv-a1.md).
Тексты — tools/norsk_tts_texts.js; голос Microsoft nb-NO-PernilleNeural через edge-tts (pip install edge-tts, хост speech.platform.bing.com;
сервис рвёт часть запросов — потоки и повторы). Файлы: site/assets/norsk-tts/<sha1(текст)[:16]>.mp3 (mono 32 кбит/с).
Только задания на слух (ls, lc). engine.js сам считает имя файла по тексту; нет файла — как раньше /api/norsk/tts (Gemini), потом голос браузера.
Повторный запуск — только новые тексты; файлы текстов, которых больше нет, удаляются.
  python3 tools/norsk_tts.py
"""
import asyncio, hashlib, json, os, subprocess, sys

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(R, 'site/assets/norsk-tts')
VOICE = 'nb-NO-PernilleNeural'
RATE = {'w': -12, 's': -6}  # % — слова чуть медленнее, фразы почти обычным темпом
CA = '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA):
    os.environ.setdefault('SSL_CERT_FILE', CA)


def key(text):  # то же считает engine.js (ttsKey): SHA-1 текста, первые 16 знаков
    return hashlib.sha1(text.encode()).hexdigest()[:16]


async def edge(text, kind):
    import edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    out = b''
    async for ch in edge_tts.Communicate(text, VOICE, rate=f'{RATE[kind]:+d}%', proxy=proxy).stream():
        if ch['type'] == 'audio':
            out += ch['data']
    if not out:
        raise RuntimeError('пустая запись')
    return out


async def synth(text, kind):
    for attempt in range(40):  # сервис часто закрывает соединение сразу — повторяем быстро
        try:
            return await asyncio.wait_for(edge(text, kind), 20)
        except Exception:
            await asyncio.sleep(0.3 + attempt * 0.1)
    return None


def pack(src, dst):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', src, '-ac', '1', '-ar', '24000', '-b:a', '32k', '-y', dst])
    return r.returncode == 0 and os.path.getsize(dst) > 0


def main():
    texts = json.loads(subprocess.check_output(['node', os.path.join(R, 'tools/norsk_tts_texts.js')]))
    os.makedirs(A, exist_ok=True)
    todo = [(t, k) for t, k in texts if not os.path.exists(os.path.join(A, key(t) + '.mp3'))]
    print(f'озвучить {len(todo)} из {len(texts)}', flush=True)
    fail, done = [], [0]

    async def run():
        sem = asyncio.Semaphore(int(os.environ.get('NORSK_TTS_PAR', '8')))

        async def one(t, k):
            async with sem:
                data = await synth(t, k)
            if not data:
                fail.append(t); print('✗', t[:60], flush=True); return
            f = os.path.join(A, key(t) + '.mp3'); raw = f + '.raw.mp3'
            open(raw, 'wb').write(data)
            if not pack(raw, f):
                os.replace(raw, f)
            elif os.path.exists(raw):
                os.remove(raw)
            done[0] += 1
            if done[0] % 100 == 0:
                print(f'новых {done[0]}/{len(todo)}', flush=True)
        await asyncio.gather(*[one(t, k) for t, k in todo])
    asyncio.run(run())
    used = {key(t) for t, _ in texts}
    for fn in os.listdir(A):
        if not fn.endswith('.mp3') or fn[:-4] not in used or fn.endswith('.raw.mp3'):
            os.remove(os.path.join(A, fn))
    have = [k for k in used if os.path.exists(os.path.join(A, k + '.mp3'))]
    size = sum(os.path.getsize(os.path.join(A, k + '.mp3')) for k in have)
    print(f'ГОТОВО: {len(have)} из {len(texts)}, новых {done[0]}, не вышло {len(fail)}, {size // 1024} КБ', flush=True)
    sys.exit(1 if fail else 0)


if __name__ == '__main__':
    main()

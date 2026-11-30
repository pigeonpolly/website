#!/usr/bin/env python3
"""Ierunā kursa tekstus ar neironu balsi — VIENU reizi; build.py ierakstus iebūvē HTML failā (lapā nekas netiek ģenerēts).
Ieraksti: norsk-lv-a1/audio/<atslēga>.mp3 + audio/index.json {teksts: atslēga}. Atkārtota palaišana ierunā tikai jaunos tekstus.

Balss (Alina 30.11): Microsoft nb-NO-PernilleNeural caur edge-tts (pip install edge-tts; tīklā vajag speech.platform.bing.com).
Serviss reizēm aizver savienojumu — skripts mēģina vēlreiz.
  python3 norsk-lv-a1/tools/tts.py
Rezerves variants — Google Cloud TTS: NOLV_ENGINE=google (Network secret texttospeech.googleapis.com, galvene x-goog-api-key).
"""
import asyncio, base64, hashlib, json, os, ssl, subprocess, sys, time, urllib.request

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(R, 'audio')
ENGINE = os.environ.get('NOLV_ENGINE', 'edge')
VOICE = os.environ.get('NOLV_VOICE', 'nb-NO-PernilleNeural' if ENGINE == 'edge' else 'nb-NO-Wavenet-F')
RATE = {'w': -12, 's': -6}  # % — vārdi lēnāk, teikumi gandrīz dabiski
CA = '/root/.ccr/ca-bundle.crt'
if os.path.exists(CA):
    os.environ.setdefault('SSL_CERT_FILE', CA)


def key(text, kind):
    return hashlib.sha1(f'{VOICE}|{RATE[kind]}|{text}'.encode()).hexdigest()[:14]


async def edge(text, kind):
    import edge_tts
    proxy = os.environ.get('HTTPS_PROXY') or os.environ.get('https_proxy')
    c = edge_tts.Communicate(text, VOICE, rate=f'{RATE[kind]:+d}%', proxy=proxy)
    out = b''
    async for ch in c.stream():
        if ch['type'] == 'audio':
            out += ch['data']
    if not out:
        raise RuntimeError('tukšs ieraksts')
    return out


def google(text, kind):
    ctx = ssl.create_default_context(cafile=CA) if os.path.exists(CA) else ssl.create_default_context()
    body = {'input': {'text': text}, 'voice': {'languageCode': 'nb-NO', 'name': VOICE},
            'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': 1 + RATE[kind] / 100}}
    req = urllib.request.Request('https://texttospeech.googleapis.com/v1/text:synthesize', data=json.dumps(body).encode(),
                                 headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ.get('GOOGLE_TTS_KEY', 'proxy')})
    with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
        return base64.b64decode(json.load(r)['audioContent'])


async def pack(path):
    """Saspiež ierakstu (mono, 24 kbit/s): runai pietiek, un HTML fails paliek < 25 MB (Cloudflare faila limits)."""
    tmp = path + '.tmp.mp3'
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', '24000', '-b:a', '24k', '-y', tmp])
    if r.returncode == 0 and os.path.exists(tmp):
        os.replace(tmp, path)


async def synth_edge(text, kind):
    for attempt in range(14):
        try:
            return await asyncio.wait_for(edge(text, kind), 20)
        except Exception:
            await asyncio.sleep(1 + attempt)
    return None


def synth_google(text, kind):
    for attempt in range(6):
        try:
            return google(text, kind)
        except Exception:
            time.sleep(2 + attempt * 2)
    return None


def main():
    texts = json.loads(subprocess.check_output(['node', os.path.join(R, 'tools', 'tts_texts.js')], stderr=subprocess.DEVNULL))
    os.makedirs(A, exist_ok=True)
    ip = os.path.join(A, 'index.json')
    todo = [(t, k) for t, k in texts if not os.path.exists(os.path.join(A, key(t, k) + '.mp3'))]
    print(f'jāierunā {len(todo)} no {len(texts)}', flush=True)
    fail, done = [], [0]

    def store(text, kind, data):
        if not data:
            fail.append(text); print('✗', text, flush=True); return
        f = os.path.join(A, key(text, kind) + '.mp3'); open(f, 'wb').write(data); pack(f)
        done[0] += 1
        if done[0] % 50 == 0:
            print(f'jauni {done[0]}/{len(todo)}', flush=True)

    if ENGINE == 'edge':
        async def run():
            sem = asyncio.Semaphore(int(os.environ.get('NOLV_PAR', '8')))
            async def one(t, k):
                async with sem:
                    store(t, k, await synth_edge(t, k))
            await asyncio.gather(*[one(t, k) for t, k in todo])
        asyncio.run(run())
    else:
        for t, k in todo:
            store(t, k, synth_google(t, k))
    index = {t: key(t, kd) for t, kd in texts if os.path.exists(os.path.join(A, key(t, kd) + '.mp3'))}
    json.dump(index, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    used = set(index.values())
    for fn in os.listdir(A):
        if fn.endswith('.mp3') and fn[:-4] not in used:
            os.remove(os.path.join(A, fn))
    size = sum(os.path.getsize(os.path.join(A, k + '.mp3')) for k in used)
    print(f'GATAVS: {len(index)} ieraksti, jauni {done[0]}, neizdevās {len(fail)}, {size // 1024} KB', flush=True)


if __name__ == '__main__':
    main()

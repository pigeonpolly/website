#!/usr/bin/env python3
"""Ierunā kursa tekstus ar Google Cloud Text-to-Speech (neironu balss nb-NO) — VIENU reizi.
Ieraksti glabājas norsk-lv-a1/audio/<atslēga>.mp3 un audio/index.json {teksts: atslēga}; build.py tos iebūvē HTML failā,
tāpēc lapā nekas netiek ģenerēts no jauna. Atkārtota palaišana ierunā tikai jaunos tekstus.

Ključs: tīkla noslēpums (Network secret) hostam texttospeech.googleapis.com ar galveni x-goog-api-key — starpniekserveris to pieliek pats.
  python3 norsk-lv-a1/tools/tts.py            # visi jaunie teksti
  python3 norsk-lv-a1/tools/tts.py --voices   # pieejamās nb-NO balsis
"""
import hashlib, json, os, subprocess, sys, time, base64, urllib.request, ssl

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
A = os.path.join(R, 'audio')
VOICE = os.environ.get('NOLV_VOICE', 'nb-NO-Wavenet-F')
RATE = {'w': 0.85, 's': 0.92}  # vārdi — lēnāk, teikumi — gandrīz dabiski
API = 'https://texttospeech.googleapis.com/v1/'
CA = '/root/.ccr/ca-bundle.crt'
ctx = ssl.create_default_context(cafile=CA) if os.path.exists(CA) else ssl.create_default_context()


def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None,
                                 headers={'Content-Type': 'application/json', 'x-goog-api-key': os.environ.get('GOOGLE_TTS_KEY', 'proxy')})
    with urllib.request.urlopen(req, context=ctx, timeout=60) as r:
        return json.load(r)


def key(text, kind):
    return hashlib.sha1(f'{VOICE}|{RATE[kind]}|{text}'.encode()).hexdigest()[:14]


def main():
    if '--voices' in sys.argv:
        for v in call('voices?languageCode=nb-NO')['voices']:
            print(v['name'], v['ssmlGender'], v.get('naturalSampleRateHertz'))
        return
    texts = json.loads(subprocess.check_output(['node', os.path.join(R, 'tools', 'tts_texts.js')], stderr=subprocess.DEVNULL))
    os.makedirs(A, exist_ok=True)
    ip = os.path.join(A, 'index.json')
    index = json.load(open(ip, encoding='utf-8')) if os.path.exists(ip) else {}
    new = 0
    for text, kind in texts:
        k = key(text, kind)
        f = os.path.join(A, k + '.mp3')
        if not os.path.exists(f):
            body = {'input': {'text': text}, 'voice': {'languageCode': 'nb-NO', 'name': VOICE},
                    'audioConfig': {'audioEncoding': 'MP3', 'speakingRate': RATE[kind], 'sampleRateHertz': 22050}}
            for attempt in range(4):
                try:
                    data = call('text:synthesize', body)
                    break
                except Exception as e:
                    print('  atkārto', text[:40], e, flush=True)
                    time.sleep(3 * (attempt + 1))
            else:
                print('✗ neizdevās:', text); continue
            open(f, 'wb').write(base64.b64decode(data['audioContent']))
            new += 1
            if new % 50 == 0:
                print(new, 'jauni…', flush=True)
        index[text] = k
    # tikai aktuālie teksti
    index = {t: index[t] for t, _ in texts if t in index}
    json.dump(index, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0, sort_keys=True)
    used = set(index.values())
    for fn in os.listdir(A):
        if fn.endswith('.mp3') and fn[:-4] not in used:
            os.remove(os.path.join(A, fn))
    size = sum(os.path.getsize(os.path.join(A, k + '.mp3')) for k in used)
    print(f'gatavs: {len(index)} ieraksti, jauni {new}, {size // 1024} KB')


if __name__ == '__main__':
    main()

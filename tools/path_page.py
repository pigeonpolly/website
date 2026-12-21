#!/usr/bin/env python3
"""«Путь Полли» — закрытая вики Алины: /polly-path/ (worker/path.js, docs/path.md).

Собирает worker/path-page.js из content/path/shell.html и бука — markdown-экспорта дока
«Pigeon Polly: брендбук и план на 6 месяцев». Бук в репозиторий НЕ кладём (репозиторий публичный):
текст шифруется AES-256-GCM случайным ключом, ключ завёрнут открытым ключом RSA-OAEP из
content/path/key.json. Закрытый ключ лежит там же, зашифрованный паролем Алины (PBKDF2-SHA256),
поэтому новый бук можно собрать без пароля — открыть его сможет только она.

  python3 tools/path_page.py путь/к/буку.md            # пересобрать страницу
  PATH_PASS='…' python3 tools/path_page.py --newkey    # один раз: новая пара ключей (старые сборки не откроются)
  python3 tools/path_page.py --media файл.mp4 имя «Название»  # видео → site/assets/path/имя.bin (шифр) + content/path/media.json
  python3 tools/path_page.py --art-keys путь/к/буку.md  # ключи разделов и первых ячеек таблиц для content/path/art.json
  python3 tools/path_page.py --sklad склад.json  # выгрузка tools/path_sklad.py pull → content/path/sklad.json (шифр); потом пересобрать страницу
"""
import base64, datetime, hashlib, html, json, os, re, sys, unicodedata
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import padding, rsa
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
from cryptography.hazmat.primitives.kdf.pbkdf2 import PBKDF2HMAC

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KEY = os.path.join(ROOT, 'content', 'path', 'key.json')
MEDIA = os.path.join(ROOT, 'content', 'path', 'media.json')
SKLAD = os.path.join(ROOT, 'content', 'path', 'sklad.json')  # склад постов в шифре (tools/path_sklad.py → --sklad)
SHELL = os.path.join(ROOT, 'content', 'path', 'shell.html')
ART = os.path.join(ROOT, 'content', 'path', 'art.json')  # картинки бука: ключ — akey(заголовка раздела / первой ячейки строки), текста бука тут нет
OUT = os.path.join(ROOT, 'worker', 'path-page.js')
ITER = 310000
DOC_URL = 'https://claude.ai/artifact/373pt13W42tCEdLf6jh8a6'
OAEP = padding.OAEP(mgf=padding.MGF1(algorithm=hashes.SHA256()), algorithm=hashes.SHA256(), label=None)
b64 = lambda b: base64.b64encode(b).decode()


def norm_pass(s):  # так же в shell.html: регистр и лишние пробелы не важны
    return re.sub(r'\s+', ' ', unicodedata.normalize('NFC', s).strip().lower())


def new_key():
    pw = os.environ.get('PATH_PASS', '')
    if len(pw) < 12:
        sys.exit('PATH_PASS: пароль от 12 символов')
    priv = rsa.generate_private_key(public_exponent=65537, key_size=3072)
    der = priv.private_bytes(serialization.Encoding.DER, serialization.PrivateFormat.PKCS8, serialization.NoEncryption())
    pub = priv.public_key().public_bytes(serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo)
    salt, iv = os.urandom(16), os.urandom(12)
    k = PBKDF2HMAC(algorithm=hashes.SHA256(), length=32, salt=salt, iterations=ITER).derive(norm_pass(pw).encode())
    os.makedirs(os.path.dirname(KEY), exist_ok=True)
    json.dump({'pub': b64(pub), 'priv': b64(AESGCM(k).encrypt(iv, der, None)), 'salt': b64(salt), 'iv': b64(iv), 'iter': ITER},
              open(KEY, 'w'), indent=1)
    print('ключ записан:', os.path.relpath(KEY, ROOT))


def pub_key():
    k = json.load(open(KEY))
    return k, serialization.load_der_public_key(base64.b64decode(k['pub']))


def seal(data):  # → {iv, ct, k}: AES-GCM + ключ, завёрнутый RSA-OAEP
    k, pub = pub_key()
    aes, iv = os.urandom(32), os.urandom(12)
    return {'iv': b64(iv), 'ct': b64(AESGCM(aes).encrypt(iv, data, None)), 'k': b64(pub.encrypt(aes, OAEP))}


def add_sklad(src):  # склад постов из Notion (tools/path_sklad.py pull) → шифр в content/path/sklad.json
    keep = ('id', 'title', 'line', 'kind', 'fmt', 'season', 'status', 'nets', 'week', 'caption', 'how', 'imgs', 'drive', 'pin', 'url')
    rows = [{k: r.get(k) for k in keep} for r in json.load(open(src))]
    json.dump({'built': datetime.date.today().isoformat(), 'n': len(rows),
               'box': seal(json.dumps(rows, ensure_ascii=False, separators=(',', ':')).encode())}, open(SKLAD, 'w'))
    print('склад: %d постов → %s' % (len(rows), os.path.relpath(SKLAD, ROOT)))


def add_media(src, name, title):
    if not re.fullmatch(r'[a-z0-9-]{2,40}', name):
        sys.exit('имя: латиница, цифры, дефис')
    k, pub = pub_key()
    aes, iv = os.urandom(32), os.urandom(12)
    data = open(src, 'rb').read()
    d = os.path.join(ROOT, 'site', 'assets', 'path')
    os.makedirs(d, exist_ok=True)
    open(os.path.join(d, name + '.bin'), 'wb').write(AESGCM(aes).encrypt(iv, data, None))
    media = json.load(open(MEDIA)) if os.path.exists(MEDIA) else []
    media = [m for m in media if m['name'] != name] + [{'name': name, 'title': title, 'src': '/assets/path/%s.bin' % name,
              'mime': 'video/mp4' if src.endswith('.mp4') else 'application/octet-stream', 'iv': b64(iv), 'k': b64(pub.encrypt(aes, OAEP)), 'bytes': len(data)}]
    json.dump(media, open(MEDIA, 'w'), ensure_ascii=False, indent=1)
    print('видео:', name, len(data) // 1024, 'КБ')


# ---------- markdown → html (только то, что бывает в экспорте дока) ----------
def akey(t):  # ключ для art.json: хэш без самого текста
    t = re.sub(r'[*\\`«»"’\']', '', t)
    return hashlib.sha1(re.sub(r'\s+', ' ', t).strip().lower().encode()).hexdigest()[:10]


ARTMAP = json.load(open(ART)) if os.path.exists(ART) else {'sections': {}, 'rows': {}}
SPECIMEN = ('<div class="spec"><div><small>Заголовки · Fraunces</small><p class="s1">Small days, kept.</p>'
            '<p class="s2"><em>Slow mail from Mr. Chew</em></p></div><div><small>Текст · Inter</small>'
            '<p class="s3">Hi from Riga, where the tram is late and the coffee isn’t.</p><p class="s4">— Alina &amp; Polly</p></div></div>'
            '<div class="prop"><span style="flex:60;background:#E7E1D3">бумага 60%</span>'
            '<span style="flex:30;background:#2A1B1E;color:#FBF8F1">тушь 30%</span><span style="flex:10;background:#D99265">10%</span></div>')


def lum(hx):
    r, g, b = (int(hx[i:i + 2], 16) / 255 for i in (1, 3, 5))
    return .2126 * r + .7152 * g + .0722 * b


def fancy_table(rows, art=None):  # палитра → образцы цветов; таблица с картинками в art.json → карточки
    head = rows[0]
    up = [h.strip().upper() for h in head]
    if 'HEX' in up:
        hi = up.index('HEX'); ni = 1 if hi == 0 else 0; out = ''
        for r in rows[1:]:
            hx = (r[hi] if hi < len(r) else '').strip()
            if not re.fullmatch(r'#[0-9A-Fa-f]{6}', hx): return None
            rest = ' · '.join(inline(r[j]) for j in range(len(r)) if j not in (hi, ni) and r[j])
            out += ('<button class="sw%s" data-hex="%s" style="--c:%s" title="Скопировать %s"><span class="swc"><code>%s</code></span>'
                    '<b>%s</b><small>%s</small></button>') % (' dk' if lum(hx) < .45 else '', hx, hx, hx, hx.upper(), inline(r[ni]), rest)
        return '<div class="swatches">%s</div>' % out + (SPECIMEN if art and art.get('specimen') else '')
    imgs = [ARTMAP['rows'].get(akey(r[0])) for r in rows[1:]]
    if sum(1 for x in imgs if x) < max(2, (len(imgs) + 1) // 2): return None
    out = ''
    for r, img in zip(rows[1:], imgs):
        pic = '<img src="/images/%s" alt="" loading="lazy">' % img if img else '<span class="rc-ph"></span>'
        more = ''.join('<p><i>%s</i> %s</p>' % (inline(head[j]), inline(r[j])) for j in range(1, len(r)) if r[j] and r[j] not in ('—', '-') and j < len(head))
        out += '<figure class="rc">%s<figcaption><b>%s</b>%s</figcaption></figure>' % (pic, inline(r[0]), more)
    return '<div class="rcards">%s</div>' % out


def gallery(art):
    items = []
    for g in art.get('gallery', []):
        pth, cap = (g, '') if isinstance(g, str) else (g[0], g[1])
        items.append('<figure><a href="/images/%s" target="_blank" rel="noopener"><img src="/images/%s" alt="" loading="lazy"></a>%s</figure>'
                     % (pth, pth, '<figcaption>%s</figcaption>' % html.escape(cap) if cap else ''))
    if not items: return ''
    return '<div class="gal%s">%s%s</div>' % (' g' + str(min(len(items), 4)), '<div class="kicker">%s</div>' % html.escape(art['gal']) if art.get('gal') else '', ''.join(items))


def inline(s):
    s = html.escape(unbr(s), quote=False)
    s = re.sub(r'`([^`]+)`', r'<code>\1</code>', s)
    s = re.sub(r'\[([^\]]+)\]\((https?://[^)\s]+)\)', lambda m: '<a href="%s" target="_blank" rel="noopener">%s</a>' % (m.group(2).replace('"', '%22'), m.group(1)), s)
    s = re.sub(r'\*\*(.+?)\*\*', r'<strong>\1</strong>', s)
    s = re.sub(r'(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])', r'<em>\1</em>', s)
    s = re.sub(r'(?<![\w/#&"=])#([0-9A-Fa-f]{6})\b', r'<span class="hx"><i style="background:#\1"></i>#\1</span>', s)
    return s


def unbr(s):  # экспорт дока экранирует квадратные скобки: \\[S01\\] → [S01]
    return re.sub(r'\\([\[\]])', r'\1', s)


def cells(line):
    line = line.strip()
    if line.startswith('|'): line = line[1:]
    if line.endswith('|'): line = line[:-1]
    return [c.strip() for c in re.split(r'(?<!\\)\|', line)]


def md_blocks(lines):
    out, para, i = [], [], 0
    def flush():
        if para:
            out.append('<p>%s</p>' % inline(' '.join(para)))
            para.clear()
    while i < len(lines):
        ln = lines[i].rstrip()
        if not ln.strip():
            flush(); i += 1; continue
        m = re.match(r'^(#{1,4})\s+(.*)$', ln)
        if m:
            flush(); out.append(('h', len(m.group(1)), m.group(2).strip())); i += 1; continue
        if ln.startswith('|'):
            flush(); rows = []
            while i < len(lines) and lines[i].strip().startswith('|'):
                rows.append(cells(lines[i])); i += 1
            rows = [r for r in rows if not all(re.fullmatch(r':?-{2,}:?', c or '-') for c in r)]
            if rows:
                h = ''.join('<th>%s</th>' % inline(c) for c in rows[0])
                b = ''.join('<tr>%s</tr>' % ''.join('<td>%s</td>' % inline(c) for c in r) for r in rows[1:])
                out.append(('table', rows, '<div class="tw"><table><thead><tr>%s</tr></thead><tbody>%s</tbody></table></div>' % (h, b)))
            continue
        if ln.startswith('>'):
            flush(); q = []
            while i < len(lines) and lines[i].startswith('>'):
                q.append(lines[i][1:].strip()); i += 1
            out.append('<blockquote>%s</blockquote>' % ''.join('<p>%s</p>' % inline(x) for x in q if x))
            continue
        m = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', ln)
        if m:
            flush(); ordered = m.group(2)[0].isdigit(); items = []
            while i < len(lines):
                m2 = re.match(r'^(\s*)([-*]|\d+\.)\s+(.*)$', lines[i].rstrip())
                if not m2: break
                items.append(m2.group(3)); i += 1
            tag = 'ol' if ordered else 'ul'
            out.append('<%s>%s</%s>' % (tag, ''.join('<li>%s</li>' % inline(x) for x in items), tag))
            continue
        if re.fullmatch(r'-{3,}|\*{3,}', ln.strip()):
            flush(); out.append('<hr>'); i += 1; continue
        para.append(ln.strip()); i += 1
    flush()
    return out


def num(s):  # «1 350 €», «≈ 120 €», «8%» → число или None
    m = re.search(r'-?\d[\d\s  ]*(?:[.,]\d+)?', s or '')
    if not m: return None
    return float(re.sub(r'[\s  ]', '', m.group(0)).replace(',', '.'))


MONTHS = {'Январь': '2027-01', 'Февраль': '2027-02', 'Март': '2027-03', 'Апрель': '2027-04', 'Май': '2027-05', 'Июнь': '2027-06'}
GEN = {'января': 1, 'февраля': 2, 'марта': 3, 'апреля': 4, 'мая': 5, 'июня': 6, 'июля': 7, 'августа': 8, 'декабря': 12}
CAL, PROD = 'Календарь по дням', 'Главный продукт по шагам'  # свои вкладки, не в «Справке»


def iso(day, mon):  # декабрь — 2026, остальное — 2027
    return '%d-%02d-%02d' % (2026 if mon == 12 else 2027, mon, day)


def span(s):  # «4–17 января», «2 марта», «28 июня – 4 июля» → (начало, конец)
    pts = re.findall(r'(\d{1,2})(?:\s+([а-я]+))?', s)
    mons, nxt = [], None
    for d, m in reversed(pts):
        nxt = GEN.get(m, nxt)
        mons.append((int(d), nxt))
    mons.reverse()
    if not mons or None in [m for _, m in mons]: return None, None
    return iso(*mons[0]), iso(*mons[-1])


def calendar(tables):  # Дата | Что | Тема | Мин; пустая дата — тот же день
    out, cur = [], None
    for sec, sub, rows in tables:
        if not sec.startswith(CAL) or not rows or rows[0][0] != 'Дата': continue
        for r in rows[1:]:
            if len(r) < 3: continue
            m = re.search(r'(\d{1,2})\.(\d{2})', r[0])
            if m: cur = iso(int(m.group(1)), int(m.group(2)))
            if not cur or not r[1]: continue
            t, _, en = unbr(r[2]).partition(' · EN: ')
            codes = re.findall(r'\[([A-Z]\d{2})\]', t)
            t = re.sub(r'\s*\[[A-Z]\d{2}\]', '', t).strip()
            out.append({'d': cur, 'k': r[1], 't': t, 'en': en.strip().strip('“”"'), 'm': r[3] if len(r) > 3 else '', 'sk': codes})
    return out


def build(md_path):
    md = open(md_path, encoding='utf-8').read().replace('\r\n', '\n')
    blocks = md_blocks(md.split('\n'))
    sections, cur, h2n, tables = [], None, 0, []
    for b in blocks:
        if isinstance(b, tuple) and b[0] == 'h':
            lvl, title = b[1], re.sub(r'\*\*', '', b[2])
            if lvl == 1: continue
            if lvl == 2:
                h2n += 1
                cur = {'id': 's%02d' % h2n, 'title': title, 'parts': [], 'subs': []}
                art = ARTMAP['sections'].get(akey(title), {})
                if art.get('hero'): cur['hero'] = art['hero']; cur['pos'] = art.get('pos', '50% 50%')
                cur['_art'] = art
                sections.append(cur); continue
            if cur is None: continue
            sid = '%s-%d' % (cur['id'], len(cur['subs']) + 1)
            cur['subs'].append({'id': sid, 'title': title})
            cur['parts'].append('<h3 id="%s">%s</h3>' % (sid, inline(title))); continue
        if cur is None: continue  # строка с датой и автором под заголовком
        if cur['title'].startswith(CAL) or (cur['title'].startswith(PROD) and isinstance(b, tuple) and b[0] == 'table'):
            if isinstance(b, tuple) and b[0] == 'table': tables.append((cur['title'], cur['subs'][-1]['title'] if cur['subs'] else '', b[1]))
            continue
        if isinstance(b, tuple) and b[0] == 'table':
            tables.append((cur['title'], cur['subs'][-1]['title'] if cur['subs'] else '', b[1]))
            cur['parts'].append(fancy_table(b[1], cur['_art']) or b[2])
        else:
            cur['parts'].append(b)
    prod = next((x for x in sections if x['title'].startswith(PROD)), None)
    sections = [x for x in sections if not x['title'].startswith((CAL, PROD))]
    prod_html = ''.join(prod['parts']) if prod else ''
    if prod_html.startswith('<p><strong>'): prod_html = '<p class="lead">' + prod_html[3:]
    # «раздел «Метрики»» → ссылка на раздел
    names = [(s['title'], s['id']) for s in sections] + [(x['title'], x['id']) for s in sections for x in s['subs']]
    def xref(m):
        t = m.group(1)
        if len(t) < 4: return m.group(0)
        for name, sid in names:
            if name.lower().startswith(t.lower()) or t.lower().startswith(name.lower()):
                return '<a href="#book/%s" class="xref">«%s»</a>' % (sid, t)
        return m.group(0)
    for s in sections:
        art = s.pop('_art')
        h = ''.join(s.pop('parts'))
        if h.startswith('<p><strong>'): h = '<p class="lead">' + h[3:]  # первая фраза раздела — крупно
        g = gallery(art)
        if g:
            k = h.find('</p>') + 4 if h.startswith('<p') else 0
            h = h[:k] + g + h[k:]
        s['html'] = re.sub(r'(?<![\w>])«([^«»<]{4,60})»(?![^<]*</a>)', xref, h)
        s['text'] = re.sub(r'\s+', ' ', html.unescape(re.sub(r'<[^>]+>', ' ', s['html']))).strip()

    def table(sec_start, sub_start=None, head=None):
        for sec, sub, rows in tables:
            if not sec.startswith(sec_start): continue
            if sub_start is not None and not sub.startswith(sub_start): continue
            if head and not rows[0][0].startswith(head): continue
            return rows
        return []

    weeks = []
    for r in table('План на 26', 'Неделя за', '#')[1:]:
        if len(r) < 4 or num(r[0]) is None: continue
        ig, lst = (r[3].split('/') + [''])[:2]
        weeks.append({'n': int(num(r[0])), 'dates': r[1], 'tasks': inline(r[2]), 'ig': num(ig), 'list': num(lst)})
    modes = []
    for r in table('Режимы недели', '', 'Режим')[1:]:
        if len(r) < 4: continue
        modes.append({'icon': r[0][:1], 'name': r[0][1:].strip(), 'when': r[1], 'keep': inline(r[2]), 'time': r[3]})
    gates = []
    for r in table('Метрики', 'Ворота', 'Ворота')[1:]:
        if len(r) < 6: continue
        w = re.search(r'неделя\s+(\d+)', r[1])
        gates.append({'name': r[0], 'when': r[1], 'week': int(w.group(1)) if w else None, 'ig': num(r[2]), 'list': num(r[3]),
                      'paid': num(r[4]), 'money': r[5], 'hit': num(r[6]) if len(r) > 6 else None})
    fin = []
    for r in table('Финансовый баланс', '', 'Месяц')[1:]:
        m = re.match(r'(\S+),\s*план', r[0])
        if not m or m.group(1) not in MONTHS or len(r) < 11: continue
        fin.append({'m': MONTHS[m.group(1)], 'label': m.group(1), 'kofi': num(r[1]), 'substack': num(r[2]), 'auction': num(r[3]),
                    'ads': num(r[4]), 'total': num(r[5]), 'fees': num(r[6]), 'tax': num(r[7]), 'cost': num(r[8]), 'net': num(r[9])})
    steps = []
    for r in table(PROD, '', 'Шаг')[1:]:
        if len(r) < 6: continue
        a, z = span(r[1])
        steps.append({'name': r[0], 'when': r[1], 'from': a, 'to': z, 'what': inline(r[2]), 'you': inline(r[3]), 'claude': inline(r[4]), 'need': inline(r[5])})
    cal = calendar(tables)
    media = json.load(open(MEDIA)) if os.path.exists(MEDIA) else []
    payload = {'v': 1, 'built': datetime.date.today().isoformat(), 'doc': DOC_URL, 'sections': sections, 'weeks': weeks,
               'modes': modes, 'gates': gates, 'fin': fin, 'media': media,
               'cal': cal, 'product': {'html': prod_html, 'steps': steps}}
    k, _ = pub_key()
    box = seal(json.dumps(payload, ensure_ascii=False, separators=(',', ':')).encode())
    data = {'key': {x: k[x] for x in ('priv', 'salt', 'iv', 'iter')}, 'box': box}
    sk = json.load(open(SKLAD)) if os.path.exists(SKLAD) else None
    if sk: data['sklad'] = sk['box']
    shell = open(SHELL, encoding='utf-8').read()
    if '/*DATA*/null' not in shell:
        sys.exit('shell.html: нет /*DATA*/null')
    page = shell.replace('/*DATA*/null', json.dumps(data, separators=(',', ':')))
    open(OUT, 'w', encoding='utf-8').write('// Собрано tools/path_page.py (content/path/shell.html + зашифрованный бук) — руками не править.\n'
                                           'export const PATH_HTML = %s;\n' % json.dumps(page, ensure_ascii=False))
    days = sorted({x['d'] for x in cal})
    print('разделов %d, недель %d, ворот %d, месяцев %d, видео %d, склад %s, календарь %d дел / %d дней (%s — %s), шагов продукта %d → %s (%d КБ)' % (
        len(sections), len(weeks), len(gates), len(fin), len(media), sk['n'] if sk else 'нет', len(cal), len(days),
        days[0] if days else '—', days[-1] if days else '—', len(steps), os.path.relpath(OUT, ROOT), os.path.getsize(OUT) // 1024))
    if any(x['from'] is None for x in steps): print('⚠ шаг продукта без дат:', [x['name'] for x in steps if x['from'] is None])
    for name, got in (('недели', weeks), ('режимы', modes), ('ворота', gates), ('финансы', fin), ('календарь', cal), ('шаги продукта', steps)):
        if not got: print('⚠ не нашлась таблица:', name)


if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['--newkey']: new_key()
    elif a[:1] == ['--media'] and len(a) >= 3: add_media(a[1], a[2], a[3] if len(a) > 3 else a[2])
    elif a[:1] == ['--sklad'] and len(a) == 2: add_sklad(a[1])
    elif a[:1] == ['--art-keys'] and len(a) == 2:
        for b in md_blocks(open(a[1], encoding='utf-8').read().split('\n')):
            if isinstance(b, tuple) and b[0] == 'h' and b[1] == 2: print('S', akey(re.sub(r'\*\*', '', b[2])), b[2])
            if isinstance(b, tuple) and b[0] == 'table':
                for r in b[1][1:]: print('  R', akey(r[0]), r[0][:60])
    elif len(a) == 1: build(a[0])
    else: sys.exit(__doc__)

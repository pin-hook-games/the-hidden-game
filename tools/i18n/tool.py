"""Catalog / apply tool for The Hidden Game English build.
  python3 tool.py cat FILE.js      -> cat/FILE.tsv   (id \t key \t text)  strings to translate
  python3 tool.py apply FILE.js    -> en/FILE.js     using tr/FILE.tsv (id \t english)
  python3 tool.py todo             -> files with missing translations
Answer keys (any/all/a arrays) are merged as "ita|eng" so both languages are accepted."""
import sys, os, re, json
sys.path.insert(0, os.path.dirname(__file__))
from jsstr import scan, wants

R = '/home/claude/the-hidden-game/'
H = '/home/claude/i18n/'
ANS = {'any', 'all'}
NL = '⏎'

def keyof(src, start):
    seg = src[max(0, start - 300):start - 1]
    m = re.search(r'([A-Za-z_$][\w$]*)\s*:\s*(\[[^\]\[{}]*)?$', seg)
    if m:
        k = m.group(1)
        inarr = m.group(2) is not None
        return k + ('[]' if inarr else '')
    return ''

def entries(fname):
    src = open(R + fname, encoding='utf-8').read()
    out = []
    for i, (s, e, q, inner) in enumerate(scan(src)):
        k = keyof(src, s)
        base = k.rstrip('[]')
        force = base in ANS or (k == 'a[]')
        if base == 'a' and not k.endswith('[]'):
            force = False  # option id like a:"e"
        if base == 'o' and re.fullmatch(r'[a-z0-9]{1,3}', inner):
            continue
        if force and inner.strip() and re.search(r'[A-Za-zÀ-ÿ]', inner) and base != 'appIds':
            out.append((i, s, e, q, inner, k))
        elif wants(inner) and base not in ('appIds', 'id', 'kind', 'unlock', 'icon', 'ic', 'col', 'bg', 'fill', 'class', 'cls'):
            out.append((i, s, e, q, inner, k))
    return src, out

def cat(fname):
    src, ents = entries(fname)
    os.makedirs(H + 'cat', exist_ok=True)
    with open(H + 'cat/' + fname.replace('.js', '.tsv'), 'w', encoding='utf-8') as f:
        for (i, s, e, q, inner, k) in ents:
            f.write(f"{i}\t{k}\t{inner.replace(chr(10), NL).replace(chr(9), ' ')}\n")
    return len(ents)

def load_tr(fname):
    p = H + 'tr/' + fname.replace('.js', '.tsv')
    d = {}
    if not os.path.exists(p): return d
    for line in open(p, encoding='utf-8'):
        line = line.rstrip('\n')
        if not line or '\t' not in line: continue
        i, t = line.split('\t', 1)
        d[int(i)] = t.replace(NL, '\n')
    return d

def esc(t, q):
    if q == '`':
        t = re.sub(r'(?<!\\)`', r'\\`', t)
        return t
    return re.sub(r'(?<!\\)' + re.escape(q), '\\' + q, t)

def apply(fname, strict=False):
    src, ents = entries(fname)
    tr = load_tr(fname)
    missing = [i for (i, *_r) in ents if i not in tr]
    if missing and strict:
        print(fname, 'MISSING', len(missing), missing[:10]); return False
    pieces = []; last = 0
    MON = dict(gen='Jan', feb='Feb', mar='Mar', apr='Apr', mag='May', giu='Jun', lug='Jul', ago='Aug', set='Sep', ott='Oct', nov='Nov', dic='Dec')
    have = {x[0] for x in ents}
    extra = []
    for j, (s0, e0, q0, inner0) in enumerate(scan(src)):
        if j in have: continue
        m = re.fullmatch(r'(\d{1,2}) (gen|feb|mar|apr|mag|giu|lug|ago|set|ott|nov|dic)', inner0)
        if m: extra.append((j, s0, e0, q0, inner0, '#date'))
        elif inner0 in ('ieri', 'oggi', 'adesso', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab', 'dom'): extra.append((j, s0, e0, q0, inner0, '#date'))
    for x in extra:
        m = re.fullmatch(r'(\d{1,2}) (\w+)', x[4])
        tr[x[0]] = (m.group(1) + ' ' + MON[m.group(2)]) if m else {'ieri': 'yesterday', 'oggi': 'today', 'adesso': 'now', 'lun': 'Mon', 'mar': 'Tue', 'mer': 'Wed', 'gio': 'Thu', 'ven': 'Fri', 'sab': 'Sat', 'dom': 'Sun'}[x[4]]
    ents = sorted(ents + extra, key=lambda x: x[1])
    for (i, s, e, q, inner, k) in ents:
        if i not in tr: continue
        t = tr[i]
        if t.startswith('@@'):
            out_t = inner
            for pair in t[2:].split(';;'):
                if '=>' not in pair: continue
                a, b = pair.split('=>', 1); a = a.strip(); b = b.strip()
                assert ('>' + a + '<') in out_t or a in out_t, (fname, i, a)
                out_t = out_t.replace('>' + a + '<', '>' + b + '<') if ('>' + a + '<') in out_t else out_t.replace(a, b)
            t = out_t
            pieces.append(src[last:s]); pieces.append(t); last = e
            continue
        base = k.rstrip('[]')
        if (base in ANS or k == 'a[]') and t.strip() and t != inner:
            t = inner + '|' + t
        pieces.append(src[last:s]); pieces.append(esc(t, q)); last = e
    pieces.append(src[last:])
    out = ''.join(pieces)
    os.makedirs(R + 'en', exist_ok=True)
    open(R + 'en/' + fname, 'w', encoding='utf-8').write(out)
    return True

if __name__ == '__main__':
    cmd = sys.argv[1]
    if cmd == 'cat':
        for f in sys.argv[2:]: print(f, cat(f))
    elif cmd == 'apply':
        for f in sys.argv[2:]: print(f, apply(f))
    elif cmd == 'todo':
        for f in sorted(os.listdir(R)):
            if not f.endswith('.js') or f == 'sw.js': continue
            src, ents = entries(f); tr = load_tr(f)
            miss = sum(1 for e in ents if e[0] not in tr)
            if miss: print(f, miss, '/', len(ents))

"""Minimal JS tokenizer: finds string literals ("..", '..', `..` with ${} nesting), skipping comments and regex.
extract(src) -> list of (start, end, kind, raw_inner) for literals (template parts are split around ${...})."""
import re

REGEX_PREV = set('(,=:[!&|?{};+-*%<>~^') | {''}

def scan(src):
    """Yield (start, end, quote, inner) for every string literal / template chunk. Template chunks exclude ${...}."""
    out = []
    i, n = 0, len(src)
    last_sig = ''  # last significant non-space char/token kind
    last_word = ''
    def tmpl(i):
        # i at char after opening backtick; returns index after closing backtick
        start = i
        while i < n:
            c = src[i]
            if c == '\\': i += 2; continue
            if c == '`':
                out.append((start, i, '`', src[start:i])); return i + 1
            if c == '$' and i + 1 < n and src[i + 1] == '{':
                out.append((start, i, '`', src[start:i]))
                i = code(i + 2, '}')
                start = i
                continue
            i += 1
        raise ValueError('unterminated template')
    def code(i, until=None):
        nonlocal last_sig, last_word
        depth = 0
        while i < n:
            c = src[i]
            if until and c == '}' and depth == 0:
                return i + 1
            if c in ' \t\r\n': i += 1; continue
            if src.startswith('//', i):
                j = src.find('\n', i); i = n if j < 0 else j; continue
            if src.startswith('/*', i):
                j = src.find('*/', i + 2); i = j + 2; continue
            if c in '"\'':
                j = i + 1
                while src[j] != c:
                    j += 2 if src[j] == '\\' else 1
                out.append((i + 1, j, c, src[i + 1:j])); i = j + 1; last_sig = 'v'; continue
            if c == '`':
                i = tmpl(i + 1); last_sig = 'v'; continue
            if c == '/':
                regex_ok = (last_sig in REGEX_PREV) or last_word in ('return', 'typeof', 'case', 'in', 'of', 'do', 'else')
                if regex_ok:
                    j = i + 1; cls = False
                    while True:
                        ch = src[j]
                        if ch == '\\': j += 2; continue
                        if ch == '[': cls = True
                        elif ch == ']': cls = False
                        elif ch == '/' and not cls: break
                        j += 1
                    j += 1
                    while j < n and src[j].isalpha(): j += 1
                    i = j; last_sig = 'v'; continue
            if c == '{': depth += 1
            elif c == '}': depth -= 1
            m = re.match(r'[A-Za-z_$][\w$]*', src[i:i + 40])
            if m:
                last_word = m.group(0); last_sig = 'v'; i += len(last_word); continue
            if c.isdigit():
                m = re.match(r'[\d.xXa-fA-FeE_]+', src[i:]); i += len(m.group(0)); last_sig = 'v'; last_word = ''; continue
            last_sig = c if c not in ')]' else 'v'
            last_word = ''
            i += 1
        return i
    code(0)
    return out

IT_HINT = re.compile(r"[àèéìòùÀÈÉÌÒÙ]|\b(il|lo|la|le|gli|di|del|della|che|non|per|con|una|uno|sono|è|ho|hai|mi|ti|si|ma|ci|e|a|da|in|su|tra|fra|alle|al|nel|nella|come|cosa|dove|quando|anche|più|già|ora|poi|tu|io|lei|lui|noi|voi|loro|ieri|oggi|domani|stasera|ciao|grazie|sì|no)\b", re.I)

def wants(s):
    t = s.strip()
    if not t or not re.search(r'[A-Za-zÀ-ÿ]', t): return False
    if re.fullmatch(r'#[0-9a-fA-F]{3,8}', t): return False
    if re.fullmatch(r'[\w\-./:#%]+\.(js|png|jpg|jpeg|svg|webp|json|mp3|css|html)', t): return False
    if re.fullmatch(r'https?://\S+', t): return False
    if re.fullmatch(r'[a-z0-9_\-]+', t): return False          # ids / keys
    if t.startswith('<svg') or t.startswith('<path') or t.startswith('<rect') or t.startswith('<circle'):
        # svg markup: translate only if it contains readable text nodes
        return bool(re.search(r'>[^<>{}]*[A-Za-zÀ-ÿ]{3,}[^<>]*<', t))
    if re.fullmatch(r'[\d\s:.,%+\-/x×]+[a-zA-Z]{0,3}', t): return False
    css = re.fullmatch(r'[\w\-#%.,:;()\s"\'!/*]+', t) and ';' in t and ':' in t and not IT_HINT.search(t)
    if css: return False
    return True

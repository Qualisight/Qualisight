#!/usr/bin/env python3
"""Builds /landing.css, the small stylesheet the signed-out home page paints with, from /app.css.

Why: app.css is about 560 KB and almost all of it is for the signed-in app. Signed-out visitors
(the landing page) get landing.css render-blocking and app.css without blocking; js/core.js holds
the app back until app.css has loaded, so the app, the demo, sign-up and onboarding always have
every style. Signed-in and returning visitors (QS_EAGER in the index.html head) get app.css
render-blocking as before.

landing.css is a COPY of some app.css rules, never edited by hand: app.css stays the one place
to edit styles. Each rule is copied verbatim, in app.css order, inside its @media block. Because
app.css loads after it with every rule again, the page ends up exactly as with app.css alone.

How a rule is chosen (no guessing):
  1. Serve the repo, open / in Chrome (Playwright) at 390x844 and 1280x900, as a new signed-out
     visitor, for each first-screen variant (plain visit with the debt hook, debt / budget /
     TFSA / no-spend campaigns, ?hero=b, a friend's ?beat=, a calculator plan, an AI referral).
     js/app.js and Supabase are held back, which is the time landing.css must cover.
  2. Use the page: scroll to the bottom, the debt hook (date shown, Save my plan free), the
     payday box and its Change panel, the debt box, the open FAQ, the privacy notice.
  3. A rule is kept if Chrome's CSS coverage marked it used, or if any of its selectors (with
     states such as :hover, :focus and ::before taken off, so those states are covered too)
     matches an element in the landing page (shown or hidden) or any element that is on screen.
     Selectors are also tried with every html.qs-hv-* first-screen class on and off.
     Rules in @media blocks are kept whatever the screen width.
  3b. Markup the landing scripts write later in states not visited above (a warning line, a result):
     a rule is also kept if all its class and id names appear in the landing-side JS (landing, core, bridge,
     events, the inline scripts) and its context (all but the last part, e.g. '#lpt-out' in '#lpt-out small')
     matches a page element; a one-part rule counts only for landing names (lp*, hk-*).
  4. @keyframes are kept when a kept rule names them.

Run it after changing app.css, the landing markup in index.html, or landing / core / bridge JS:
    python3 scripts/build_landing_css.py           # rewrite landing.css (then bump its ?v= in index.html and service-worker.js)
    python3 scripts/build_landing_css.py --check   # exit 1 if a needed rule is missing or a copied one left app.css (changes nothing)
Needs Python Playwright (pip install playwright) and Chrome at /usr/bin/google-chrome (or set CHROME).
It is never needed at deploy time: GitHub Pages serves the committed landing.css as is.
If landing.css is stale the page still ends up right once app.css loads (a second or so later);
only the first paint can differ.
"""
import bisect, hashlib, http.server, json, os, re, socket, sys, threading
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
APP_CSS = ROOT / 'app.css'
OUT = ROOT / 'landing.css'
CHROME = os.environ.get('CHROME', '/usr/bin/google-chrome')
UA = ('Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) '
      'Chrome/131.0.0.0 Mobile Safari/537.36')   # not "HeadlessChrome", so the privacy notice shows
VIEWPORTS = [(390, 844), (1280, 900)]
# first-screen variants (see QS_HP in index.html); storage is set before the page loads
SCENARIOS = [
    ('plain', '/', {}),
    ('debt-campaign', '/?utm_campaign=debt_payoff', {}),
    ('budget-campaign', '/?utm_campaign=budget_jan', {}),
    ('tfsa-campaign', '/?utm_campaign=tfsa_calculator', {}),
    ('nospend', '/?utm_campaign=nospend', {}),
    ('hero-b', '/?hero=b', {}),
    ('beat', '/?beat=2029-05', {}),
    ('ai-referral', '/?utm_source=chatgpt.com', {}),
    ('calc-plan', '/', {'qs_calc_plan': '__CALC__'}),
]
HTML_VARIANTS = ['qs-hv-pay', 'qs-hv-debt', 'qs-hv-other', 'qs-hv-grove', 'qs-hv-hook', 'qs-hv-nocard',
                 'qs-hv-pre', 'qs-hv-done', 'qs-hv-acts', 'qs-debt-open']

# ---------------------------------------------------------------- CSS parsing (keeps source offsets)
def _skip(s, i):
    """index after a comment or string starting at i, else None"""
    if s.startswith('/*', i):
        j = s.find('*/', i + 2); return len(s) if j < 0 else j + 2
    if s[i] in '"\'':
        q = s[i]; j = i + 1
        while j < len(s) and s[j] != q:
            j += 2 if s[j] == '\\' else 1
        return j + 1
    return None

def _block_end(s, i):
    """s[i] == '{': index just after its matching '}'"""
    d = 0
    while i < len(s):
        k = _skip(s, i)
        if k is not None: i = k; continue
        c = s[i]
        if c == '{': d += 1
        elif c == '}':
            d -= 1
            if d == 0: return i + 1
        i += 1
    raise ValueError('unbalanced braces')

GROUP_AT = ('@media', '@supports', '@layer', '@container', '@document')

def parse(s, i=0, end=None):
    end = len(s) if end is None else end
    nodes = []
    while i < end:
        if s[i].isspace(): i += 1; continue
        k = _skip(s, i)
        if k is not None and s.startswith('/*', i): i = k; continue
        if s[i] == '}': i += 1; continue
        start = i; j = i
        while j < end:   # prelude up to { or ;
            k = _skip(s, j)
            if k is not None: j = k; continue
            if s[j] in '{;': break
            j += 1
        if j >= end: break
        prelude = re.sub(r'/\*.*?\*/', '', s[start:j], flags=re.S).strip()
        if s[j] == ';':
            nodes.append({'t': 'stmt', 'a': start, 'b': j + 1}); i = j + 1; continue
        b = _block_end(s, j)
        if prelude.startswith('@'):
            name = re.match(r'@[\w-]+', prelude).group(0).lower()
            if name in GROUP_AT:
                nodes.append({'t': 'group', 'a': start, 'b': b, 'head': s[start:j + 1], 'kids': parse(s, j + 1, b - 1)})
            else:
                nodes.append({'t': 'at', 'name': name, 'prelude': prelude, 'a': start, 'b': b})
        else:
            nodes.append({'t': 'rule', 'sel': prelude, 'a': start, 'b': b})
        i = b
    return nodes

def walk(nodes):
    for n in nodes:
        yield n
        if n['t'] == 'group': yield from walk(n['kids'])

def split_list(sel):
    out, d, cur, i = [], 0, '', 0
    while i < len(sel):
        c = sel[i]
        if c in '"\'':
            k = _skip(sel, i); cur += sel[i:k]; i = k; continue
        if c in '([': d += 1
        elif c in ')]': d -= 1
        if c == ',' and d == 0: out.append(cur.strip()); cur = ''
        else: cur += c
        i += 1
    if cur.strip(): out.append(cur.strip())
    return out

STATES = (r'hover|focus-visible|focus-within|focus|active|visited|link|any-link|checked|disabled|enabled|indeterminate|'
          r'placeholder-shown|invalid|valid|required|optional|read-only|read-write|target|default|autofill|user-invalid|'
          r'user-valid|in-range|out-of-range|popover-open|modal|fullscreen|open|closed|playing|paused|before|after|'
          r'placeholder|selection|marker|backdrop|first-line|first-letter|file-selector-button|cue')
RE_STATE = re.compile(r'::?(?:-(?:webkit|moz|ms)-[\w-]+(?:\([^()]*\))?|(?:' + STATES + r')(?![\w-]))')

def loosen(part):
    """the selector with states and pseudo-elements taken off (matches a superset of elements)"""
    p = RE_STATE.sub('', part).strip()
    # a compound left empty ('.a > ::before' -> '.a >') becomes '*'; only top-level combinators count
    toks, cur, d = [], '', 0
    for c in p:
        if c in '([': d += 1
        elif c in ')]': d -= 1
        if d == 0 and (c.isspace() or c in '>+~'):
            if cur: toks.append(cur); cur = ''
            if c in '>+~': toks.append(c)
            continue
        cur += c
    if cur: toks.append(cur)
    out, want = [], True   # want: a compound is expected next
    for t in toks:
        if t in '>+~':
            if want: out.append('*')
            out.append(t); want = True
        else:
            if not want: out.append(' ')
            out.append(t); want = False
    if want: out.append('*')
    return ''.join(x if x in (' ',) or x not in '>+~' else ' ' + x + ' ' for x in out).replace('  ', ' ').strip()

def context_of(part):
    """the selector without its last compound ('#lpt-out small' -> '#lpt-out'), or None for one compound"""
    d, i = 0, len(part) - 1
    while i >= 0:
        c = part[i]
        if c in ')]': d += 1
        elif c in '([': d -= 1
        elif d == 0 and (c.isspace() or c in '>+~'):
            ctx = part[:i].rstrip().rstrip('>+~').strip()
            return ctx or None
        i -= 1
    return None

SOURCES = ['js/landing.js', 'js/core.js', 'js/bridge.js', 'js/events.js']   # plus the inline scripts in index.html

def source_words():
    texts = [(ROOT / f).read_text(encoding='utf-8') for f in SOURCES]
    html = (ROOT / 'index.html').read_text(encoding='utf-8')
    texts += re.findall(r'<script>(.*?)</script>', html, flags=re.S)   # not the page markup: it holds the whole app
    w = set()
    for t in texts: w.update(re.findall(r'[A-Za-z_][\w-]*', t))
    return w

# ---------------------------------------------------------------- browser
MATCH_JS = r"""
([items, variants, loose]) => {
  const rel = new Set(), de = document.documentElement;
  const visit = (el, shown, inLp) => {
    inLp = inLp || el.id === 'landing-page';
    if (shown || inLp) rel.add(el);
    let kidsShown = shown;
    if (shown) { try { kidsShown = getComputedStyle(el).display !== 'none'; } catch (e) {} }
    for (const k of el.children) visit(k, kidsShown, inLp);
  };
  rel.add(de); if (document.body) visit(document.body, true, false);
  const hitCtx = (c) => { if (!c) return 1; return hit(c); };
  const hit = (p) => { try { for (const e of document.querySelectorAll(p)) if (rel.has(e)) return 1; return 0; } catch (e) { return 2; } };
  const keep = new Set();
  const test = () => { for (const [i, parts] of items) { if (keep.has(i)) continue; for (const p of parts) { const r = hit(p); if (r) { keep.add(i); break; } } } };
  const orig = de.className;
  test();
  de.classList.add(...variants); test();
  de.classList.remove(...variants); test();
  de.className = orig;
  // markup the landing scripts write later (a warning, a result line): a rule whose names all appear in the landing
  // sources and whose context (all but its last part) is on the page, e.g. '#lpt-out small'
  for (const [i, ctxs] of loose) { if (keep.has(i)) continue; for (const c of ctxs) { if (hitCtx(c)) { keep.add(i); break; } } }
  return [...keep];
}
"""

def free_port():
    for p in range(9300, 9400):
        with socket.socket() as s:
            try: s.bind(('127.0.0.1', p)); return p
            except OSError: pass
    raise SystemExit('no free port in 9300-9399')

def serve():
    class H(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
        def log_message(self, *a): pass
    port = free_port()
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', port), H)
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    return srv, port

def collect(css, nodes):
    from playwright.sync_api import sync_playwright
    rules = [n for n in walk(nodes) if n['t'] == 'rule']
    items = [[k, [loosen(p) for p in split_list(n['sel'])]] for k, n in enumerate(rules)]
    words = source_words()
    loose = []   # per rule: contexts of the parts whose class and id names all appear in the landing sources
    for k, parts in items:
        cs = []
        for p in parts:
            toks = re.findall(r'[.#](-?[_a-zA-Z][\w-]*)', p)
            if not toks or not all(t in words for t in toks): continue
            c = context_of(p)
            # one compound has no context to anchor it: only landing names (lp*, hk-*) count, as core.js and landing.js hold app code too
            if c is None and not all(re.match(r'(lp|hk-)', t) for t in toks): continue
            cs.append(c)
        if cs: loose.append([k, cs])
    keep = set()
    srv, port = serve()
    base = f'http://127.0.0.1:{port}'
    calc = json.dumps({'debts': [{'n': 'Visa', 'b': 4200, 'r': 20.99, 'm': 130}, {'n': 'Car loan', 'b': 9800, 'r': 7.5, 'm': 280}],
                       'at': 0, 'src': 'calc'})
    # rule start offsets in Chrome's coverage are UTF-16 offsets into the stylesheet text
    u16 = None
    if any(ord(c) > 0xFFFF for c in css):
        u16 = []; n = 0
        for c in css: u16.append(n); n += 2 if ord(c) > 0xFFFF else 1
    starts = sorted(((u16[r['a']] if u16 else r['a']), (u16[r['b'] - 1] if u16 else r['b'] - 1), k) for k, r in enumerate(rules))
    try:
        with sync_playwright() as pw:
            br = pw.chromium.launch(executable_path=CHROME, args=['--no-sandbox', '--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1'])
            for name, path, store in SCENARIOS:
                for w, h in VIEWPORTS:
                    ctx = br.new_context(viewport={'width': w, 'height': h}, user_agent=UA, device_scale_factor=1,
                                         is_mobile=w < 700, has_touch=w < 700, service_workers='block')
                    st = {k: (calc if v == '__CALC__' else v) for k, v in store.items()}
                    ctx.add_init_script('(() => { try { const s = %s; for (const k in s) { let v = s[k]; if (k === "qs_calc_plan") { const o = JSON.parse(v); o.at = Date.now(); v = JSON.stringify(o); } localStorage.setItem(k, v); } } catch (e) {} })()' % json.dumps(st))
                    hold = []
                    ctx.route(re.compile(r'.*(supabase\.co|google|gstatic|jsdelivr|youtube|ytimg|producthunt|stripe).*'), lambda r: r.abort())
                    ctx.route(re.compile(r'.*/(js/app\.js|js/hunt\.js|vendor/supabase[^/]*\.js)(\?.*)?$'), lambda r: hold.append(r))   # held: the app never starts
                    pg = ctx.new_page()
                    cdp = ctx.new_cdp_session(pg)
                    sheets = {}
                    cdp.on('CSS.styleSheetAdded', lambda e: sheets.__setitem__(e['header']['styleSheetId'], e['header'].get('sourceURL', '')))
                    cdp.send('DOM.enable'); cdp.send('CSS.enable'); cdp.send('CSS.startRuleUsageTracking')
                    pg.goto(base + path, wait_until='load')
                    pg.wait_for_function('() => [...document.styleSheets].some(s => (s.href||"").includes("/app.css") && s.media.mediaText !== "print")', timeout=15000)
                    pg.wait_for_timeout(900)
                    snap = lambda: keep.update(pg.evaluate(MATCH_JS, [[it for it in items if it[0] not in keep], HTML_VARIANTS, [it for it in loose if it[0] not in keep]]))
                    snap()
                    # scroll the whole page so anything that appears on scroll does
                    tall = pg.evaluate('() => Math.max(document.documentElement.scrollHeight, document.getElementById("landing-page").scrollHeight)')
                    y = 0
                    while y < tall:
                        y += h * 0.8
                        pg.evaluate('(y) => { window.scrollTo(0, y); const l = document.getElementById("landing-page"); if (l) l.scrollTop = y; }', y)
                        pg.wait_for_timeout(120)
                    pg.wait_for_timeout(500); snap()
                    pg.evaluate('() => { window.scrollTo(0, 0); const l = document.getElementById("landing-page"); if (l) l.scrollTop = 0; }')
                    pg.wait_for_timeout(300); snap()
                    # open every FAQ and details
                    pg.evaluate('() => document.querySelectorAll("#landing-page details").forEach(d => d.open = true)'); snap()
                    # the debt hook: date, then the save button
                    if pg.evaluate('() => typeof hkOn === "function" && hkOn()'):
                        pg.click('#hk-go'); pg.wait_for_timeout(400); snap()
                        pg.fill('#hk-pay', '-5'); pg.dispatch_event('#hk-pay', 'input'); pg.wait_for_timeout(250); snap()
                        pg.fill('#hk-pay', '40'); pg.dispatch_event('#hk-pay', 'input'); pg.wait_for_timeout(250); snap()
                        pg.fill('#hk-owe', 'abc'); pg.dispatch_event('#hk-owe', 'input'); pg.wait_for_timeout(250); snap()
                    # the payday box: Change, chips, typing
                    if pg.is_visible('#lpt-chg'):
                        pg.click('#lpt-chg'); pg.wait_for_timeout(250)
                        for sel in ['#lpt-freq [data-f="m"]', '#lpt-bp [data-b="month"]', '#lpt-rent']:
                            if pg.is_visible(sel): pg.click(sel); pg.wait_for_timeout(120)
                        pg.fill('#lpt-pay', '1600'); pg.dispatch_event('#lpt-pay', 'input')
                        pg.fill('#lpt-bills', '2500'); pg.dispatch_event('#lpt-bills', 'input'); pg.wait_for_timeout(300); snap()
                        pg.fill('#lpt-bills', '400'); pg.dispatch_event('#lpt-bills', 'input'); pg.wait_for_timeout(300); snap()
                    # the debt box (storm)
                    if pg.is_visible('#lp-hero-debt'):
                        pg.click('#lp-hero-debt'); pg.wait_for_timeout(500); snap()
                    if pg.is_visible('#lpm-owe'):
                        pg.fill('#lpm-owe', '8000'); pg.dispatch_event('#lpm-owe', 'input')
                        pg.fill('#lpm-pay', '250'); pg.dispatch_event('#lpm-pay', 'input'); pg.wait_for_timeout(400); snap()
                        b = pg.query_selector('#lpm-types button')
                        if b and b.is_visible(): b.click(); pg.wait_for_timeout(200); snap()
                    # a tap that needs the app: its waiting state (the app is held back)
                    if pg.is_visible('#lp-hero-secondary'):
                        pg.click('#lp-hero-secondary', no_wait_after=True); pg.wait_for_timeout(300); snap()
                    use = cdp.send('CSS.stopRuleUsageTracking')['ruleUsage']
                    app_ids = {k for k, u in sheets.items() if '/app.css' in u}
                    for r in use:
                        if not r.get('used') or r['styleSheetId'] not in app_ids: continue
                        s0 = r['startOffset']
                        j = bisect.bisect_right(starts, (s0, float('inf'), 0)) - 1   # the style rule holding this offset
                        if j >= 0 and starts[j][0] <= s0 <= starts[j][1]: keep.add(starts[j][2])
                    print(f'  {name} {w}px: {len(keep)} rules so far', file=sys.stderr)
                    for r in hold:
                        try: r.abort()
                        except Exception: pass
                    ctx.close()
            br.close()
    finally:
        srv.shutdown()
    return {id(rules[k]) for k in keep}

def emit(css, nodes, kept_ids):
    names_used = None
    def render(ns, keep_text):
        out = []
        for n in ns:
            if n['t'] == 'rule' and id(n) in kept_ids: out.append(css[n['a']:n['b']].strip())
            elif n['t'] == 'group':
                inner = render(n['kids'], keep_text)
                if inner: out.append(n['head'].strip() + '\n' + '\n'.join(inner) + '\n}')
            elif n['t'] == 'at' and keep_text is not None and n['name'].endswith('keyframes'):
                nm = n['prelude'][len(n['name']):].strip().strip('"\'')
                if nm and re.search(r'(?<![\w-])' + re.escape(nm) + r'(?![\w-])', keep_text): out.append(css[n['a']:n['b']].strip())
            elif n['t'] in ('at', 'stmt') and not n.get('name', '').endswith('keyframes'):
                out.append(css[n['a']:n['b']].strip())
        return out
    body = '\n'.join(render(nodes, None))
    body = '\n'.join(render(nodes, body))
    sha = hashlib.sha256(css.encode('utf-8')).hexdigest()[:16]
    head = ('/* landing.css: GENERATED from app.css by scripts/build_landing_css.py. Do not edit; edit app.css and run that script.\n'
            '   The signed-out home page paints with this; app.css loads right after without blocking and has every rule again.\n'
            f'   app.css sha256 {sha} */\n')
    return head + body + '\n'

def rule_keys(text):
    """(enclosing @media head, rule text) for every style rule in a stylesheet"""
    keys = set()
    def go(ns, head):
        for n in ns:
            if n['t'] == 'rule': keys.add((head, text[n['a']:n['b']].strip()))
            elif n['t'] == 'group': go(n['kids'], re.sub(r'\s+', ' ', n['head'].strip()))
    go(parse(text), '')
    return keys

def main():
    check = '--check' in sys.argv
    css = APP_CSS.read_text(encoding='utf-8')
    nodes = parse(css)
    kept = collect(css, nodes)
    out = emit(css, nodes, kept)
    nrules = sum(1 for n in walk(nodes) if n['t'] == 'rule')
    print(f'landing.css: {len(kept)} of {nrules} rules, {len(out.encode())} bytes (app.css {len(css.encode())} bytes)', file=sys.stderr)
    if check:
        # Fails only on what can show: a rule the landing page needs that landing.css lacks, or a copied rule that is no longer in app.css
        # (it would paint first, then vanish when app.css loads). Extra rules are harmless, so a slower machine missing a state never fails it.
        cur = OUT.read_text(encoding='utf-8') if OUT.exists() else ''
        have, want, app = rule_keys(cur), rule_keys(out), rule_keys(css)
        missing, gone = sorted(want - have), sorted(have - app)
        for h, t in missing[:20]: print('  missing:', (h + ' ' if h else '') + t[:140], file=sys.stderr)
        for h, t in gone[:20]: print('  not in app.css any more:', (h + ' ' if h else '') + t[:140], file=sys.stderr)
        if missing or gone:
            print(f'landing.css is out of date ({len(missing)} missing, {len(gone)} gone): run python3 scripts/build_landing_css.py, '
                  'then bump the landing.css ?v= in index.html and service-worker.js', file=sys.stderr)
            sys.exit(1)
        print('landing.css is up to date', file=sys.stderr); return
    OUT.write_text(out, encoding='utf-8')

if __name__ == '__main__':
    main()

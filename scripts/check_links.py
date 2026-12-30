#!/usr/bin/env python3
"""Weekly check of the outside source links on Qualisight's pages.

Money pages cite canada.ca, the Bank of Canada, CMHC and others. Government pages move often,
and a page full of dead sources looks less trustworthy to people and to search engines.
This lists every outside link on the public pages, checks each one, and reports the ones
that are really gone (404, 410, or the site cannot be reached twice in a row). Sites that
refuse robots (401, 403, 429) or time out are listed as "could not check", not as broken.
It changes nothing. Exit code 1 means at least one link is broken, so GitHub emails the owner.

Usage: python3 scripts/check_links.py [--report report.md]
"""
import glob, re, sys, time, urllib.request, urllib.error, ssl, collections
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
UA = 'Mozilla/5.0 (compatible; QualisightLinkCheck/1.0; +https://qualisight.ca/how-we-check/)'

def links():
    out = collections.defaultdict(set)
    for p in sorted(glob.glob(str(ROOT / '*' / 'index.html'))) + [str(ROOT / 'index.html')]:
        s = Path(p).read_text(encoding='utf-8', errors='ignore')
        if 'noindex' in s[:6000]: continue
        page = '/' + str(Path(p).parent.relative_to(ROOT)).strip('.') + '/'
        page = page.replace('//', '/')
        for u in re.findall(r'<a\s[^>]*?href="(https?://[^"#\s]+)"', s):
            u = u.replace('&amp;', '&')
            if 'qualisight.ca' in u: continue
            out[u].add(page)
    return out

def check(u):
    ctx = ssl.create_default_context()
    last = None
    for attempt in range(2):
        for method in ('HEAD', 'GET'):
            try:
                req = urllib.request.Request(u, method=method, headers={'User-Agent': UA, 'Accept': 'text/html,*/*'})
                with urllib.request.urlopen(req, timeout=20, context=ctx) as r:
                    return r.status, r.geturl()
            except urllib.error.HTTPError as e:
                last = (e.code, None)
                if e.code in (404, 410):
                    if method == 'HEAD': continue   # some sites (toronto.ca) answer 404 to HEAD for a page that exists; ask with GET first
                    return e.code, None
                if method == 'HEAD' and e.code in (400, 403, 405, 501): continue   # some sites only answer GET
                if e.code in (401, 403, 429): return e.code, None
            except Exception as e:
                last = (0, str(e)[:80])
        time.sleep(3)
    return last

def main():
    report = sys.argv[sys.argv.index('--report') + 1] if '--report' in sys.argv else None
    L = links()
    broken, blocked, moved = [], [], []
    for u, pages in sorted(L.items()):
        code, info = check(u)
        dead_domain = code == 0 and info and re.search(r'Name or service not known|nodename nor servname|No address associated|getaddrinfo failed', info)
        if code in (404, 410) or dead_domain: broken.append((u, code, info, pages))
        elif code in (0, 401, 403, 429): blocked.append((u, code or 'no answer', pages))
        elif info and info.rstrip('/') != u.rstrip('/') and re.sub(r'^https?://(www\.)?', '', info).split('/')[0] != re.sub(r'^https?://(www\.)?', '', u).split('/')[0]:
            moved.append((u, info, pages))
    lines = [f'# Source link check', '', f'{len(L)} outside links checked. {len(broken)} broken, {len(blocked)} could not be checked, {len(moved)} now redirect to another site.', '']
    if broken:
        lines += ['## Broken (fix these)', ''] + [f'- {u} ({"no answer" if c == 0 else c}) on {", ".join(sorted(p))}' for u, c, i, p in broken] + ['']
    if moved:
        lines += ['## Redirects to another site (worth a look)', ''] + [f'- {u} now goes to {i} on {", ".join(sorted(p))}' for u, i, p in moved] + ['']
    if blocked:
        lines += ['## Could not check (the site refuses automated checks)', ''] + [f'- {u} ({c})' for u, c, p in blocked] + ['']
    text = '\n'.join(lines)
    print(text)
    if report: Path(report).write_text(text, encoding='utf-8')
    sys.exit(1 if broken else 0)

if __name__ == '__main__':
    main()

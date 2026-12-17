#!/usr/bin/env python3
"""Writes a plain-text market snapshot into the TSX 60 and S&P 500 heatmap pages.

The heatmaps draw with JavaScript, so search and AI crawlers that do not run scripts
used to see only "Loading the latest prices". This script reads the same public
heatmap data the pages use and writes a short dated summary between
<!--SNAP--> and <!--/SNAP--> markers, plus dateModified.

Appends changed page URLs to changed_urls.txt. Changes nothing if the data looks wrong.
"""
import json, re, sys, urllib.request, datetime, pathlib, html

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE = 'https://qualisight.ca/'
PAGES = {'tsx60': ('tsx-heatmap', 'S&amp;P/TSX 60', 55), 'sp500': ('sp500-heatmap', 'S&amp;P 500', 450)}
MONTHS = 'January February March April May June July August September October November December'.split()


def key_from(page):
    m = re.search(r"KEY\s*=\s*'([A-Za-z0-9._-]{100,})'", page)
    return m.group(1) if m else None


def fetch(key, hid):
    url = f'https://bsjyqecneeptlfrsyesf.supabase.co/rest/v1/heatmaps?id=eq.{hid}&select=data,updated_at'
    req = urllib.request.Request(url, headers={'apikey': key, 'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(req, timeout=30) as r:
        rows = json.load(r)
    return rows[0] if rows else None


def pct(x):
    return ('+' if x > 0 else '') + f'{x:.1f}%'


def snapshot(row, label, min_count):
    d = row['data']
    stocks = [s for sec in d.get('sectors', []) for s in sec.get('stocks', [])
              if isinstance(s.get('d1'), (int, float)) and isinstance(s.get('w'), (int, float))]
    if len(stocks) < min_count:
        raise ValueError(f'only {len(stocks)} priced stocks')
    tw = sum(s['w'] for s in stocks)
    avg = sum(s['w'] * s['d1'] for s in stocks) / tw
    up = sum(1 for s in stocks if s['d1'] > 0)
    down = sum(1 for s in stocks if s['d1'] < 0)
    srt = sorted(stocks, key=lambda s: s['d1'])
    gain = [s for s in srt[::-1][:3] if s['d1'] > 0]
    lose = [s for s in srt[:3] if s['d1'] < 0]
    secs = []
    for sec in d['sectors']:
        st = [s for s in sec.get('stocks', []) if isinstance(s.get('d1'), (int, float)) and isinstance(s.get('w'), (int, float))]
        w = sum(s['w'] for s in st)
        if w > 0:
            secs.append((sec['name'], sum(s['w'] * s['d1'] for s in st) / w))
    secs.sort(key=lambda x: x[1])
    upd = datetime.datetime.fromisoformat(row['updated_at'].replace('Z', '+00:00'))
    day = f'{MONTHS[upd.month - 1]} {upd.day}, {upd.year}'
    e = lambda s: html.escape(s['n'])
    parts = [f'<b>Snapshot updated {day}.</b> On the last trading day, the {label} stocks moved {pct(avg)} on average, weighted by size in the index: {up} rose and {down} fell.']
    if gain:
        parts.append('Up the most: ' + ', '.join(f'{e(s)} ({s["t"]}) {pct(s["d1"])}' for s in gain) + '.')
    if lose:
        parts.append('Down the most: ' + ', '.join(f'{e(s)} ({s["t"]}) {pct(s["d1"])}' for s in lose) + '.')
    if len(secs) >= 2:
        parts.append(f'Best sector: {html.escape(secs[-1][0])} {pct(secs[-1][1])}. Weakest: {html.escape(secs[0][0])} {pct(secs[0][1])}.')
    parts.append('Prices may be delayed. Not investment advice.')
    return '<p class="snap" id="snap">' + ' '.join(parts) + '</p>', upd.date().isoformat()


def main():
    changed, bad = [], 0
    for hid, (folder, label, min_count) in PAGES.items():
        p = ROOT / folder / 'index.html'
        s = p.read_text(encoding='utf-8')
        try:
            key = key_from(s)
            if not key:
                raise ValueError('no public key found in page')
            row = fetch(key, hid)
            if not row:
                raise ValueError('no data row')
            block, iso = snapshot(row, label, min_count)
        except Exception as ex:  # leave the page alone
            print(f'{folder}: skipped ({ex})'); bad = 1; continue
        new = s
        if '<!--SNAP-->' in new:
            new = re.sub(r'<!--SNAP-->.*?<!--/SNAP-->', '<!--SNAP-->' + block + '<!--/SNAP-->', new, count=1, flags=re.S)
        else:
            i = new.find('<p class="lead">')
            j = new.find('</p>', i)
            if i < 0 or j < 0:
                print(f'{folder}: no lead paragraph'); bad = 1; continue
            new = new[:j + 4] + '\n<!--SNAP-->' + block + '<!--/SNAP-->' + new[j + 4:]
        new = re.sub(r'"dateModified": "\d{4}-\d{2}-\d{2}"', f'"dateModified": "{iso}"', new)
        if new != s:
            p.write_text(new, encoding='utf-8'); changed.append(SITE + folder + '/')
            print(f'{folder}: updated')
        else:
            print(f'{folder}: no change')
    with open(ROOT / 'changed_urls.txt', 'a') as f:
        f.write(''.join(u + '\n' for u in changed))
    return bad


if __name__ == '__main__':
    sys.exit(main())

#!/usr/bin/env python3
"""Keep the "next payment" dates on the benefit date pages correct.

Each page already holds every payment date in its own `var D={...}` list, taken
from canada.ca. Once the date a page calls "next" has passed, this script swaps
it for the following date in the fixed spots below (title, description, social
title, H1, intro, first status box, FAQ answers). It only replaces text that
matches a template exactly, so tables and other dates are never touched. If a
template is missing from a page, nothing is written and the run fails, so a
person can look.

Usage: python3 scripts/roll_next_dates.py [--today YYYY-MM-DD] [--dry]
Writes the list of changed page URLs to changed_urls.txt (empty if none).
"""
import datetime as dt, json, re, sys
from pathlib import Path
try:
    from zoneinfo import ZoneInfo
    TODAY = dt.datetime.now(ZoneInfo('America/Toronto')).date()
except Exception:
    TODAY = dt.date.today()

ROOT = Path(__file__).resolve().parent.parent
SITE = 'https://qualisight.ca/'

# Placeholders: {MD} December 11, {MDs} Dec 11, {W} Friday, {MDY} January 5, 2027,
# {sMDY} Dec 10, 2026, {WMDY} Friday, December 11, 2026, {ISO} 2026-12-11
PAGES = {
  'ccb-payment-dates-2027': [
    ('ccb', '<title>CCB Payment Dates 2027: Next One Is {MD} | Qualisight</title>'),
    ('ccb', 'The next Canada child benefit payment is {WMDY}.'),          # description and intro
    ('ccb', '<meta property="og:title" content="CCB payment dates 2027: next one {MD}">'),
    ('ccb', '<h1>CCB payment dates 2027: next one is {MD}</h1>'),
    ('ccb', 'When is the next CCB payment?", "acceptedAnswer": {{"@type": "Answer", "text": "{WMDY}.'),
    ('ccb', 'When is the next CCB payment?</summary><p>{WMDY}.'),
    ('ccb', '<meta name="twitter:title" content="CCB payment dates 2027: next one {MD}">'),
    ('ccb', '<span>Next CCB payment</span><b>{sMDY}</b><em id="g1">{W}</em>'),
    ('ccb', "el.textContent='{W}, '+left(daysTo('{ISO}'))"),           # the countdown under the first status box
    ('gst', '<span>Next GST payment</span><b>{sMDY}</b>'),
  ],
  'ontario-trillium-benefit-payment-dates-2027': [
    ('otb', '<title>Ontario Trillium Benefit Payment Dates 2027: Next Is {MDs}</title>'),
    ('otb', 'The next payment is {WMDY},'),                             # intro, after the list of all 12 dates
    ('otb', '<meta name="description" content="Next Ontario Trillium Benefit payment: {WMDY}.'),
    ('otb', '<meta property="og:title" content="Ontario Trillium Benefit dates 2027: next one {MD}">'),
    ('otb', '<h1>Ontario Trillium Benefit payment dates 2027: next one is {MD}</h1>'),
    ('otb', '<span>Next OTB payment</span><b>{sMDY}</b><em id="g1">{W}</em>'),
    ('otb', 'When is the next Ontario Trillium Benefit payment?", "acceptedAnswer": {{"@type": "Answer", "text": "{WMDY}.'),
    ('otb', 'When is the next Ontario Trillium Benefit payment?</summary><p>{WMDY}.'),
    ('otb', '<meta name="twitter:title" content="Ontario Trillium Benefit dates 2027: next one {MD}">'),
    ('otb', "el.textContent='{W}, '+left(daysTo('{ISO}'))"),           # the countdown under the first status box
    ('gst', '<span>Next GST payment</span><b>{sMDY}</b>'),
  ],
  'cpp-oas-payment-dates-2027': [
    ('cpp', '<title>CPP and OAS Payment Dates 2027: Next Is {MDs}, All 12 Dates</title>'),
    ('cpp', 'The next CPP and OAS payment is {WMDY}.'),
    ('cpp', '<meta property="og:title" content="CPP and OAS payment dates 2027: next one {MD}">'),
    ('cpp', '<h1>CPP and OAS payment dates 2027: next one is {MD}</h1>'),
    ('cpp', 'The next Canada Pension Plan (CPP) and Old Age Security (OAS) payment is {WMDY}.'),
    ('cpp', '<span>Next CPP and OAS</span><b>{sMDY}</b><em id="g1">{W}</em>'),
    ('cpp', 'When is the next CPP payment?", "acceptedAnswer": {{"@type": "Answer", "text": "{WMDY}.'),
    ('cpp', 'When is the next CPP payment?</summary><p>{WMDY}.'),
    ('cpp', 'When is the next OAS payment?", "acceptedAnswer": {{"@type": "Answer", "text": "{WMDY}, the same day as CPP.'),
    ('cpp', 'When is the next OAS payment?</summary><p>{WMDY}, the same day as CPP.'),
    ('cpp', '<meta name="twitter:title" content="CPP and OAS payment dates 2027: next one {MD}">'),
    ('cpp', "el.textContent='{W}, '+left(daysTo('{ISO}'))"),           # the countdown under the first status box
    ('gst', '<span>Next GST payment</span><b>{sMDY}</b>'),
  ],
  'gst-payment-dates-2027': [
    # The social titles and intro list all four 2027 dates, so they do not roll. Since Dec 26, 2026 the title and the status box name the next date again.
    ('gst', '<title>GST Payment Dates 2027: Next Payment {MDs}, Up to $169.75</title>'),
    ('gst', 'Next GST payment: {WMDY}, up to'),                        # the description and the JSON-LD description
    ('gst', '<h1>GST payment dates 2027: next payment is {MD}</h1>'),
    ('gst', '<span>Next GST payment</span><b>{sMDY}</b><em id="g1">{W}</em>'),
    ('gst', "el.textContent='{W}, '+left(daysTo('{ISO}'))"),           # the countdown under the first status box
  ],
}
# Text that names amounts only valid up to a date. Past it, a person must update the page.
VALID_UNTIL = {('gst-payment-dates-2027', 'gst'): dt.date(2027, 4, 5)}   # $169.75 / $222.50 (title, description, status box) apply to the Jan and Apr 2027 payments
# Once the next payment is in 2027, these follow-on sentences repeat it; drop them right after a rolled answer.
FIRST_OF_2027 = re.compile(r' (?:The first payment of 2027 is|In 2027 the first payment is) \w+, \w+ \d+\.')

def fmt(t, d):
    return t.format(MD=f'{d:%B} {d.day}', MDs=f'{d:%b} {d.day}', W=f'{d:%A}',
                    MDY=f'{d:%B} {d.day}, {d.year}', sMDY=f'{d:%b} {d.day}, {d.year}',
                    WMDY=f'{d:%A}, {d:%B} {d.day}, {d.year}', ISO=d.isoformat())

def main():
    args = sys.argv[1:]
    today = TODAY
    if '--today' in args: today = dt.date.fromisoformat(args[args.index('--today') + 1])
    dry = '--dry' in args
    problems, changed, report = [], [], []
    for page, slots in PAGES.items():
        path = ROOT / page / 'index.html'
        s = path.read_text(encoding='utf-8')
        m = re.search(r'var D=(\{.*?\});', s)
        if not m: problems.append(f'{page}: no date list found'); continue
        D = {k: [dt.date.fromisoformat(x) for x in v] for k, v in json.loads(m.group(1)).items()}
        new_s, page_ok = s, True
        for key in sorted({k for k, _ in slots}):
            dates = D.get(key) or []
            nxt = next((d for d in dates if d >= today), None)
            if nxt is None:
                problems.append(f'{page}: no {key} date on or after {today}; add next year\'s dates'); page_ok = False; break
            lim = VALID_UNTIL.get((page, key))
            if lim and nxt > lim:
                problems.append(f'{page}: next {key} date {nxt} is past {lim}; the amounts on the page need a manual update first'); page_ok = False; break
            for _, tmpl in [x for x in slots if x[0] == key]:
                cur = [d for d in dates if fmt(tmpl, d) in new_s]
                if not cur:
                    problems.append(f'{page}: template not found: {tmpl[:70]}'); page_ok = False; break
                if nxt in cur: continue                      # already right (a yearless date can match two years)
                before = [d for d in cur if d < nxt]
                if not before:
                    problems.append(f'{page}: page shows {min(cur)}, later than the computed next date {nxt}; check the list'); page_ok = False; break
                cur_d = max(before)
                old, new = fmt(tmpl, cur_d), fmt(tmpl, nxt)
                new_s = new_s.replace(old, new)
                if nxt.year >= 2027:
                    new_s = re.sub(re.escape(new) + FIRST_OF_2027.pattern, lambda mm: new, new_s)
                report.append(f'{page} [{key}]: {cur_d} -> {nxt}')
            if not page_ok: break
        if not page_ok or new_s == s: continue
        if '\u2014' in new_s and '\u2014' not in s: problems.append(f'{page}: long dash appeared'); continue
        for blk in re.findall(r'<script type="application/ld\+json">(.*?)</script>', new_s, re.S):
            json.loads(blk)   # fails the run if a JSON-LD block broke
        changed.append(page)
        if not dry: path.write_text(new_s, encoding='utf-8')
    if changed and not dry:
        sm = ROOT / 'sitemap.xml'; x = sm.read_text()
        for page in changed:
            x = re.sub(r'(<loc>' + re.escape(SITE + page + '/') + r'</loc>\s*<lastmod>)[^<]+', r'\g<1>' + today.isoformat(), x)
        sm.write_text(x)
    (ROOT / 'changed_urls.txt').write_text(''.join(SITE + p + '/\n' for p in changed))
    print(f'today {today}:', '; '.join(dict.fromkeys(report)) if report else 'nothing to roll')
    for p in problems: print('PROBLEM:', p)
    sys.exit(1 if problems else 0)

if __name__ == '__main__':
    main()

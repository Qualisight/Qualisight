#!/usr/bin/env python3
"""Builds coach-kb.json: every question and answer on Qualisight's guide and calculator pages,
so the AI coach answers with the same checked figures the site shows, and links to the page.

Reads each */index.html, takes its title, description, last-modified date and the FAQ in its
FAQPage structured data. Pages without an FAQ are skipped. Run from the repo root.
The coach (Supabase function ai-advisor) fetches https://qualisight.ca/coach-kb.json.
"""
import glob, html, json, re, sys

SKIP = {"agent", "broker", "card", "flyer", "library", "limits", "live", "mo", "mortgage", "tools",
        "trent", "wrapped", "privacy", "terms", "scripts", "js", "outreach"}

def text(s):
    s = html.unescape(re.sub(r"<[^>]+>", " ", s or ""))
    return re.sub(r"\s+", " ", s).strip()

pages = []
for f in sorted(glob.glob("*/index.html")):
    slug = f.split("/")[0]
    if slug in SKIP:
        continue
    s = open(f, encoding="utf-8").read()
    if re.search(r'<meta name="robots" content="[^"]*noindex', s):
        continue
    title = text((re.search(r"<title>(.*?)</title>", s, re.S) or [None, ""])[1])
    desc = text((re.search(r'<meta name="description" content="([^"]*)"', s) or [None, ""])[1])
    modified, faqs = "", []
    for m in re.finditer(r'<script type="application/ld\+json">(.*?)</script>', s, re.S):
        try:
            j = json.loads(m.group(1))
        except Exception:
            continue
        for node in (j if isinstance(j, list) else [j]):
            if not isinstance(node, dict):
                continue
            modified = modified or str(node.get("dateModified", ""))
            if node.get("@type") == "FAQPage":
                for q in node.get("mainEntity", []):
                    qa = (text(q.get("name")), text((q.get("acceptedAnswer") or {}).get("text")))
                    if qa[0] and qa[1]:
                        faqs.append({"q": qa[0], "a": qa[1]})
    if not faqs:
        continue
    pages.append({"url": f"https://qualisight.ca/{slug}/", "title": title.replace(" | Qualisight", ""),
                  "desc": desc, "modified": modified, "faqs": faqs})

out = {"built": __import__("datetime").date.today().isoformat(), "pages": pages}
new = json.dumps(out, ensure_ascii=False, separators=(",", ":"))
try:
    old = json.load(open("coach-kb.json", encoding="utf-8"))
    if old.get("pages") == pages:
        print(f"coach-kb.json unchanged ({len(pages)} pages)")
        sys.exit(0)
except Exception:
    pass
open("coach-kb.json", "w", encoding="utf-8").write(new)
print(f"coach-kb.json written: {len(pages)} pages, {sum(len(p['faqs']) for p in pages)} answers, {len(new)} bytes")

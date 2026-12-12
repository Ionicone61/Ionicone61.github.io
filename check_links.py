#!/usr/bin/env python3
"""Check every internal link and image in site/ points at a real file. Run after build.py."""
import os, re, sys
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site")
bad = 0
for d, _, files in os.walk(OUT):
    for f in files:
        if not f.endswith(".html") or f == "404.html":
            continue
        page = os.path.join(d, f)
        for url in re.findall(r'(?:href|src)="([^"]+)"', open(page, encoding="utf-8").read()):
            if url.startswith(("http", "mailto:", "#", "data:")):
                continue
            target = os.path.normpath(os.path.join(d, url.split("#")[0].split("?")[0]))
            if os.path.isdir(target):
                target = os.path.join(target, "index.html")
            if not os.path.exists(target):
                bad += 1
                print(f"BROKEN  {os.path.relpath(page, OUT)} -> {url}")
print("links OK" if not bad else f"{bad} broken link(s)")
sys.exit(1 if bad else 0)

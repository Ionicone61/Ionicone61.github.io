#!/usr/bin/env python3
"""Build Ionicone61's Lab: Markdown in content/ -> static site in site/.

    python3 build.py            build into ./site
    python3 build.py serve      build, then serve http://localhost:8090 (rebuilds on every page load)
    python3 build.py new "Title of my post"    start a new journey post (as a draft) from the template

No dependencies (Python 3.9+ standard library only). Content:
    content/pages/*.md       standalone pages (prompting, homelab, about…)
    content/projects/*.md    one file per project
    content/journey/*.md     journey log posts (front matter needs a date)
Front matter is a block of `key: value` lines between --- lines at the top of a file.
Set `draft: true` to keep a file out of the build.
Set LAB_PRIVATE=/some/dir to also include private, not-yet-public content from that folder
(same layout: projects/, journey/, img/). Those pages are marked "Local only".
"""
import html, json, os, re, shutil, sys
from datetime import date, datetime, timezone

HERE = os.path.dirname(os.path.abspath(__file__))
CONTENT, STATIC, OUT = (os.path.join(HERE, d) for d in ("content", "static", "site"))
# Optional private content (same layout as content/, plus img/) that lives OUTSIDE this repo.
# Only builds that set LAB_PRIVATE include it (local preview, LAN copy); the public GitHub build never does.
PRIVATE = os.path.expanduser(os.environ.get("LAB_PRIVATE", ""))
SITE = json.load(open(os.path.join(HERE, "site.json")))


# ---------------------------------------------------------------- tiny Markdown
def inline(t):
    codes = []
    t = re.sub(r"`([^`]+)`", lambda m: codes.append(m.group(1)) or f"\x00{len(codes) - 1}\x00", t)
    t = html.escape(t, quote=False)
    t = re.sub(r"!\[([^\]]*)\]\(([^)\s]+)\)", r'<img src="\2" alt="\1" loading="lazy">', t)
    t = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)", lambda m: f'<a href="{m.group(2)}"'
               + (' rel="noopener"' if m.group(2).startswith("http") else "") + f">{m.group(1)}</a>", t)
    t = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", t)
    t = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", t)
    t = re.sub(r"(?<![\w_])_(?!\s)(.+?)(?<!\s)_(?![\w_])", r"<em>\1</em>", t)
    t = t.replace(" -- ", " – ")
    return re.sub(r"\x00(\d+)\x00", lambda m: f"<code>{html.escape(codes[int(m.group(1))])}</code>", t)


def slugify(t):
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"<[^>]+>", "", t).lower()).strip("-")


def markdown(src):
    lines, out, i = src.replace("\t", "    ").split("\n"), [], 0
    toc = []

    def para(buf):
        if buf:
            out.append(f"<p>{inline(' '.join(s.strip() for s in buf))}</p>")

    buf = []
    while i < len(lines):
        ln = lines[i]
        s = ln.strip()
        if not s:
            para(buf); buf = []; i += 1; continue
        if s.startswith("```"):
            para(buf); buf = []
            lang = s[3:].strip()
            code = []
            i += 1
            while i < len(lines) and not lines[i].strip().startswith("```"):
                code.append(lines[i]); i += 1
            i += 1
            cls = f' class="lang-{lang}"' if lang else ""
            if lang == "prompt":  # prompts are prose: let them wrap instead of keeping hard line breaks
                code = [re.sub(r"(?<!\n)\n(?!\n)", " ", "\n".join(code))]
            label = f'<span class="codelabel">{html.escape(lang)}</span>' if lang else ""
            out.append(f'<div class="code">{label}<button class="copy" type="button" aria-label="Copy">copy</button>'
                       f"<pre><code{cls}>{html.escape(chr(10).join(code))}</code></pre></div>")
            continue
        m = re.match(r"(#{1,4})\s+(.*)", s)
        if m:
            para(buf); buf = []
            n, text = len(m.group(1)), inline(m.group(2))
            sid = slugify(text)
            if n == 2:
                toc.append((sid, re.sub(r"<[^>]+>", "", text)))
            out.append(f'<h{n} id="{sid}">{text}</h{n}>')
            i += 1; continue
        if re.match(r"^(-{3,}|\*{3,})$", s):
            para(buf); buf = []; out.append("<hr>"); i += 1; continue
        if s.startswith("<"):  # raw HTML block, up to the next blank line
            para(buf); buf = []
            block = []
            while i < len(lines) and lines[i].strip():
                block.append(lines[i]); i += 1
            out.append("\n".join(block)); continue
        if s.startswith(">"):
            para(buf); buf = []
            q = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                q.append(re.sub(r"^\s*>\s?", "", lines[i])); i += 1
            kind = re.match(r"\[!(\w+)\]\s*$", q[0]) if q else None
            if kind:
                body, _ = markdown("\n".join(q[1:]))
                out.append(f'<aside class="callout {kind.group(1).lower()}"><b>{kind.group(1).title()}</b>{body}</aside>')
            else:
                body, _ = markdown("\n".join(q))
                out.append(f"<blockquote>{body}</blockquote>")
            continue
        if s.startswith("|") and i + 1 < len(lines) and re.match(r"^\|?[\s:|-]+\|?$", lines[i + 1].strip()):
            para(buf); buf = []
            cells = lambda r: [c.strip() for c in r.strip().strip("|").split("|")]
            head = cells(lines[i]); i += 2
            rows = []
            while i < len(lines) and lines[i].strip().startswith("|"):
                rows.append(cells(lines[i])); i += 1
            out.append('<div class="tablewrap"><table><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head)
                       + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r) + "</tr>" for r in rows)
                       + "</tbody></table></div>")
            continue
        lm = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)", ln)
        if lm:
            para(buf); buf = []
            ordered = lm.group(2)[0].isdigit()
            items = []
            while i < len(lines):
                m2 = re.match(r"^(\s*)([-*]|\d+\.)\s+(.*)", lines[i])
                if m2 and len(m2.group(1)) < 2:
                    items.append([m2.group(3)]); i += 1
                elif items and lines[i].strip() and (lines[i].startswith("  ") or not re.match(r"^\S", lines[i])):
                    items[-1].append(lines[i][2:] if lines[i].startswith("  ") else lines[i]); i += 1
                else:
                    break
            tag = "ol" if ordered else "ul"
            li = []
            for it in items:
                if len(it) == 1:
                    li.append(f"<li>{inline(it[0])}</li>")
                else:
                    first, rest = it[0], "\n".join(it[1:])
                    sub, _ = markdown(rest)
                    li.append(f"<li>{inline(first)}{sub}</li>")
            out.append(f"<{tag}>{''.join(li)}</{tag}>")
            continue
        buf.append(ln); i += 1
    para(buf)
    return "\n".join(out), toc


def read(path):
    raw = open(path, encoding="utf-8").read()
    meta = {}
    m = re.match(r"^---\n(.*?)\n---\n", raw, re.S)
    if m:
        for line in m.group(1).splitlines():
            if ":" in line:
                k, v = line.split(":", 1)
                v = v.strip()
                meta[k.strip()] = [x.strip() for x in v[1:-1].split(",") if x.strip()] if v.startswith("[") else v
        raw = raw[m.end():]
    meta["slug"] = re.sub(r"^\d{4}-\d{2}-\d{2}-", "", os.path.splitext(os.path.basename(path))[0])
    meta["body"], meta["toc"] = markdown(raw)
    words = len(re.findall(r"\w+", raw))
    meta["minutes"] = max(1, round(words / 220))
    return meta


def load(kind):
    items = []
    for base, private in ((CONTENT, False), (PRIVATE, True)):
        d = os.path.join(base, kind) if base else ""
        for n in (sorted(os.listdir(d)) if d and os.path.isdir(d) else []):
            if n.endswith(".md"):
                x = read(os.path.join(d, n))
                if private:
                    x["private"] = True
                    if kind == "projects":
                        x["kind"] = "Local only · " + x.get("kind", "")
                items.append(x)
    return [x for x in items if str(x.get("draft", "")).lower() != "true"]


# ---------------------------------------------------------------- templates
NAV = [("Projects", "projects/"), ("Journey", "journey/"), ("AI prompting", "prompting/"), ("My homelab", "homelab/")]
NAV_EXTRA = []  # optional sections, added only when their page exists (e.g. Linux help)


def fmt_date(d):
    return datetime.strptime(d, "%Y-%m-%d").strftime("%b %-d, %Y")


def page(title, body, root, active="", description="", wide=False):
    nav_items = NAV + NAV_EXTRA + ([("Videos", SITE["youtube"])] if SITE.get("youtube") else [])
    nav = "".join(f'<a href="{root}{href}"{" aria-current=page" if href.startswith(active) and active else ""}>{name}</a>'
                  for name, href in nav_items).replace(f'href="{root}http', 'rel="noopener" href="http')
    full = f"{title} · {SITE['title']}" if title != SITE["title"] else title
    desc = html.escape(description or SITE["tagline"])
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(full)}</title>
<meta name="description" content="{desc}">
<meta property="og:title" content="{html.escape(full)}">
<meta property="og:description" content="{desc}">
<meta name="theme-color" content="#020c12">
<link rel="icon" href="{root}img/icon.svg" type="image/svg+xml">
<link rel="alternate" type="application/atom+xml" title="Journey log" href="{root}feed.xml">
<link rel="stylesheet" href="{root}style.css">
</head>
<body>
<canvas id="rain" aria-hidden="true"></canvas>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <a class="brand" href="{root}"><img src="{root}img/icon.svg" alt="" width="34" height="34"><span>{html.escape(SITE['title'])}</span></a>
  <button class="menu" type="button" aria-expanded="false" aria-controls="nav">menu</button>
  <nav id="nav">{nav}</nav>
</header>
<main id="main" class="{'wide' if wide else ''}">
{body}
</main>
<footer class="foot">
  <div>{html.escape(SITE['title'])} · {html.escape(SITE['footer'])}</div>
  <div><a href="{SITE['github']}" rel="noopener">GitHub</a> · <a href="{root}feed.xml">Journey feed</a> · <a href="{root}about/">About</a></div>
</footer>
<script src="{root}site.js"></script>
</body>
</html>
"""


def status_chip(s):
    s = (s or "").lower()
    label = {"live": "LIVE", "active": "IN USE", "building": "BUILDING", "planned": "PLANNED", "goal": "GOAL", "paused": "PAUSED"}.get(s, s.upper())
    return f'<span class="chip {s}">{label}</span>' if s else ""


def tags(t, cls="tags"):
    return f'<ul class="{cls}">' + "".join(f"<li>{html.escape(x)}</li>" for x in t) + "</ul>" if t else ""


def media(src, attrs=""):
    """<img>, or a looping muted <video> for .mp4 (poster: same name, .jpg) - a fraction of a GIF's weight."""
    if src.endswith(".mp4"):
        poster = src[:-4] + ".jpg"
        return (f'<video{attrs} src="{src}" poster="{poster}" autoplay muted loop playsinline '
                f'preload="metadata" aria-hidden="true"></video>')
    return f'<img{attrs} src="{src}" alt="" loading="lazy">'


def project_card(p, root, big=False):
    img = media(f'{root}{p["image"]}') if p.get("image") else ""
    return f"""<a class="card project{' big' if big else ''}" href="{root}projects/{p['slug']}/">
  <div class="thumb">{img}</div>
  <div class="cbody"><div class="row">{status_chip(p.get('status'))}<span class="kicker">{html.escape(p.get('kind', ''))}</span></div>
  <h3>{html.escape(p['title'])}</h3><p>{html.escape(p.get('summary', ''))}</p>{tags(p.get('tags', []))}</div></a>"""


def post_row(p, root):
    return f"""<a class="post" href="{root}journey/{p['slug']}/">
  <time datetime="{p['date']}">{fmt_date(p['date'])}</time>
  <span class="ptitle">{html.escape(p['title'])}{' <span class="chip paused">LOCAL ONLY</span>' if p.get('private') else ''}</span>
  <span class="psum">{html.escape(p.get('summary', ''))}</span></a>"""


def ring(pct, label, value):
    """Segmented ring like the conky / Homepage gauges."""
    segs, out = 36, []
    import math
    lit = round(segs * pct)
    for k in range(segs):
        a = -math.pi / 2 + k * 2 * math.pi / segs
        x1, y1 = 50 + 34 * math.cos(a), 50 + 34 * math.sin(a)
        x2, y2 = 50 + 44 * math.cos(a), 50 + 44 * math.sin(a)
        c = "seg on" if k < lit else "seg"
        if k == lit - 1:
            c = "seg lead"
        out.append(f'<line class="{c}" x1="{x1:.1f}" y1="{y1:.1f}" x2="{x2:.1f}" y2="{y2:.1f}"/>')
    return f"""<figure class="ring"><svg viewBox="0 0 100 100" aria-hidden="true">{''.join(out)}
  <text x="50" y="55" text-anchor="middle">{html.escape(value)}</text></svg><figcaption>{html.escape(label)}</figcaption></figure>"""


# ---------------------------------------------------------------- build
def write(rel, text):
    p = os.path.join(OUT, rel)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, "w", encoding="utf-8").write(text)


# Game folders (static/games/<name>/) hold dev-only files next to the game: notes, tests, a local server.
# They stay in the repo but are never published.
GAME_DEV_ONLY = {"CLAUDE.md", "tests", "docs", "tools", "serve.py", "__pycache__"}


def _skip_dev(folder, names):
    rel = os.path.relpath(folder, STATIC).replace(os.sep, "/")
    return [n for n in names if n in GAME_DEV_ONLY] if rel.startswith("games/") and rel.count("/") == 1 else []


def build():
    shutil.rmtree(OUT, ignore_errors=True)
    shutil.copytree(STATIC, OUT, ignore=_skip_dev)
    if PRIVATE and os.path.isdir(os.path.join(PRIVATE, "img")):
        shutil.copytree(os.path.join(PRIVATE, "img"), os.path.join(OUT, "img"), dirs_exist_ok=True)
    pages = {p["slug"]: p for p in load("pages")}
    NAV_EXTRA[:] = ([("Linux help", "linux/")] if "linux" in pages else []) + ([("Comic", "comic/")] if "comic" in pages else [])
    projects = sorted(load("projects"), key=lambda p: (int(p.get("order", 99)), p["title"]))
    posts = sorted(load("journey"), key=lambda p: (p["date"], int(p.get("order", 0))), reverse=True)

    # home
    feat = next((p for p in projects if p.get("featured") == "true"), projects[0] if projects else None)
    live = sum(1 for p in projects if p.get("status") in ("live", "active"))
    start = date.fromisoformat(SITE["started"])
    days = (date.today() - start).days
    home_md = pages.get("home", {}).get("body", "")
    ms = SITE.get("offgrid_milestones", [])
    done = sum(1 for m in ms if m.get("done"))
    rings = (ring(live / max(1, len(projects)), "projects running", f"{live}/{len(projects)}")
             + ring(min(1, len(posts) / 12), "journey entries", str(len(posts)))
             + ring(done / max(1, len(ms)), "off-grid milestones", f"{done}/{len(ms)}"))
    yt = SITE.get("youtube")
    youtube_block = (f'<section class="panel yt"><h2 class="sec">Videos</h2><p>Build videos and walkthroughs of these projects.</p>'
                     f'<p><a class="btn" href="{yt}" rel="noopener">Watch on YouTube</a></p></section>' if yt else
                     f'<section class="panel yt soon"><h2 class="sec">Coming later: videos</h2><p>{html.escape(SITE.get("youtube_note", ""))}</p></section>')
    body = f"""
<section class="hero">
  <div class="htext">
    <p class="eyebrow">// {html.escape(SITE['eyebrow'])}</p>
    <h1>{html.escape(SITE['title'])}</h1>
    <p class="lede">{html.escape(SITE['tagline'])}</p>
    <p class="cta"><a class="btn" href="projects/">See the projects</a><a class="btn ghost" href="journey/">Read the journey</a></p>
  </div>
  <div class="gauges">{rings}</div>
</section>
{f'<section><h2 class="sec">Featured project</h2>{project_card(feat, "", big=True)}</section>' if feat else ''}
<section class="intro panel">{home_md}</section>
<section><h2 class="sec">Latest from the journey</h2><div class="posts">{''.join(post_row(p, '') for p in posts[:4])}</div>
<p class="more"><a href="journey/">All entries →</a></p></section>
<section><h2 class="sec">Explore</h2><div class="tiles">
  <a class="tile" href="projects/"><b>Projects</b><span>What I've built: dashboards, DNS, a yeti, and more.</span></a>
  <a class="tile" href="journey/"><b>Journey log</b><span>What I tried, what broke, what I learned.</span></a>
  <a class="tile" href="prompting/"><b>AI prompting</b><span>How I work with AI to build things I couldn't alone.</span></a>
  <a class="tile" href="homelab/"><b>My homelab</b><span>The hardware, what runs where, and where it's heading.</span></a>
</div></section>
{youtube_block}
<p class="days">Day {days} of the journey · started {start.strftime('%B %Y')}</p>"""
    write("index.html", page(SITE["title"], body, "", description=SITE["tagline"]))

    # projects
    groups = [("live", "Running now"), ("active", "Running now"), ("building", "Building"), ("planned", "Planned"), ("goal", "The big goal"), ("paused", "Paused (coming back)")]
    seen, body = set(), '<h1 class="pagetitle">Projects</h1><p class="lede">Everything here runs (or will run) in my house. Each one taught me something.</p>'
    for key, label in groups:
        if label in seen:
            continue
        items = [p for p in projects if p.get("status") in [k for k, l in groups if l == label]]
        if items:
            seen.add(label)
            body += f'<h2 class="sec">{label}</h2><div class="grid">' + "".join(project_card(p, "../") for p in items) + "</div>"
    write("projects/index.html", page("Projects", body, "../", "projects/"))
    for p in projects:
        links = "".join(f'<a class="btn{" ghost" if n else ""}" href="{u}" rel="noopener">{html.escape(t)}</a>'
                        for n, (t, u) in enumerate(x.split("|", 1) for x in p.get("links", []) if "|" in x))
        hero = media(f'../../{p["image"]}', ' class="phero"') if p.get("image") else ""
        body = f"""<article class="doc">
<p class="crumbs"><a href="../">Projects</a> /</p>
<div class="row">{status_chip(p.get('status'))}<span class="kicker">{html.escape(p.get('kind', ''))}</span></div>
<h1>{html.escape(p['title'])}</h1><p class="lede">{html.escape(p.get('summary', ''))}</p>
{f'<p class="cta">{links}</p>' if links else ''}{hero}
<div class="prose">{p['body'].replace('src="img/', 'src="../../img/')}</div>{tags(p.get('tags', []))}</article>"""
        write(f"projects/{p['slug']}/index.html", page(p["title"], body, "../../", "projects/", p.get("summary", "")))

    # journey
    body = '<h1 class="pagetitle">Journey log</h1><p class="lede">Notes from a hobbyist learning out loud: the wins, the rabbit holes, and the fixes.</p><div class="posts">'
    year = None
    for p in posts:
        y = p["date"][:4]
        if y != year:
            body += f'<h2 class="sec year">{y}</h2>'; year = y
        body += post_row(p, "../")
    write("journey/index.html", page("Journey log", body + "</div>", "../", "journey/"))
    for n, p in enumerate(posts):
        newer = posts[n - 1] if n > 0 else None
        older = posts[n + 1] if n + 1 < len(posts) else None
        pn = ('<nav class="pn">' + (f'<a href="../{older["slug"]}/">← {html.escape(older["title"])}</a>' if older else "<span></span>")
              + (f'<a href="../{newer["slug"]}/">{html.escape(newer["title"])} →</a>' if newer else "") + "</nav>")
        body = f"""<article class="doc">
<p class="crumbs"><a href="../">Journey</a> /</p>
<h1>{html.escape(p['title'])}</h1>
<p class="meta"><time datetime="{p['date']}">{fmt_date(p['date'])}</time> · {p['minutes']} min read{' · <span class="chip paused">LOCAL ONLY</span>' if p.get('private') else ''}</p>
<div class="prose">{p['body'].replace('src="img/', 'src="../../img/')}</div>{tags(p.get('tags', []))}{pn}</article>"""
        write(f"journey/{p['slug']}/index.html", page(p["title"], body, "../../", "journey/", p.get("summary", "")))

    # standalone pages ({{milestones}} in a page expands to the checklist from site.json)
    mhtml = '<ul class="milestones">' + "".join(f'<li class="{"done" if m.get("done") else ""}">{html.escape(m["name"])}</li>' for m in ms) + "</ul>"
    for p in pages.values():
        p["body"] = p["body"].replace("<p>{{milestones}}</p>", mhtml)
    for slug, p in pages.items():
        if slug == "home":
            continue
        toc = ""
        if len(p["toc"]) >= 3:
            toc = '<nav class="toc" aria-label="On this page"><b>On this page</b>' + "".join(
                f'<a href="#{i}">{html.escape(t)}</a>' for i, t in p["toc"]) + "</nav>"
        body = f"""<article class="doc{' withtoc' if toc else ''}">{toc}<div>
<h1 class="pagetitle">{html.escape(p.get('title', slug))}{' <span class="chip paused">LOCAL ONLY</span>' if p.get('private') else ''}</h1>{f'<p class="lede">{html.escape(p["summary"])}</p>' if p.get('summary') else ''}
<div class="prose">{p['body'].replace('src="img/', 'src="../img/')}</div></div></article>"""
        write(f"{slug}/index.html", page(p.get("title", slug), body, "../", f"{slug}/", p.get("summary", "")))

    # 404 + feed
    write("404.html", page("Lost in the snow", '<section class="doc"><h1 class="pagetitle">404: lost in the snow</h1>'
                       '<p class="lede">That page isn\'t here. Hugo checked twice.</p><p><a class="btn" href="/">Home</a></p></section>', "/"))
    base = SITE["url"].rstrip("/") + "/"
    now = datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")
    entries = "".join(f"""<entry><title>{html.escape(p['title'])}</title><link href="{base}journey/{p['slug']}/"/>
<id>{base}journey/{p['slug']}/</id><updated>{p['date']}T12:00:00Z</updated><summary>{html.escape(p.get('summary', ''))}</summary></entry>""" for p in posts[:20])
    write("feed.xml", f"""<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>{html.escape(SITE['title'])}: Journey log</title>
<link href="{base}"/><link rel="self" href="{base}feed.xml"/><id>{base}</id><updated>{now}</updated>
<author><name>{html.escape(SITE['author'])}</name></author>{entries}</feed>
""")
    open(os.path.join(OUT, ".nojekyll"), "w").close()
    return len(projects), len(posts), len(pages)


def new_post(title):
    slug = slugify(title)[:60]
    path = os.path.join(CONTENT, "journey", f"{date.today().isoformat()}-{slug}.md")
    if os.path.exists(path):
        sys.exit(f"already exists: {path}")
    tpl = open(os.path.join(CONTENT, "_templates", "new-post.md")).read()
    tpl = tpl.replace("Short, specific title", title).replace("2026-12-31", date.today().isoformat())
    open(path, "w").write(tpl)
    print(f"created {path}\nIt's a draft: write it, then delete the 'draft: true' line to publish it.")


if __name__ == "__main__":
    if len(sys.argv) > 2 and sys.argv[1] == "new":
        new_post(" ".join(sys.argv[2:]))
        sys.exit()
    n = build()
    print(f"built site/: {n[0]} projects, {n[1]} journey entries, {n[2]} pages")
    if len(sys.argv) > 1 and sys.argv[1] == "serve":
        import http.server, functools
        class H(http.server.SimpleHTTPRequestHandler):
            def do_GET(self):
                if self.path.endswith("/") or self.path.endswith(".html"):
                    build()
                return super().do_GET()
            def log_message(self, *a):
                pass
        port = int(os.environ.get("PORT", 8090))
        print(f"serving on http://localhost:{port}  (Ctrl+C to stop)")
        http.server.ThreadingHTTPServer(("127.0.0.1", port), functools.partial(H, directory=OUT)).serve_forever()

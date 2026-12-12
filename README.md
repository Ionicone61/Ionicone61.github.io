# Ionicone61's Lab

A hobbyist's homelab journey site: projects, a journey log, AI prompting notes and a homelab tour, in the same
cyan HUD style as the desktop gauges, the Homepage dashboard and ICE BOX.

Live at **https://ionicone61.github.io/**. It's built by GitHub Actions from this repo on every push.

## Preview
```
python3 build.py serve        # http://localhost:8090, rebuilds whenever you reload a page
python3 build.py              # just build into site/
python3 check_links.py        # make sure no internal link or image is broken
```
No dependencies, only Python 3.9+.

## Write something
| To… | Do this |
|---|---|
| Add a journey post | `python3 build.py new "My post title"` creates a dated draft in `content/journey/`. Write it, then delete `draft: true` |
| Add a project | Add `content/projects/name.md` (copy an existing one). `status`: live, active, building, planned, goal |
| Edit a page | `content/pages/` (home intro, about, prompting, homelab) |
| Tick off an off-grid milestone | Set `"done": true` in `site.json`. The home gauge and the homelab checklist update |
| Turn on the YouTube link | Put the channel URL in `"youtube"` in `site.json`. A Videos link appears in the nav and on the home page |
| Add an image | Put it in `static/img/` and use `![alt](img/name.png)` |

Markdown supports headings, lists, links, images, **bold**/*italic*, `code`, fenced code blocks
(use ```` ```prompt ```` for prompt examples), tables, quotes and callouts (`> [!NOTE]`, `> [!TIP]`, `> [!WARNING]`).
A line starting with `<` is passed through as raw HTML.

## Keep it private
No IP addresses, passwords, tokens, family names or location. Run this before publishing:
```
grep -rniE "192\.168|token|password|@gmail" content site.json
```

## Deploying later (when ready)
1. Create an empty public repo on GitHub named **`Ionicone61.github.io`**.
2. `git remote add github git@github.com:Ionicone61/Ionicone61.github.io.git && git push github main`
3. On GitHub: Settings → Pages → Source: **GitHub Actions**. `.github/workflows/pages.yml` builds and publishes on every push.
4. The site goes live at https://ionicone61.github.io/. The ICE BOX demo keeps working at /ice-box/.

Private notes and home-network settings never go in this repo.

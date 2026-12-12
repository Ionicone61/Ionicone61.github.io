---
title: Making everything cyan
date: 2026-12-03
summary: Conky ring gauges on the desktop, then the Homepage dashboard restyled to match. One look across every screen.
tags: [conky, homepage, theming]
---
I wanted my lab to *feel* like one system. It started on the desktop and spread from there.

## The desktop gauges
Conky draws the gauges, with Lua and Cairo doing the actual drawing. Each ring has 36 segments, a soft glow, and a white tick marking the current value. There's one set for my desktop and one for the Proxmox host, which feeds them through a **read-only** API token, so the gauges can't change anything.

The surprise: on KDE Wayland, Conky's newer drawing method failed to draw anything about 6 times out of 10. We tested both methods side by side, and the older `cairo_xlib` one worked every time. Sometimes "deprecated" is the reliable choice.

<figure class="shot"><img src="../../img/desktop-hud.jpg" alt="My KDE desktop: cyan ring gauges on the left and right edges over a glowing circuit-board wallpaper" loading="lazy" width="1366" height="768"><figcaption>How it looks today. Private names and addresses are covered up.</figcaption></figure>

## Then the dashboard
Once the desktop looked right, the Homepage dashboard looked out of place. So it got the same treatment: glass panels, white trim, segmented SVG rings instead of the stock dials, and the background "digital rain" switched from green to cyan.

When it was done I said "this ties everything together", and it did. That same palette later became ICE BOX's ice theme and this website.

## Takeaway
**Pick a look early and reuse it everywhere.** It makes a pile of separate tools feel like one project, and it makes you want to keep building.

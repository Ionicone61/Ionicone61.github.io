---
title: Cyan HUD desktop
kind: Desktop customization
status: active
order: 4
image: img/hud.svg
summary: Conky ring gauges for my Proxmox host and desktop, drawn in Lua and Cairo, over a looping circuit-board video wallpaper.
tags: [Conky, Lua, Cairo, KDE Plasma, Wayland]
---
My desktop shows the health of the lab at a glance: segmented cyan rings for CPU, memory, disks and network, on both my own machine and the Proxmox host.

## How it works
- Two **Conky** instances, left and right, started by a user service.
- The rings are drawn with **Lua + Cairo**: 36 segments each, a glass glow, and a white "leading tick" showing the current value.
- Proxmox stats come from a **read-only API token**, so the gauges can look but never touch.
- The wallpaper is a looping circuit-board animation made from a still image.

## Gotchas
- On KDE Wayland, Conky's newer drawing surface failed to draw about 6 times in 10. The older `cairo_xlib` method worked 10 out of 10, so that's what I use.
- Windows taller than the screen get resized by the window manager, so the gauge layout has to fit the screen height.

This look became the theme for everything else: the [dashboard](../homepage-theme/), ICE BOX, and this site.

---
title: Cyan HUD desktop
kind: Desktop customization
status: active
order: 4
image: img/desktop-hud.jpg
summary: Two framed Conky panels for my laptop and my Proxmox lab (arc gauges, guests with real memory use, services, storage), drawn in Lua and Cairo over a looping circuit-board video wallpaper.
tags: [Conky, Lua, Cairo, KDE Plasma, Wayland]
---
My desktop shows the health of the lab at a glance: segmented cyan rings for CPU, memory, disks and network, on both my own machine and the Proxmox host.

*That's the real desktop on my laptop. Hostname, network name and IPs are swapped for placeholders.*

## Redesigned (December 2026)
The HUD now matches the one on my [control center](../control-laptop/): two **framed panels** with corner brackets, both drawn entirely in Lua and Cairo.
- **Local system:** a big clock, arc gauges for CPU, memory, disk and temperature, battery, live upload and download graphs, and the busiest processes.
- **Homelab:** the Proxmox host's gauges, a ring showing how many guests are running, a table of every guest (CPU and memory), storage bars, a service status grid, and the Tailscale devices.
- **Real memory figures:** Proxmox counts a VM's disk cache as used memory, so busy VMs look about 90% full. The panel asks each VM for its real usage through the QEMU guest agent instead, and marks any fallback figure with a `~`. ([The story](../../journey/the-disk-that-failed-its-first-check/).)
- **Two looks:** it recolours itself when the desktop switches to ops mode.

*The screenshots below show the earlier ring version. New ones will follow once I've made placeholder versions that hide my device names.*

## A closer look (the original ring version)
The **left side** is this laptop: CPU, temperature, memory and SSD rings, with a few plain text lines underneath. The **right side** is the lab: a clock, system load and Wi-Fi link quality, then the Proxmox host's status line, network traffic, and the busiest processes.

<div class="shots"><figure><img src="../../img/desktop-hud-left.jpg" alt="Left column: four cyan ring gauges for CPU, temperature, memory and SSD" loading="lazy" width="300" height="708"><figcaption>Left: this machine</figcaption></figure><figure><img src="../../img/desktop-hud-right.jpg" alt="Right column: clock, load and network gauges, Proxmox status, traffic graphs and top processes" loading="lazy" width="356" height="630"><figcaption>Right: clock, network and the lab</figcaption></figure></div>

Want the same idea? You don't need my exact setup: pick 4 to 6 numbers you actually glance at, give them one color, and put the rest of the screen's attention on a calm wallpaper.

## How it works
- Two **Conky** instances, left and right, started by a user service.
- The rings are drawn with **Lua + Cairo**: 36 segments each, a glass glow, and a white "leading tick" showing the current value.
- Proxmox stats come from a **read-only API token**, so the gauges can look but never touch.
- The wallpaper is a looping circuit-board animation made from a still image.

## Gotchas
- On KDE Wayland, Conky's newer drawing surface failed to draw about 6 times in 10. The older `cairo_xlib` method worked 10 out of 10, so that's what I use.
- Windows taller than the screen get resized by the window manager, so the gauge layout has to fit the screen height.

This look became the theme for everything else: the [dashboard](../homepage-theme/), ICE BOX, and this site.

A lighter version, with a lab panel, Tailscale and a resident yeti, runs on my [away-from-home control center](../control-laptop/).

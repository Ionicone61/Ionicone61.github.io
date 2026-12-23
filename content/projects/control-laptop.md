---
title: The away-from-home control center
kind: Laptop
status: live
order: 12
image: img/laptop-desktop.jpg
summary: An old Chromebook (board codename, honestly, "Cyan") running Linux Mint, set up to watch and run the whole lab from anywhere, with a yeti on the desktop.
tags: [Linux Mint, XFCE, Conky, Tailscale, Chromebook, Python, GPS, offline maps]
---
My lab lives at home, but I don't. This little laptop is how I keep an eye on it from anywhere: one glance shows the laptop on the left and the homelab on the right, and it reaches the lab over Tailscale wherever I am.

It's an old Chromebook with firmware that lets it run regular Linux: a 2-core Celeron, 4 GB of RAM and 32 GB of storage. Its board's codename is **Cyan**. I didn't plan that, but it fits.

*That's the real desktop, in its everyday look. Hostname, network address and Tailscale devices are pixelated.*

## What's on the screen
- **An animated wallpaper.** Light pulses travel along the orb's cyan lines. They're pre-computed from the picture itself, so they follow the real lines, and the animation pauses whenever a window covers it.
- **Left gauges: this laptop.** Clock, CPU, memory, disk and temperature rings, battery, network graphs, and the busiest processes.
- **Right gauges: the lab.** Proxmox CPU, memory, disk and a guest count, every VM and container, storage pools, each service on my Homepage dashboard, and which Tailscale devices are online.
- **Bruce**, Hugo's dark little brother. He roams the bottom of the screen, warns me when something's wrong at home, answers questions, and goes into his cave when I don't need him. [More about him below.](#bruce)

<div class="shots"><figure><img src="../../img/laptop-left.jpg" alt="Left panel: clock, CPU, RAM, disk and temperature rings, battery, network graphs and top processes" loading="lazy" width="272" height="710"><figcaption>Left: this laptop</figcaption></figure><figure><img src="../../img/laptop-right.jpg" alt="Right panel: Proxmox rings, six running guests, storage, services and Tailscale devices" loading="lazy" width="274" height="710"><figcaption>Right: the lab, from anywhere</figcaption></figure></div>

## How it reaches the lab
- **Tailscale** connects it to home from anywhere. The Proxmox host advertises the home network, so the laptop can open the lab's dashboards as if it were home.
- **A small network hook switches modes on its own.** At home, it uses the local network directly. Away, it routes lab traffic through Tailscale. The gauges show **HOME·LAN** or **AWAY·VIA PVE** so I always know which.
- **No Proxmox password on the laptop.** The right-hand gauges read Proxmox through the Homepage dashboard's API proxy, the same read-only path the dashboard uses.

## GPS and offline maps
New in December 2026: the laptop knows where it is, even with no internet.
- **GPS from the parts pile.** A small ATGM336H module, passed over USB by an ESP32 board with a damaged screen. A desktop panel shows the fix, satellites and accuracy.
- **A street map on the drive.** My whole state in one file of about 245 MB, made from [OpenStreetMap](https://www.openstreetmap.org/copyright) data. It opens in 8 to 10 seconds and moves at about 30 frames a second.
- **Private.** The map only talks to the laptop itself, and positions are never saved.
- **Next:** its own [Meshtastic](../meshtastic/) radio, so the family's radios can show up on the map.

The full story: [One step closer to off-grid](../../journey/one-step-closer-to-off-grid/).

## Bruce
Bruce is a desktop assistant drawn from the same shapes as Hugo, ICE BOX's yeti, but in the dark cyan HUD style. He lives between the wallpaper and my windows. His code is open source: [Bruce, the desk yeti](../desk-yeti/).
- **Click him** for a menu: terminal, files, task manager, a system check, the lab dashboard, Tailscale.
- **Ask him anything** in his speech bubble: Claude answers, with web search allowed and nothing else.
- **Alerts:** he only speaks up when a problem lasts (30 seconds of CPU above 90%, a service failing two checks in a row), and he offers the button that fixes it.
- **The cave:** after 20 minutes unused, he walks into a cave door that closes and fades away. A cave-door button on the taskbar knocks, and he comes back out.

<figure class="shot"><img src="../../img/laptop-cave.jpg" alt="Bruce stepping out of his cave door after a knock" loading="lazy" width="160" height="160"><figcaption>Knock knock.</figcaption></figure>

## Ops mode
One taskbar button switches the whole desktop to a dark, muted-red **ops mode** for focused sessions. It changes the theme, icons, wallpaper, gauges and terminal (with a Kali-style prompt). Bruce walks into his cave, and his alter ego **Dark Night** comes out: a raven suit, an owl-faced winged helm and a war hammer. Another click brings everything back.

<figure class="shot"><img src="../../img/laptop-ops.jpg" alt="The same desktop in ops mode: everything in muted red, and Dark Night saying he's on watch" loading="lazy" width="1366" height="768"><figcaption>Ops mode, with Dark Night on watch.</figcaption></figure>

## Making a small laptop fast
32 GB of storage and 4 GB of memory don't go far, so it got a proper clean-out:
- Removed old kernels, a second copy of Chrome, unused Flatpak apps and their runtimes, firmware for hardware it doesn't have, and docs and translations I don't read. Disk use went from **80% to 49%**.
- Switched off background services it doesn't need: a modem manager, printer discovery, crash reporting, and a calendar service.
- **Desktop effects that cost nothing when hidden.** The wallpaper animation and Bruce stop drawing whenever a window covers them. Bruce uses about 5% of one core when he's out, and 0% in his cave.

## What I learned
- **A small machine is a great teacher.** Every background process shows up, and every saving matters.
- **Know which network you're on.** The home/away switch removed a whole class of "why can't I reach it?" moments.
- **Pretty can be cheap.** Pausing animations when nobody can see them gave back most of their cost.

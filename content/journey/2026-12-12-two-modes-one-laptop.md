---
title: Two modes, one laptop
date: 2026-12-12
summary: My main laptop now has two personalities. Normal mode is my daily driver for everyday use and building the lab. One click on "ops mode" turns everything green and brings up a separate toolset that never touches the daily system.
tags: [desk yeti, kde, ops mode, homelab, isolation]
---
I use one laptop for two very different kinds of work. Most of the time it's my **daily driver**: browsing, writing, and building out the homelab. Other times I want a **workbench** for dev ops, privacy, security study and open-source research. I didn't want those two worlds mixed together: different tools, different browser, different habits.

So the laptop now has two modes, and one click on the panel switches between them.

## Normal mode: the daily driver
This is the cyan HUD desktop I've been building all along: my usual panel, my usual apps, my usual browser, and Bruce the yeti wandering along the bottom of the screen. Nothing about ops work shows up here: no extra menu entries, no extra panel icons.

## Ops mode: the workbench
Click the **Ops mode** button, and:
- **The look changes.** The wallpaper, the gauges, the window highlights and the terminal all go **green**: a dev-ops HUD. Bruce walks into his cave and his alter ego, **Dark Night**, comes out in green too. ([Bruce's page](../../projects/desk-yeti/) has more on him; the KDE support is now part of his open-source release.)
- **The panel changes.** My everyday pinned apps are put away and the ops set takes their place. The ops tools appear in the app menu only while ops mode is on.
- **A separate browser.** Ops mode has its own browser profile, locked down for privacy and wiped when it closes. It shares nothing with my everyday browser: no logins, no history, no cookies.

Click again, and everything goes back exactly the way it was.

## Keeping the tools away from the daily system
This was the part I cared about most. The ops tools don't get installed on my everyday system at all. They live in two places, kept apart from it:
- **A container on the laptop** for quick, everyday ops tools. If it ever gets messy, I can throw it away and rebuild it in one command, and my daily system never notices.
- **A virtual machine in the homelab** for heavier lab work. It's **off until I need it**: opening it from the ops menu starts it, and when I leave ops mode it reminds me to shut it down so the lab gets its memory back.

The rule I'm following: **only practise on my own lab and on systems I have permission to test.**

## What I learned
- **Separate the jobs, not just the colours.** A theme switch is fun, but the real value is that each mode has its own tools and its own browser.
- **Isolation makes experimenting safe.** If the workbench breaks, I rebuild the workbench, not my laptop.
- **On demand beats always on.** The lab VM only runs while I'm using it.
- **Big downloads hit the whole lab.** Setting up the VM meant unpacking and importing an 80 GB disk image, and every other service on the Proxmox host felt it because they share the same disk. I capped the new VM's disk speed and gave it a lower CPU priority, and the host settled down. Next time I'll do big imports at a quiet time, with the limits set from the start.
- **Make it easy to go back.** Every switch saves the everyday look first, so normal mode is always one click away.

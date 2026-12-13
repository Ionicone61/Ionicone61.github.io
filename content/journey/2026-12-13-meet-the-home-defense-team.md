---
title: Meet the home defense team
date: 2026-12-13
order: 20
summary: Chi, Gordon, Alfred, Dark-Library and Bane are the machines, Bruce, Dark Night and Hugo are the yetis, and a few quiet watchers complete the team that keeps an eye on the lab. Plus a new animated city wallpaper and where this is all heading.
tags: [desk yeti, ice box, theming, fun, roadmap]
---
Somewhere along the way the lab stopped being "a server and some laptops" and became a team, with names, jobs and a bit of personality. I'm enjoying the playful side of this as much as the technical side, and I want this site to show both.

## The machines
- **Chi** (**C**entral **H**ome **I**ntelligence) is the Proxmox box, the heart of the lab. DNS, Home Assistant, Docker, backups and the media server all run there.
- **Gordon** ("the Commish") is my main laptop. In normal mode he's my daily driver, and one click puts him in [ops mode](../two-modes-one-laptop/) as a workbench for security study.
- **Alfred** is the old Chromebook that became my [control center away from home](../control-center-in-a-chromebook/). Every butler should be small, quiet and always on.
- **Dark-Library** is the NAS. It keeps the media, the [offline library](../../projects/offline-library/) and every backup.
- **Bane** is the Raspberry Pi 4, named because it has been a pain. It runs the main DNS server ([Pi-hole with unbound](../../projects/dns/)) and the ICE BOX screen.

## The yetis
- **[Hugo](../../projects/ice-box/)** looks after the household. When the internet or the power goes out, he walks everyone through what to do on the ICE BOX screen.
- **[Bruce](../../projects/desk-yeti/)** is Hugo's dark little brother. He lives on my desktop, watches the machine and the lab, and tells me when something breaks.
- **Dark Night** is Bruce's alter ego, in a raven suit with an owl-faced helm and a war hammer. He shows up in ops mode.

## The quiet watchers
Behind the characters are a few helpers I built with Claude Code. They're all **read-only**: they look, explain and recommend, and they never change anything themselves.
- A **morning briefing** that tells me how the lab is doing.
- A **triage helper** for when something is broken or slow. It finds the most likely cause, with evidence, and suggests a fix.
- An **exposure watch** that checks nothing private ended up public after I publish to GitHub or this site.
- A **GitHub watcher** that checks the public ICE BOX repo for new issues and pull requests.

## New this week: the homelab city
My desktop wallpaper is now a whole city built out of my lab: PVE, TrueNAS, the Pi, a Pi-hole/Docker/Home Assistant tower, Tailscale, the firewall, ICE BOX frozen in the corner, and the USB worm locked in a container. I animated it with a short Python script: searchlights sweep the sky, tower lights blink, pulses run along the circuit-board roads, and the neon signs breathe.

Dark Night used to stand on a rooftop on the left, where my gauge panel covered him. So he got promoted: he now flies over the city, keeping watch over the other yetis down on the board.

<figure class="shot"><img src="../../img/homelab-city.jpg" alt="An animated neon city made of homelab parts: PVE and TrueNAS towers, a Pi-hole and Home Assistant tower, ICE BOX frozen in the corner, Dark Night flying overhead and Bruce and Hugo on a circuit-board street" loading="lazy" width="1366" height="768"><figcaption>One frame of the animated wallpaper. Dark Night flies over the city while Hugo and Bruce walk the circuit board below.</figcaption></figure>

Before the city, the lock screen was **Night Patrol**: Bruce and Hugo crossing a rainy street while Dark Night watches from a rooftop. I rendered it with Blender and Python, all free tools. It follows the laptop's mode too, cyan in normal mode and red in ops mode.

<figure class="shot"><img src="../../img/night-patrol-normal.jpg" alt="A rainy neon street at night: Bruce and Hugo on a crosswalk, Dark Night on a rooftop in front of a glowing moon, searchlights in the clouds" loading="lazy" width="1366" height="768"><figcaption>Night Patrol, normal mode.</figcaption></figure>

<figure class="shot"><img src="../../img/night-patrol-ops.jpg" alt="The same Night Patrol street in ops-mode colours" loading="lazy" width="1366" height="768"><figcaption>Night Patrol, ops mode.</figcaption></figure>

## Where this is heading
I've had some time to think about direction. Besides the lab, I'm the pastor of a small church, and I don't want those two parts of my life kept apart.

ICE BOX showed me what a friendly helper can do for people who aren't technical. I'd like it to become the first in a **line of help tools**. One I already have in mind is a **Bible app with Hugo**: the King James Version, with Hugo as a gentle guide, for youth and adults alike.

I'm not starting on it yet. The lab still comes first. But it's on the roadmap now, and I'll write about it here when it begins.

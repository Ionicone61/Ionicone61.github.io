---
title: Bruce, the desk yeti
kind: Desktop assistant
status: building
order: 12
image: img/desk-yeti-moods.png
summary: Hugo's dark little brother lives on the Linux desktop, watches the machine and the lab, and helps people learn Linux. A work in progress, built in the open.
tags: [Python, GTK, Cairo, KDE Plasma, XFCE, Ollama, Claude Code, open source]
links: [Code on GitHub|https://github.com/Ionicone61/desk-yeti], [Ideas and questions|https://github.com/Ionicone61/desk-yeti/discussions]
---
[Hugo](../ice-box/) walks my household through emergencies on the ICE BOX screen. My laptop is a different job: it's my **homelab control center when I'm away from home**, so I wanted a helper for **me**. Meet **Bruce**, Hugo's sibling, drawn from the same shapes but in the dark cyan HUD style the rest of my desktop uses.

> **A work in progress.** Bruce grows one release at a time, and the direction is shaped by the people using him. He's now aimed at people **learning Linux**: see [Bruce, built in the open](../../journey/bruce-in-the-open/) for where he is, where he might go, and the research behind it. Ideas welcome in [Discussions](https://github.com/Ionicone61/desk-yeti/discussions).

**Latest (on main, not yet released):** Bruce runs to his cave when the desktop mode changes, so his suit swap takes seconds, not minutes. It also fixes a v0.4.0 bug where saving Settings slowed him to a crawl ([how that was found](../../journey/the-disk-that-failed-its-first-check/#also-this-weekend)).

**Easy for beginners (v0.4.0).** A **Settings window** replaces config-file editing, and **Ask Bruce can run on a free AI on your own computer** ([Ollama](https://ollama.com) or another local server), so nobody needs a paid plan. Claude Code is still an option; my own Bruce uses it.

Every Bruce has an alter ego. His is **Dark Night**. When you switch into **ops mode**, the desktop changes look (muted military red by default, with a Kali-style terminal prompt). Bruce walks into his cave, and Dark Night steps out: a raven suit, an owl-faced winged helm and a war hammer. Ask Bruce about him and he'll deny everything.

![Everyday mode with Bruce, ops mode with Dark Night](img/desk-yeti-ops-mode.jpg)

**Now on KDE too.** Since [v0.2.0](https://github.com/Ionicone61/desk-yeti/releases/tag/v0.2.0), ops mode switches a KDE Plasma desktop as well as XFCE: the accent colour, the wallpaper (even a video wallpaper), Konsole and the prompt, all put back exactly when you switch out. And it doesn't have to be red: pick any ops colour and Dark Night follows it. On my main KDE laptop, ops mode is a **green dev-ops HUD**: green video wallpaper, green gauges, green Dark Night.

**Ops mode is for learning.** By default, ops mode is a study session: Dark Night becomes a patient **Linux coach**. Two other example setups come with it: **opsec** (night-watch red, a defensive-security study partner for your own machines) and **dev ops HUD** (green, my own laptop's setup).

**Your alter ego, your way.** Since [v0.3.0](https://github.com/Ionicone61/desk-yeti/releases/tag/v0.3.0), you choose what the alter ego does in ops mode: a Linux coach (the default since v0.4.0), a security watchdog, a dev ops partner, a sysadmin, a research partner, a focus guardian, or your own description. You can rename him too. v0.3.0 also fixes the Ask box on KDE ([the story and the fix](../../journey/bruce-wouldnt-listen/)).

![Bruce's moods: happy, thinking, alert, asleep, giggling, worried and surprised](img/desk-yeti-moods.png)

## What he does
- **Lives on the desktop**, above the wallpaper and below my windows. He breathes, blinks, follows the mouse with his eyes and falls asleep when I'm away.
- **Roams** along the bottom of the screen doing small random things: a stroll, a look around, a wave, a stretch.
- **Has a cave.** If I haven't used him for 20 minutes, he walks to his cave door, steps inside, and the door closes and vanishes. A cave-door button on my taskbar **knocks**, and out he comes.
- **Click him** for a menu: Ask Bruce, terminal, files, task manager, system check, the Homepage dashboard, Tailscale, screenshot, lock screen and settings.
- **Watches the laptop and the lab**: CPU, memory, temperature, battery, disk, network, Proxmox guests, every service on my Homepage dashboard, and Tailscale.
- **Speaks up only when it matters.** He comes out of the cave if he has to, hops in front of my windows, glows amber or red, and offers the right button to fix it.
- **Ask Bruce**: type a question into his bubble. Answers come from a free local AI (Ollama) or from Claude, whichever you pick in Settings. It can't run commands or touch files.
- **No voice**, in or out. On purpose.

![Bruce stepping into his cave and the door closing behind him](img/desk-yeti-cave.jpg)

![An alert bubble: Plex is down, with an Open Homelab button](img/desk-yeti-alert.jpg)

## How it's built
A small Python app with no extra dependencies: GTK 3 for the windows and Cairo for drawing. Bruce is vector drawing ported shape-for-shape from Hugo's SVG, so he stays crisp at any size. The homelab data comes from the same small fetcher that feeds my desktop gauges: it reads Proxmox through my Homepage dashboard, so no Proxmox passwords live on the laptop. Ask Bruce talks to a local Ollama (or any OpenAI-compatible server) over plain HTTP, or runs Claude Code in headless mode with web search allowed and everything else switched off. While he's in his cave he doesn't draw anything at all, so he costs nothing.

## What I learned
- **A helper should earn its interruptions.** He waits for a problem to last (30 seconds of maxed CPU, two failed checks in a row) before he says anything.
- **Reuse the character, change the job.** Same yeti, different audience: Hugo is calm and plain-spoken for the household, Bruce is for me.
- **Give the AI the smallest toolbox that works.** Web search yes; shell and files no.
- **Check who you're building for.** A paid AI and a JSON config file were fine for me, but not for a beginner. A free local option and a settings window opened Bruce up to everyone.
- **Let the pet go away.** The cave makes him feel alive, and it keeps an old laptop fast.

## Credits
The Clippy-style helper idea comes from **TalkingSasquach** and [SquachWatch](https://github.com/skizzophrenic/SquachWatch-CYD), same as Hugo.

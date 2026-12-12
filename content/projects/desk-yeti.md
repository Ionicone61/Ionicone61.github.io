---
title: Bruce, the desk yeti
kind: Desktop assistant
status: live
order: 12
image: img/desk-yeti-moods.png
summary: Hugo's dark little brother lives on my laptop's desktop, watches the machine and the lab, and retreats to his cave when I don't need him.
tags: [Python, GTK, Cairo, KDE Plasma, XFCE, Claude Code, Tailscale, open source]
links: [Code on GitHub|https://github.com/Ionicone61/desk-yeti]
---
[Hugo](../ice-box/) walks my household through emergencies on the ICE BOX screen. My laptop is a different job: it's my **homelab control center when I'm away from home**, so I wanted a helper for **me**. Meet **Bruce**, Hugo's sibling, drawn from the same shapes but in the dark cyan HUD style the rest of my desktop uses.

Every Bruce has an alter ego. His is **Dark Night**. When I switch the laptop into **ops mode**, the whole desktop goes dark and turns a muted military red, with a Kali-style terminal prompt. Bruce walks into his cave, and Dark Night steps out: a raven suit, an owl-faced winged helm and a war hammer. Ask Bruce about him and he'll deny everything.

![Everyday mode with Bruce, ops mode with Dark Night](img/desk-yeti-ops-mode.jpg)

**Now on KDE too.** Since [v0.2.0](https://github.com/Ionicone61/desk-yeti/releases/tag/v0.2.0), ops mode switches a KDE Plasma desktop as well as XFCE: the accent colour, the wallpaper (even a video wallpaper), Konsole and the prompt, all put back exactly when you switch out. And it doesn't have to be red: pick any ops colour and Dark Night follows it. On my main KDE laptop, ops mode is a **green dev-ops HUD**: green video wallpaper, green gauges, green Dark Night.

**Your alter ego, your way.** Since [v0.3.0](https://github.com/Ionicone61/desk-yeti/releases/tag/v0.3.0), you choose what the alter ego does in ops mode: a security watchdog (the default), a dev ops partner, a sysadmin, a research partner, a focus guardian, or your own description. You can rename him too. v0.3.0 also fixes the Ask box on KDE ([the story and the fix](../../journey/bruce-wouldnt-listen/)).

![Bruce's moods: happy, thinking, alert, asleep, giggling, worried and surprised](img/desk-yeti-moods.png)

## What he does
- **Lives on the desktop**, above the wallpaper and below my windows. He breathes, blinks, follows the mouse with his eyes and falls asleep when I'm away.
- **Roams** along the bottom of the screen doing small random things: a stroll, a look around, a wave, a stretch.
- **Has a cave.** If I haven't used him for 20 minutes, he walks to his cave door, steps inside, and the door closes and vanishes. A cave-door button on my taskbar **knocks**, and out he comes.
- **Click him** for a menu: Ask Bruce, terminal, files, task manager, system check, the Homepage dashboard, Tailscale, screenshot, lock screen and settings.
- **Watches the laptop and the lab**: CPU, memory, temperature, battery, disk, network, Proxmox guests, every service on my Homepage dashboard, and Tailscale.
- **Speaks up only when it matters.** He comes out of the cave if he has to, hops in front of my windows, glows amber or red, and offers the right button to fix it.
- **Ask Bruce**: type a question into his bubble and Claude answers, searching the web if needed. It can't run commands or touch files.
- **No voice**, in or out. On purpose.

![Bruce stepping into his cave and the door closing behind him](img/desk-yeti-cave.jpg)

![An alert bubble: Plex is down, with an Open Homelab button](img/desk-yeti-alert.jpg)

## How it's built
A small Python app with no extra dependencies: GTK 3 for the windows and Cairo for drawing. Bruce is vector drawing ported shape-for-shape from Hugo's SVG, so he stays crisp at any size. The homelab data comes from the same small fetcher that feeds my desktop gauges: it reads Proxmox through my Homepage dashboard, so no Proxmox passwords live on the laptop. Ask Bruce runs Claude Code in headless mode, with web search allowed and everything else switched off. While he's in his cave he doesn't draw anything at all, so he costs nothing.

## What I learned
- **A helper should earn its interruptions.** He waits for a problem to last (30 seconds of maxed CPU, two failed checks in a row) before he says anything.
- **Reuse the character, change the job.** Same yeti, different audience: Hugo is calm and plain-spoken for the household, Bruce is for me.
- **Give the AI the smallest toolbox that works.** Web search yes; shell and files no.
- **Let the pet go away.** The cave makes him feel alive, and it keeps an old laptop fast.

## Credits
The Clippy-style helper idea comes from **TalkingSasquach** and [SquachWatch](https://github.com/skizzophrenic/SquachWatch-CYD), same as Hugo.

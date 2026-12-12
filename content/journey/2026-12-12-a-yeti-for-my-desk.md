---
title: Bruce moves in (and gets a cave)
date: 2026-12-12
summary: My away-from-home laptop got Bruce, a dark little yeti who watches the machine and the lab, roams the desktop, and retreats to his cave when I don't need him.
tags: [desk yeti, desktop, claude code, tailscale]
---
I set up a second laptop as my **homelab control center for when I'm away**: Tailscale, desktop gauges for the laptop and the lab, and an animated wallpaper to match the cyan HUD look. Then I wanted a yeti on it. Not ICE BOX's yeti (now named **Hugo**), who is for the household on a bad day, but a helper for **me**.

## What I asked for
A dark version of Hugo who lives on the desktop, reacts to problems, has a click menu (terminal, files and so on), can answer questions through Claude, works as a task manager and system monitor, and is interactive like a pet. Clippy, basically, but with no voice and no voice control.

## Naming him
Hugo is the ICE BOX yeti. The desktop one is **Bruce**, and like every Bruce he has an alter ego: **Dark Night**. I didn't want a bat, so his disguise is a **raven**, with an owl-faced mask shaped like a winged Norse helm and a war hammer. He takes over in **ops mode**: one taskbar button turns the whole desktop dark and military red, gives the terminal a Kali-style prompt, and sends Bruce into his cave so Dark Night can come out. Bruce, of course, denies all knowledge of him.

## How it came together
- **Same yeti, new palette.** Hugo is drawn in code, not as a picture, so his exact shapes could be ported over and recoloured: charcoal fur, glowing cyan horns and outline, and a little light on his belly that pulses as he breathes.
- **He lives *between* the wallpaper and my windows.** Most of the time he's part of the desktop, wandering along the bottom of the screen.
- **He has a cave.** After 20 minutes without being used, he walks to a rocky doorway, steps in, and the door closes and disappears. A little cave-door button on my taskbar knocks, and out he comes. Inside the cave he draws nothing, so he costs nothing on an old laptop.
- **Patience is a feature.** One CPU spike doesn't count. Thirty seconds of maxed CPU, or a service failing two checks in a row, does. If he's in the cave when that happens, he comes out on his own.
- **Ask Bruce** runs Claude Code in the background with only web search allowed. The first real question was about Tailscale's latest version, and he found the answer with sources.

![Bruce stepping into his cave and the door closing behind him](../../img/desk-yeti-cave.png)

## Testing without breaking anything
I didn't want to max out the CPU, or wait 20 minutes, just to see things happen. So the tests faked a problem inside Bruce only, and sent him to the cave on command. Same idea as the ICE BOX drill test: **test the thing you changed.**

## Lessons
- **A helper should earn its interruptions.**
- **Reuse the character, change the job.**
- **Smallest toolbox that works.** The AI gets web search, not my shell.
- **Let the pet go away.** The cave makes him feel alive.

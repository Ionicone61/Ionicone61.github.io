---
title: Linux help: start here
summary: Never used Linux? Good. This is a calm, step-by-step guide to trying it, picking a version, and installing it, without risking the computer you rely on.
---
Linux runs most of my homelab: the servers, the Raspberry Pi, even my laptop. Getting started felt like a big step, but it turned out to be one of the easier things I've learned, and it opens the door to everything else on this site.

If you've never touched Linux or the inside of a computer before, these pages are for you.

> [!NOTE]
> **You can try Linux without changing anything on your computer.** It runs straight from a USB stick, and when you unplug it and restart, your computer is exactly as it was. Start there, and only install it when you like what you see.

## The path
1. **[Pick a distro](../linux-pick-a-distro/):** Linux comes in "flavors" called distributions. Here are the stable, beginner-friendly ones, and which to skip for now.
2. **[Make a USB stick and try it](../linux-try-it/):** put Linux on a USB stick, boot from it, and test your Wi-Fi, sound and screen.
3. **[Install it your way](../linux-install/):** in a virtual machine, on a USB drive you carry around, next to Windows (dual boot), or as the only system (bare metal).
4. **[After you install](../linux-after-install/):** updates, drivers, safety snapshots, and a tiny cheat sheet for the terminal.

**Got a Raspberry Pi?** It has its own guide: **[Raspberry Pi help](../linux-raspberry-pi/)**, covering which model, what to buy, setup with Raspberry Pi Imager, first projects, and the best docs and wikis.

## Which install is right for me?

| I want to… | Start with | Risk to my current setup |
|---|---|---|
| Just look around | [Live USB](../linux-try-it/) | **None**, nothing is installed |
| Practice without touching my PC | [Virtual machine](../linux-install/#virtual-machine-the-safest-practice) | **None** |
| Carry my own Linux on a stick | [Thumb drive OS](../linux-install/#thumb-drive-os) | **None** to low |
| Keep Windows **and** use Linux | [Dual boot](../linux-install/#dual-boot-windows-and-linux) | **Medium**, back up first |
| Use an old or spare computer | [Bare metal](../linux-install/#bare-metal-linux-only) | Erases that computer |
| Build a home server | [Bare metal](../linux-install/#bare-metal-linux-only) with a [server distro](../linux-pick-a-distro/#for-a-home-server) | Erases that computer |
| Learn on a tiny, cheap computer | [Raspberry Pi](../linux-raspberry-pi/) | **None**, it's its own computer |

## Before you start
- **A USB stick, 8 GB or bigger.** It will be erased.
- **A backup of anything important** before any real install. Photos and documents on an external drive or cloud. This is the one rule that matters.
- **An hour, and some patience.** Nothing here is hard, but the first time is new.
- **A second device** (a phone is fine) to read these steps while your computer is restarting.

## You won't break it
The scariest part is the first restart from a USB stick. But a computer is very hard to damage this way: the worst case for almost every mistake is "reinstall and try again", and with a backup, that's just an afternoon. Everyone who uses Linux today was once exactly where you are.

---
title: More power, less noise: a GPU for Chi and a new cooler for Dark-Library
date: 2026-12-17
summary: Chi got a real graphics card and a better power supply, and Dark-Library got a new cooler after its fan died. Both boxes were torn down and cleaned, and the lab is quieter with more power. Local AI now runs on the GPU, and I put it to the test.
tags: [hardware, homelab, proxmox, nas, local ai]
---
This one is pure hardware, the part of the lab I'm most at home with. Two of the [home defense team](../meet-the-home-defense-team/) got upgrades this week, and both came out quieter and cooler than they went in.

## Chi gets a GPU
Chi, my Proxmox box, is an older Ryzen 3 3200G build. Its graphics card was a GT 740, fine for showing a console and not much else. It now has an **RX 5700 XT**.

A few things came along with it:
- **A new power supply.** The old 450 W Insignia came out and an **EVGA 500 W Bronze** went in. A 5700 XT is a hungry card, and I wanted a better-quality supply behind it.
- **The Wi-Fi card came out.** Chi only uses Ethernet, so the card was just one more thing in the case.
- **A good cleaning** while everything was open.

> [!TIP]
> I tested the card in the NAS first, before it went into Chi. Swapping a card into a second machine is a quick way to know it works before you start changing the box you depend on.

One thing to keep an eye on: the card has two power plugs, and both run off a single cable from the PSU. It works, but I'm watching the temperatures. So far it idles around 30 °C with the fan running quietly.

## Why a GPU in a server?
Local AI. The [off-grid plan](../../projects/offgrid/) has always included an assistant that runs at home with no cloud at all. With the new card, Chi now runs **Llama 3.1 8B on the GPU** through Ollama, with Open WebUI as a chat page on the home network. It uses Vulkan, so the AMD card works without any special drivers.

### Putting it to the test
I had Claude run a few test questions (one was "how do I keep a home warm during a winter power outage?") and watch the card while it answered:

| What | Result |
|---|---|
| Where the model runs | 100% on the GPU |
| Writing speed | about 57 tokens a second, so a 700-word answer takes about 15 seconds |
| Reading the question | about 258 tokens a second |
| GPU busy | 91–98% while answering |
| Power draw | about 140 W working, 8 W idle |
| Hottest point on the chip | 61 °C at peak (its limit is 110 °C), back to the low 40s right after |

So the worry about the shared power cable can relax a little: at about 145 W the card is well within what the 500 W supply can give. These were short bursts, so I'll keep watching it under longer use.

The test also turned up one real problem: the **first** question took about a minute and a half. Ollama unloads the model after five minutes of quiet, and loading it again from Chi's old hard drive is slow. The fix cost nothing: Ollama now keeps the model in the card's memory all the time, and loads it by itself when the container starts. Keeping it loaded uses no extra power at idle. Now the first answer starts in a quarter of a second.

> [!TIP]
> If your local AI is slow only on the first question, it's probably loading the model from disk. Check whether it's unloading the model between questions before you buy a faster drive.

That ticks off the **Local AI on the new GPU** milestone on my [homelab roadmap](../../homelab/). Next is teaching it to answer from the [offline library](../../projects/offline-library/).

It also means the GPU arrived ahead of schedule. In the [Lab v2 plan](../../projects/lab-v2/) a GPU was something for the new host "later". It turns out the old Ryzen box can carry one just fine for now.

## Dark-Library's fan dies
Then the NAS's stock CPU fan died. Rather than buy a new one, I went to the parts pile: an **AMD A10 cooler** from an old board. AMD and Intel coolers don't mount the same way, so I moved the A10 board's backplate over to make it fit the Intel board. That kind of fix is half the fun of an old-parts lab.

The box got torn down and cleaned while it was apart. Now the CPU idles around 29 °C, the drives sit between 27 and 35 °C, and the storage pools are healthy.

## Then the updates
With the hardware done, I ran an update round across the lab: the NAS, Chi and the containers and VMs on it, Bane (the Pi), and my laptop Gordon. Everything came back up after the reboots.

## What I learned
- **Test parts in a second machine first.** It takes ten minutes and saves a lot of guessing.
- **Old parts aren't junk.** A cooler from a retired board saved the NAS.
- **Check temperatures after any hardware change.** A dead fan is quiet, and that's the problem.
- **Clean while it's open.** Both boxes run quieter now, and some of that is just less dust.

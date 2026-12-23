---
title: One step closer to off-grid: radios, GPS and maps with no internet
date: 2026-12-22
summary: Two phones can now message each other with no cell service, and the old Chromebook knows where it is on a street map that lives on its own drive. The off-grid goal is starting to feel real.
tags: [off-grid, meshtastic, gps, maps, robin]
---
The [big goal](../../projects/offgrid/) has always been a lab that still helps when the grid and the internet don't. Most of that work has been at home. This week it learned to travel.

## Messages without a cell tower
[Robin](../../projects/robin/), my pocket emergency helper, is now installed on two phones, each paired with its own small Meshtastic radio. Check-ins, chat and SOS go from phone to phone with no cell service and no internet.

Robin is also **open source** now. It's a work in progress, and it doesn't replace 911. If you have a pair of radios, I'd love to hear how it does: [open Robin](https://ionicone61.github.io/robin-pocket/), read [the code](https://github.com/Ionicone61/robin-pocket), or join [the discussions](https://github.com/Ionicone61/robin-pocket/discussions).

## Alfred learns where he is
Alfred is the [old Chromebook](../../projects/control-laptop/) that goes where I go. He had no GPS, so I gave him one from the parts pile:

- **The GPS** is a small ATGM336H module that was sitting on another gadget.
- **The go-between** is a little ESP32 display board with a damaged screen. I couldn't find a USB adapter, so the broken board got a new job: it listens to the GPS and passes everything along over USB.
- **On the laptop,** `gpsd` shares the position with anything that needs it, and a new panel on the desktop shows the fix, satellites and accuracy.

I used it all day without a problem. It also comes back by itself after a restart or a closed lid. The restart took some work: at boot, `gpsd` started before the USB board was ready, gave up, and never tried again. Now plugging in the board wakes it up.

> [!TIP]
> A board with a dead screen is still a working computer. Mine is a USB adapter now. Back up its old firmware before you flash it, so you can change your mind.

## A street map that needs no internet
With a position to show, Alfred needed a map. It's built from [OpenStreetMap](https://www.openstreetmap.org/copyright) data, using MapLibre to draw it and a PMTiles file to hold it. My whole state, down to street level, is **one file of about 245 MB**.

Would a 2-core Celeron with 4 GB of memory cope? I tested it with the internet off:

| What | Result |
|---|---|
| Opening the map | 8 to 10 seconds |
| Moving around | about 30 frames a second |
| Memory the map uses | about 400 MB |
| Memory still free | 2.4 GB |

Not bad for a retired Chromebook. The map only talks to the laptop itself, and it never saves where I've been.

## What's still missing
- **Alfred needs his own radio.** The one he borrowed is now paired with a phone. When he has one, the plan is to show the family's radios on the map.
- **A locked phone may not sound an SOS alarm.** For now the radio's own buzzer covers that.
- **Real range tests,** well away from the house.
- **Power.** A laptop and radios still need charging, so solar is a big piece of what's left.

## What I learned
- **Use the parts you have.** The GPS and the board both came from the drawer.
- **Test it with the internet off.** "Offline" isn't true until you've pulled the plug.
- **Restart it before you trust it.** Working now and working after a reboot are two different things.

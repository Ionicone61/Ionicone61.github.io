---
title: The broken screen gets a second job
date: 2026-12-23
order: 20
summary: The damaged display board that feeds GPS to my travel laptop now shows its own status on the part of the screen that still works, and beeps when it gets or loses a fix.
tags: [gps, esp32, hardware, off-grid]
---
[Last time](../one-step-closer-to-off-grid/), a little ESP32 display board with a damaged screen became the go-between for Alfred's GPS. It listens to the GPS module and passes everything to the [laptop](../../projects/control-laptop/) over USB. It worked, but with the screen dark, the board itself couldn't tell me whether it had a fix.

It turns out only the top 40% of the screen is bad. The rest works fine, so now it has something to show.

<figure class="shot"><img src="../../img/gps-bridge.jpg" alt="The display board: a band of blue and white lines across the damaged top of the screen, and below it clear yellow text reading 3D fix, 7 satellites, accuracy 303 m, time 6:57 PM, speed 0 mph, GPS data OK" loading="lazy" width="560" height="802"><figcaption>The damaged band on top, and the new status screen below it. This was an early fix, with only 7 satellites, so the accuracy is still poor.</figcaption></figure>

## What it does now
- **The screen** shows the fix, satellites, accuracy, time, speed, and whether GPS data is arriving. It never shows where I am, so anyone can glance at it.
- **The light on the back** is green for a fix, and red for no fix or no data.
- **A small speaker** beeps when something changes: three rising beeps for a fix, two low ones when it's been gone for 10 seconds, and one long low one if the GPS data stops.
- **One button** turns off the screen, light and sound together.

It still does its first job the same way, so nothing had to change on the laptop.

## What fought back
- **The screen wouldn't identify itself.** Its ID came back garbled, so the display type (ST7789) had to be set by hand.
- **The backlight stayed dark** with the graphics library's dimming control. Plain on and off works.
- **Checking the GPS on two pins** silenced it. Switching from one pin to the other cut off the data until a reset.

## Did the extras hurt the GPS?
That was the real question, because a nice screen isn't worth a bad position.

| Test | Result |
|---|---|
| GPS messages lost or damaged while the sounds played | none |
| Back on Alfred, five minutes of positions | 300 out of 300, one every second |
| After a short sleep with the lid closed | 3D fix was back at the next check, about a minute later |
| Satellites on the screen and on the laptop | both said 15 |

One loose end: the fix dropped out for at least a minute during early testing, and I don't know why. It hasn't happened on Alfred. I also haven't tested a long sleep, or measured how much battery the screen uses.

## What I learned
- **Find out how broken it is.** I had written off the whole screen, and more than half of it was fine.
- **Do the main job first.** Every extra had to prove it didn't cost any GPS data.
- **Sound beats a screen when you're busy.** I don't have to look at it to know the fix is gone.

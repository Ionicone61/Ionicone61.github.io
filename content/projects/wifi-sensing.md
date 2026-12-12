---
title: Wi-Fi motion sensing
kind: Experiment
status: building
order: 7
image: img/wifi.svg
summary: Using an ESP32's Wi-Fi signal data (CSI) to detect motion in a room, with no camera and no motion sensor, feeding Home Assistant.
tags: [ESP32, ESPHome, Home Assistant, experiment]
---
Wi-Fi signals bounce off people. An ESP32 can measure tiny changes in its own Wi-Fi channel (called **CSI**, channel state information), and software can turn that into "someone is moving in this room".

## What I'm trying
- **ESPectre** on a spare ESP32 dev board, reporting motion to Home Assistant.
- No camera, no PIR sensor, just the Wi-Fi that's already there.

<figure class="shot"><img src="../../img/espectre-walk.svg" alt="Chart of the movement score over about six minutes: flat near zero, then a 78-second burst of spikes up to 1 while motion is detected, then flat again" loading="lazy" width="760" height="310"><figcaption>Real data from my sensor: someone walks through the living room. The empty room sits near 0.</figcaption></figure>

## It runs the living room lights
The first real job for the sensor: **walking into the living room turns the lights on**, and it works as intended.
- **Early morning:** motion brings up bright, cool-white light, for getting ready.
- **Evening:** motion brings up the lamps, warm and dimmed, for relaxing.
- **Overnight:** motion does nothing, so a late trip through the room doesn't light up the house.
- **Lights off on a schedule:** the morning lights go off once the morning is over, and the lamps go off at bedtime.
- **Weekdays only.** On weekends we just control the lights ourselves from the bulbs' app.

Getting there took some tuning:
- **The sensor was too twitchy at first.** I raised how long motion has to last before it counts (about 2 seconds became about 4), and added sliders in Home Assistant so I can adjust it without reflashing the board.
- **Cheap smart bulbs have quirks.** Mine ignore brightness if it's sent in the same command as color temperature, so the automation sends color first, then brightness, as separate steps. Their "make it a bit brighter" option barely works, so it always sets an exact brightness.

> [!NOTE]
> This is **motion**, not presence. If you sit perfectly still on the couch, the sensor can't tell you're there. That's fine for "turn the lights on when I walk in", but "turn them off when the room is empty" needs a hold timer on top. That's next.

## Status
Started in December 2026. It's still an experiment while I learn how placement, tuning and room size change the results, but the light automation is in daily use. Updates will go in the [journey log](../../journey/).

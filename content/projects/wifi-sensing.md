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

## Status
Started in December 2026. It's still an experiment while I learn how placement, tuning and room size change the results. Updates will go in the [journey log](../../journey/).

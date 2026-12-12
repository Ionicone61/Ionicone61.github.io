---
title: Meshtastic messaging
kind: Off-grid comms
status: planned
order: 8
image: img/mesh.svg
summary: Small LoRa radios for sending text messages with no cell service and no internet, linked into Home Assistant and eventually ICE BOX.
tags: [Meshtastic, LoRa, Home Assistant, off-grid]
---
When phones and the internet are both down, how does the household send "I'm OK"? **Meshtastic** turns small, cheap LoRa radios into an off-grid text network.

## The plan
- Set up a pair of compact trackers for messaging.
- Connect them to Home Assistant (the integration is already installed).
- Let ICE BOX's **Message** button fall back to the mesh when nothing else works.

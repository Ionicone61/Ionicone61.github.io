---
title: Meshtastic messaging
kind: Off-grid comms
status: building
order: 8
image: img/mesh.svg
summary: Small LoRa radios for sending text messages with no cell service and no internet, linked into Home Assistant and eventually ICE BOX.
tags: [Meshtastic, LoRa, Home Assistant, off-grid]
---
When phones and the internet are both down, how does the household send "I'm OK"? **Meshtastic** turns small, cheap LoRa radios into an off-grid text network.

> [!NOTE]
> **In progress.** The two trackers are set up, and [Robin](../robin/), my pocket emergency helper, now talks to them over Bluetooth: check-ins, chat, finding each other, and an SOS that repeats until the other radio confirms. Real-world range testing is next.

## The plan
- **Done:** a pair of compact trackers, set up and paired with [Robin](../robin/).
- Connect them to Home Assistant (the integration is already installed).
- Let ICE BOX's **Message** button fall back to the mesh when nothing else works.

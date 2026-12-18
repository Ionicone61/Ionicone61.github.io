---
title: Robin, the pocket emergency helper
kind: Phone app + off-grid radio
status: building
order: 9
image: img/robin.png
summary: ICE BOX for your pocket. A friendly helper on the phone for when something goes wrong away from home, and it talks to Meshtastic radios so it still works with no cell service.
tags: [Meshtastic, LoRa, offline-first, emergency, web app, work in progress]
---
> [!NOTE]
> **A work in progress.** Robin is in testing with my household right now, so there's no public demo or code yet. When it's ready, a public version will ship with sample details and generic pictures, fully working, so anyone can make it their own.

[ICE BOX](../ice-box/) is the emergency screen at home. **Robin** is the one that comes with you. He's Hugo and Bruce's little brother: an original feathered yeti cub, small and quick, a little goofy, and always there to help no matter where you are.

## The idea
Off-grid radio apps are great but daunting if you've never used one. Robin fills the same gap ICE BOX does: **simple for anyone on a bad day, with the depth a power user wants underneath.** Robin is the face of the app and the pop-up helper that explains each screen the first time you see it.

## What works so far
- **Hold for SOS.** A 3-second hold starts a slow screen flash, vibration, an optional flashlight blink and siren, and a ready-to-send text with your location.
- **Mark this spot / Lead me back.** An arrow and a distance back to where you parked or camped.
- **Power tools.** A live GPS dashboard, track recording with GPX export, and a photo cleaner that strips the location out of pictures before you share them.
- **Meshtastic over Bluetooth.** Robin talks to a [Meshtastic](../meshtastic/) radio straight from the phone's browser. There's no extra app and no internet:
  - one-tap check-ins (*I'm OK*, *On my way*, *Need help*)
  - a simple chat with delivery ticks
  - "find them": an arrow to the other radio's last position
  - an SOS that repeats over the radio until the other side confirms, and sets off a full-screen alarm on their phone

Everything stays on the phone. Nothing is uploaded.

## Built with AI, tested like it matters
I designed Robin with Claude Code as my co-pilot. Because it's an emergency tool, every piece gets a test that fails first: over a hundred logic tests, plus a fake radio that speaks the real Meshtastic protocol, so the whole radio flow is checked before it ever touches real hardware. A fresh reviewer then went over the whole build looking for the ways an SOS could get lost or misreported, and those got fixed first.

## What's next
- Phone testing with two real radios, out where cell signal gives up.
- An offline version with maps and a field guide.
- The public release.

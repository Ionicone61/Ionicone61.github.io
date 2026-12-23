---
title: Robin, the pocket emergency helper
kind: Phone app + off-grid radio
status: building
links: [Open Robin|https://ionicone61.github.io/robin-pocket/, Code on GitHub|https://github.com/Ionicone61/robin-pocket, Discussions|https://github.com/Ionicone61/robin-pocket/discussions]
order: 9
image: img/robin.png
summary: ICE BOX for your pocket. A friendly helper on the phone for when something goes wrong away from home, and it talks to Meshtastic radios so it still works with no cell service.
tags: [Meshtastic, LoRa, offline-first, emergency, web app, work in progress]
---
> [!NOTE]
> **A work in progress, now open source.** [The code is on GitHub](https://github.com/Ionicone61/robin-pocket), with no personal details in it: you type in your own, and they stay on your phone. My household is the only one that has tried it so far. Questions, ideas and test results are welcome in [Discussions](https://github.com/Ionicone61/robin-pocket/discussions).

> [!WARNING]
> **Robin doesn't replace 911.** SOS over the radio is experimental and may not get through. Test it with your own people before you count on it.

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
  - an SOS that repeats over the radio until someone answers, and sets off a full-screen alarm on their phone when Robin is open
- **Your own details.** A short setup for your medical card, contacts and safe places. Skip what you like, and save a backup for your next phone.
- **Opens with no signal.** Once it's installed, Robin runs from the phone itself.

Everything stays on the phone. Nothing is uploaded.

## Built with AI, tested like it matters
I designed Robin with Claude Code as my co-pilot. Because it's an emergency tool, every piece gets a test that fails first: over a hundred logic tests, plus a fake radio that speaks the real Meshtastic protocol, so the whole radio flow is checked before it ever touches real hardware. A fresh reviewer then went over the whole build looking for the ways an SOS could get lost or misreported, and those got fixed first.

## What the first real radios taught us
Robin now runs on two phones with two radios, and check-ins, chat and SOS work between them. Testing with them turned up two things the fake radio hadn't shown:
- **The radio drops messages sent too close together.** Robin now spaces them out and retries quickly.
- **A locked phone may not sound the alarm** until Robin is opened, because Android puts apps to sleep. For now the radio's own buzzer covers that, so we keep the radio with us.

## Try it
Open [Robin](https://ionicone61.github.io/robin-pocket/) in Chrome, then ⋮ → **Add to Home screen** → **Install**. After that it opens with no signal.

## What you need
Any recent phone for the cards, checklists and GPS tools. For the radio: Chrome on Android and a Meshtastic radio. It's made for the United States.

## What's next
- Range testing, out where cell signal gives up.
- A better answer for locked phones.
- Offline maps and a field guide.

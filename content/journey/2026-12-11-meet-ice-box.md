---
title: Meet ICE BOX (and Hugo)
date: 2026-12-11
order: 3
summary: I built a homelab front end for the person in my house who didn't build the homelab. It has a yeti.
tags: [ice box, home assistant, ai prompting, open source]
---

> [!NOTE]
> When I wrote this, the yeti was called Frosty. He's been renamed **Hugo**.

Most homelab setups I see online are built like a movie AI assistant: voice assistants, graphs, a command center for the person who built it. I wanted something nobody else seemed to be making: **a homelab experience for everyone else in the house**, especially for an off-grid or emergency day.

## How it started
One prompt: who it's for, why, and a name. ([The full prompt is on the AI prompting page.](../../prompting/)) Then I answered the AI's questions honestly. My partner knows Windows well but not Linux. She uses Home Assistant on her phone. I'd seen a project with a retro look and a Clippy-style helper.

Those answers became the design:
- **A frozen 90s desktop**, because almost everyone already knows how to use one.
- **Hugo the yeti**, a helper who explains things in plain words. The inspiration was [SquachWatch](https://github.com/skizzophrenic/SquachWatch-CYD) by TalkingSasquach.
- **ICE mode**: when the internet drops, the whole screen reorganizes around "what do I do now?"

![Hugo walking through the internet guide](img/icebox-guide.png)

## Phase 2
Guides became editable files, covering a medical emergency, a power cut, severe weather and "can't reach me". The offline library got topic shelves. There's now a printable one-page paper version, and Home Assistant pushes a "tap for help" alert to phones when ICE mode starts.

We tested it with a practice drill. The alert showed up on my partner's phone, she walked through it with Hugo, and I ended the drill. That moment made the whole project feel real.

## Then I shared it
ICE BOX is open source now, with a [live demo](https://ionicone61.github.io/ice-box/) you can try in your browser. Use the yellow button to pull the plug on the internet. I added a big thank-you to TalkingSasquach on the repo, because credit matters.

Friends tried it, and the feedback was all good. Next up for ICE BOX is power: UPS and solar, as soon as the hardware arrives.

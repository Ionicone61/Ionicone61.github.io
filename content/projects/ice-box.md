---
title: ICE BOX
kind: Household emergency screen
status: live
featured: true
order: 1
image: img/icebox-demo.gif
summary: An "In Case of Emergency" front end for the people who didn't build the homelab, with Frosty the yeti walking them through what to do.
tags: [Home Assistant, Python, offline-first, Raspberry Pi, open source]
links: [Try the live demo|https://ionicone61.github.io/ice-box/, Code on GitHub|https://github.com/Ionicone61/ice-box]
---
Every homelab dashboard I'd seen was built for the person who built the homelab. I wanted the opposite: a screen my household can use on a bad day, when the internet is down and I'm not home.

**ICE BOX** answers three questions in plain English: *Are we OK? What should I do? How do I reach you?*

![The ICE BOX desktop](img/icebox-desktop.png)

## What it does
- **"Are we OK?" panel.** It says "Internet is working, home servers are running", never "VM 104 down".
- **ICE mode.** When the internet drops, the desktop rearranges itself around help, messaging and status.
- **Frosty the yeti** pops up and walks you through step-by-step guides: internet down, power out, someone hurt, severe weather, can't reach me.
- **Offline library shelves** (Medical, Water & food, Fix it…) with search that works with no internet.
- **Important numbers** and a printable one-page "paper ICE BOX".
- **Phone alerts** through Home Assistant. Tapping one opens the right guide.
- **Practice drills**, so the first time isn't during a real emergency.

![ICE mode with Frosty's guide](img/icebox-guide.png)

## How it's built
One Python file with no dependencies, a static front end with no build step, and Home Assistant for lights and notifications. It runs in Docker on a Raspberry Pi with a small touchscreen in kiosk mode, and on phones as a web app. No cloud, so it keeps working with the internet down.

## What I learned
- Design for the **least technical person** under **the most stress**.
- A friendly character makes technical things approachable. Huge thanks to **TalkingSasquach** and SquachWatch for that idea.
- Drills matter. The first real test was my partner getting the practice alert on her phone.

The build story is in the [journey log](../../journey/meet-ice-box/).

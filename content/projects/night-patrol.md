---
title: Yeti Team: Night Patrol, the game
kind: Browser game
status: building
order: 14
image: img/night-patrol.jpg
summary: A side-scrolling brawler that goes with the Yeti Team comic. Hugo fights the USB worm invasion through the Dark Library. Level 1 is playable right in the browser, on a computer or a phone, with more levels to come.
tags: [game, comic, JavaScript, kid-friendly, offline, work in progress]
---
> [!NOTE]
> **Level 1 is playable now.** [Play Yeti Team: Night Patrol](../../games/yeti-brawler/). It works on a computer (keyboard) or a phone (on-screen buttons, held sideways). **More levels to come**, with more of the team.

The [comic](../../comic/) tells how the team came together. The game lets you play it. **Hugo** walks into the Dark Library (the homelab's NAS) to clear out a USB worm invasion, one screen at a time, and ends up face to face with **The Big Worm**.

## How it plays
- **Move, punch, jump.** Line up with an enemy on the floor and punch: three hits make a combo, and a jump kick works in the air.
- **Nobody gets hurt.** It's made for ages 13 and up with no blood and no death. Beaten bugs freeze in an ice cube and pop into pixels. When Hugo runs out of Uptime he reboots, and at zero lives the system "halts" until you continue.
- **Hugo's ice block.** Landing hits fills the ICE bar. When it's full, Hugo throws an ice block that slides down the lane and freezes everything in its path. Throw it right after a combo for a bigger one.
- **Robin helps out.** Find Robin's radio and [Robin](../robin/) flies in for a while, throwing nets that hold enemies still.
- **Real homelab trouble.** Worm grubs with USB-plug heads, spam bots that throw junk mail, glitches that blink around, and a failing hard drive that clicks three times before it sends a bad-sector wave down the floor.

## How it's built
Plain JavaScript and the browser's canvas. There's no game engine, no downloads and no tracking: the page can't even make network requests. The sound effects and music are played by code. The characters and backgrounds are painted pictures: I made them with Nano Banana, Google's AI image tool in Gemini, using the Yeti Team's own characters as the guide, and a small script cuts them into game pieces. The look follows the comic and the classic arcade brawlers I grew up with, but everything in it is original.

It was built with Claude Code from my design notes. Every milestone has automated tests, including a robot player that plays the whole level and beats the boss before anything gets saved.

## What's next
- **Bruce and Dark Night.** Bruce fires lightning rays; Dark Night's hammer stuns. A character select at the start.
- **Four more machines.** bane, CHI, gordon and alfred, each with its own boss and its own hardware trouble, like a dying fan or a bad power supply.
- **The Internet.** The last level, where the whole team joins in against a hacker boss.

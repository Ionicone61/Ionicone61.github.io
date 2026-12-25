---
title: Yeti Team: Night Patrol, the game
kind: Browser game
status: building
order: 14
image: img/night-patrol.jpg
summary: A side-scrolling brawler that goes with the Yeti Team comic. Pick Hugo or Bruce, fight the USB worm invasion through the Dark Library, then go wake up Bane. Levels 1 and 2 are playable right in the browser, on a computer or a phone, with more levels to come.
tags: [game, comic, JavaScript, kid-friendly, offline, work in progress]
---
> [!NOTE]
> **Levels 1 and 2 are playable now.** [Play Yeti Team: Night Patrol](../../games/yeti-brawler/). It works on a computer (keyboard) or a phone (on-screen buttons, held sideways). **More levels to come**, with more of the team.

The [comic](../../comic/) tells how the team came together. The game lets you play it. **Hugo or Bruce**, your pick, walks into the Dark Library (the homelab's NAS) to clear out a USB worm invasion, one screen at a time, and ends up face to face with **The Big Worm**.

## The levels
1. **The USB Invasion.** The Dark Library is full of USB worms, and The Big Worm is waiting at the end.
2. **One Job.** Bane is the Raspberry Pi that's supposed to block junk for the whole house, and he won't do it. Fight through the Pi District, a neon city on his circuit board, and get him working. That one is a true story: my Pi took some work to get right too.

Each level is a little harder than the one before. Finish level 1 and level 2 opens up; after that you can pick either one from the title screen.

## How it plays
- **Choose your yeti.** Pick Hugo or Bruce at the start. They punch the same, but each has his own power move and his own helper.
- **Move, punch, jump.** Line up with an enemy on the floor and punch: three hits make a combo, and a jump kick works in the air.
- **Nobody gets hurt.** It's made for ages 13 and up with no blood and no death. Beaten bugs freeze in an ice cube and pop into pixels. When your yeti runs out of Uptime he reboots, and at zero lives the system "halts" until you continue.
- **Hugo's ice block.** Landing hits fills the ICE bar. When it's full, Hugo throws an ice block that slides down the lane and freezes everything in its path. Throw it right after a combo for a bigger one.
- **Bruce's lightning ray.** Bruce fills a VOLT bar instead. His ray hits everything ahead of him in the lane at once and leaves it dizzy.
- **Robin helps Hugo.** Playing as Hugo, find Robin's radio and [Robin](../robin/) flies in for a while, throwing nets that hold enemies still.
- **Bruce becomes Dark Night.** Playing as Bruce, grab the glowing red hammer and he turns into Dark Night for 12 seconds: faster, flying, with a hammer that stuns and freezes whatever is in front of him or behind him.
- **Real homelab trouble.** Worm grubs with USB-plug heads, spam bots that throw junk mail, glitches that blink around, and a failing hard drive that clicks three times before it sends a bad-sector wave down the floor. In level 2, phish dangle a shiny prize to pull you in, and the floor tiles heat up because the chip runs hot.

## How it's built
Plain JavaScript and the browser's canvas. There's no game engine, no downloads and no tracking: the page can't even make network requests. The sound effects and music are played by code. The characters and backgrounds are painted pictures: I made them with Nano Banana, Google's AI image tool in Gemini, using the Yeti Team's own characters as the guide, and a small script cuts them into game pieces. The intro movie was animated from those pictures with Google Flow, Google's AI video tool. The look follows the comic and the classic arcade brawlers I grew up with, but everything in it is original.

It was built with Claude Code from my design notes. Every milestone has automated tests, including a robot player that plays the whole level and beats the boss before anything gets saved.

## What's next
- **Level 3: Hardware Day.** Next stop is CHI, the main server: dust bunnies, a dying fan and a deep clean.
- **Then gordon and alfred**, each with its own boss and its own hardware trouble.
- **The Internet.** The last level, where the whole team joins in against a hacker boss.

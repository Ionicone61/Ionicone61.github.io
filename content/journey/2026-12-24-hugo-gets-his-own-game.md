---
title: Hugo gets his own game
date: 2026-12-24
order: 21
summary: Yeti Team: Night Patrol started as simple shapes drawn in code. Now Level 1 is painted, playable in the browser, and live on this site.
tags: [game, comic, JavaScript, AI art, kid-friendly]
---
The [Yeti Team comic](../../comic/) has a page where a USB worm gets into the homelab. I wanted people to be able to play it. Level 1 of [Yeti Team: Night Patrol](../../projects/night-patrol/) is now live, and it runs right in the browser on a computer or a phone.

**[Play Level 1](../../games/yeti-brawler/)**

<figure class="shot"><img src="../../img/night-patrol-before-after.jpg" alt="The same boss fight twice. On top, a simple round white Hugo and a worm made of circles in front of plain blue shelves. Below, a painted Hugo with blue horns facing a roaring metal worm with a USB plug for a head, in front of a glowing vault door." loading="lazy" width="1100" height="1248"><figcaption>The same boss fight, before and after. The top one is from December 18, the bottom one from today.</figcaption></figure>

## Make it work, then make it pretty
The first version was built with Claude Code from my design notes. Every character was simple shapes drawn by code. It wasn't much to look at, but the punches, the enemies, the boss and the sound all worked.

That turned out to be the right order. When the painted art came in, the pictures changed and the way it plays mostly didn't.

## Getting the art right
The painted renders were made with **Nano Banana**, Google's AI image tool in Gemini, using my own characters as the guide. Claude Code helped write the prompts, then cut the pictures into game pieces. It took some learning:

- **Start a new chat for each character.** In a long chat, new characters start to look like the earlier ones.
- **Spell everything out.** Eye color, nose, horns or no horns, which way they face. Whatever I left out, it made up.
- **Get one good picture first.** For Robin, I made one picture I liked, then used it to ask for his four poses. Both steps worked on the first try.

<figure class="shot"><img src="../../img/night-patrol-robin-art.jpg" alt="On the left, a flat drawing of Robin, a round navy blue yeti with an orange belly and a yellow glow. On the right, four painted Robins: arms up, arms down, throwing, and giving a thumbs-up." loading="lazy" width="1500" height="560"><figcaption>Robin's original drawing, and the four poses the game uses, rendered with Nano Banana.</figcaption></figure>

## What fought back
- **Robin disappeared.** Navy feathers in front of dark bookshelves don't show up. A thin gold edge, like the glow in his original drawing, fixed it.
- **The ice was too good.** Frozen enemies were so hidden that you couldn't tell who you'd caught. Now you can see their faces through it.
- **The scenery got in the way.** A pillar in the foreground covered the failing hard drive, which is the one thing on that screen you need to watch. The pillar is gone.

## How it gets tested
A robot player goes through the whole level and beats the boss before a change gets saved. It's good at finding what's broken. It can't tell whether the game is fun, so that part was my job. It came out just the way I wanted: retro enough to feel like the old arcade brawlers, and modern enough to keep you interested.

## What I learned
- **Get it working while it's ugly.** Good art can't save a game that isn't fun, and it's much easier to add at the end.
- **Test it where it will be seen.** Robin looked great by himself. The problem only showed up in the library.
- **Be specific.** That goes for AI art as much as anything else.

**Credits:** character and background renders by Nano Banana (Google Gemini). Code, sound and music built with Claude Code. Characters, story and design by me.

More levels to come.

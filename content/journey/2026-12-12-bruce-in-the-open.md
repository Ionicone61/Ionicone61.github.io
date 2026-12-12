---
title: Bruce, built in the open (a work in progress)
date: 2026-12-12
summary: Four releases of my desk yeti in one day, a realisation about paid AI, and a change of direction. Bruce is now for people learning Linux: a settings window, a free AI that runs on your own computer, and a learning-first ops mode. Here's where he is, where he might go, and what my research turned up.
tags: [desk yeti, work in progress, linux, learning, local ai, roadmap]
---
[Bruce](../../projects/desk-yeti/) started as a fun extra: a small yeti who lives on my desktop and watches the lab. In one day he went from v0.1 to v0.4. This post is a snapshot of that process, wrong turns included, because **he's a classic work in progress** and I want the journey to show.

## How we got here
- **v0.1:** Bruce arrives, built on my other laptop. He roams, naps in his cave, watches the system, and answers questions.
- **v0.2:** ops mode comes to KDE Plasma, and the ops colour becomes your choice (mine is green).
- **v0.3:** you choose what his alter ego, Dark Night, does in ops mode. Plus a bug hunt: [Bruce wouldn't listen](../bruce-wouldnt-listen/) on KDE.
- **v0.4:** a Settings window, a free AI option, and a new purpose for ops mode. That's the rest of this post.

## The realisation: not everyone pays for AI
Ask Bruce used Claude Code, which needs a paid plan. That's fine for me, but Bruce (like [ICE BOX](../../projects/ice-box/)) is meant for people who are **newer to Linux**. Asking them to buy a subscription before their desk pet can talk wasn't right.

So now **you pick his brain**:
- **Ollama, free:** it runs on your own computer, and nothing leaves it.
- **Any other local AI server**, also free: LM Studio, llama.cpp, and others.
- **Claude Code**, if you have it. My own Bruce still uses Claude.
- **Off.** He still keeps watch.

If nothing is set up, he explains how to set it up instead of failing. A **Test** button in the settings tells you exactly what's missing.

## No more editing JSON
Every option used to live in a config file. That's fine for me, but scary for a beginner. Now there's a **Settings window**, opened from his right-click menu or a "Bruce settings" app. It covers his name, size, roaming, the Ask source, and his alter ego's job, name and colour.

## Ops mode, rethought: learning first
Ops mode used to be "security watchdog" mode. For new users, the most useful thing it can be is a **study session switch**: one click, the desktop changes, and Dark Night becomes a patient **Linux coach** who explains commands and suggests one small exercise at a time.

The security look and my own setup didn't go away. They became **examples you can pick**:
- **Learning:** study-lamp amber, with the Linux coach. This is the default.
- **Opsec:** night-watch red, with a defensive-security study partner. Your own machines only.
- **Dev ops HUD:** green, with a dev ops partner. This one is my laptop ([two modes, one laptop](../two-modes-one-laptop/)).

Any look works with any job. It's meant to be customised.

## Where he might go next, and what the research says
These are ideas, not promises. I asked Claude to research each one, and this is what came back:

**1. More desk pet (feeding, care).** Desktop pet games often use simple needs like food, play and mood. The friendlier ones don't punish you for being away: closing the app doesn't hurt the pet. The emotional bond is [what keeps people coming back](https://yukaichou.com/gamification-examples/the-pet-companion-design). **My take:** feed Bruce when you end a frozen task, so a care moment rewards a real Linux skill. Never guilt-trip anyone.

**2. Unlocks for learning Linux.** Linux already has good learning games: [OverTheWire Bandit](https://www.freecodecamp.org/news/improve-you-cybersecurity-command-line-skills-bandit-overthewire-game-walkthrough/) (levels over SSH) and Terminus, a [terminal adventure from the MIT Game Lab](https://maketecheasier.com/learn-linux-by-playing-games). [cmdchallenge](https://www.fosslinux.com/162386/free-games-teach-linux-terminal.htm) is another one. **My take:** Bruce shouldn't copy them. He should notice real progress on your own computer, such as your first terminal command, your first update, or your first disk check. Each unlock (a hat, a trick, a new look) comes with a short lesson, and can point to those games once you're ready.

**3. Family mode with parental controls.** This one needs honesty: a desk pet **can't be the lock**, because a kid can quit him, or even [boot a live USB](https://wiki.archlinux.org/title/Parental_control). Real limits come from the system:
- A separate child account.
- Screen time with [Timekpr-nExT](https://www.github.com/polesapart/timekpr-next), or with GNOME's own [bedtime and daily limits coming in GNOME 50](https://ubuntuhandbook.org/index.php/2026/01/gnome-50-will-support-bedtime-daily-screen-time-parental-controls/).
- Website filtering with DNS, [as one parent did](https://giaco85.substack.com/p/how-i-setup-parental-controls-on). A homelab's Pi-hole can do this too.

**My take:** family mode makes Bruce the friendly face of those limits. It would show bedtime reminders, lock settings and Ask behind a parent PIN, and switch Ask to a local model with a safety filter. A small checker model like [Llama Guard 3 1B](https://ollama.com/library/llama-guard3:1b) can flag unsafe questions and answers locally. It's a filter, not a guarantee, and a parent still matters most.

**4. Will the free AI run on an older computer?** Mostly yes, with small models. Testers report 1B models running [on CPU alone](https://itsfoss.com/testing-local-llms-without-gpu) at usable speeds. Guides ([one](https://webscraft.org/en/blog/ollama-na-8-gb-ram-yaki-modeli-pratsyuyut-u-2026), [two](https://insiderllm.com/guides/best-models-under-3b-parameters/)) suggest about 3B models for 8 GB laptops and about 1B for 4 GB machines. Speeds vary a lot from computer to computer. That's why the settings suggest a model size for your computer.

**5. Easier install and more desktops.** He needs a one-line installer or a package, a first-run setup window, testing on GNOME, and a Windows version (help wanted).

## Tell me what you think
Bruce now has [Discussions on GitHub](https://github.com/Ionicone61/desk-yeti/discussions). Tell me which of these you'd actually use, what's missing, and, if you're new to Linux, what was hardest at the start. The next version gets built from that.

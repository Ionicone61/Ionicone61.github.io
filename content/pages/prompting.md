---
title: AI prompting
summary: How I work with AI to build things I couldn't build alone, with real prompts from my own projects.
---
I'm not a programmer. Almost everything on this site was built in conversation with an AI coding assistant (I use **Claude Code**, which runs in my terminal and can work directly on my machines). What I bring is the idea, the context, the judgment, and the testing in my real house. Here's what I've learned about doing that well.

> [!NOTE]
> The prompts below are real ones from my projects, with typos fixed and private names swapped for [brackets].

## My approach in one line
**Tell it who it's for, why it matters, and what "done" looks like. Then stay in the loop.**

## 1. Lead with the why and the who
The best result I've ever gotten started with the *person* it was for, not the tech.

```prompt
I want to create something on this system unlike anything in the homelab community.
I see a lot of [movie AI assistant]-style setups. Would you be interested in researching and creating
a homelab experience that is user friendly, so [my partner] can use it in a future
off-grid situation? Let's call it Project ICE BOX, to match the current themes on all
devices including my phone.
```

That one prompt became [ICE BOX](../projects/ice-box/). Notice what's in it: the **goal** (unlike anything else), the **audience** (someone who isn't me), the **situation** (off-grid), a **name**, and a **style constraint** (match my existing theme).

## 2. Answer its questions with real details
When the AI asks clarifying questions, give it the messy, human answer:

```prompt
She has a decent knowledge of computer systems, but mainly Windows only and no root-style
knowledge. HA is on her phone and she can access the homepage. The Pi acts as a panel now,
but something on her phone as well. A UPS is in the works with a solar generator.
I've seen a project with a throwback style, including a Clippy-like character to help
walk a user through. Something along those lines is an idea as well.
```

"Mainly Windows" is why ICE BOX looks like a 90s desktop. "A Clippy-like character" is why Frosty the yeti exists. Details you think are throwaway often end up driving the design.

## 3. Give references and credit them
Point at things you like. Mine was **SquachWatch** by TalkingSasquach, with its retro look and helper character. Then make sure the final project credits them properly. It's the right thing to do, and the community notices.

## 4. Set scope and permissions explicitly
Be clear about what it can touch and what must wait:

```prompt
This is working perfectly. Next phase. The power phase will have to wait on hardware
I don't have yet. All things not pertaining to power can proceed.
```

```prompt
The other social media posts can wait for now. Just set a draft for each and store locally.
```

Short, clear boundaries mean the AI can run with a lot of work without going places you didn't want.

## 5. Chain steps when you trust the process
Once a workflow is proven, one line can do a lot:

```prompt
Commit and push to origin and nas, then export to GitHub and run a practice drill.
```

## 6. Verify in the real world
The AI tested ICE BOX with screenshots and API checks, but the real test was mine: we ran a practice drill, and the alert showed up on my partner's phone. Then I reported back:

```prompt
She got the alert. I ended the drill.
```

**Always close the loop.** Tell it what actually happened, good or bad.

## 7. Ask for research before building
For bigger decisions I ask it to research first, like "task an agent with finding OPNsense hardware as a priority", or to explain a problem before fixing it. Some of my best lessons came from asking "why did that happen?" instead of just "fix it".

## A template you can copy

```prompt
I want to build [thing] for [who will use it], because [why it matters].
They know [their skill level]; they'll use it on [devices / situations].
It should feel like [style or references you like].
Constraints: [budget, offline, hardware I have, what must not change].
"Done" looks like: [how we'll know it works].
Start by [researching options / asking me questions / proposing a plan], then build it in phases.
```

## Habits that keep me out of trouble
- **Back up before big changes.** I ask for backups of configs before anything gets edited, and the AI is good about it.
- **Keep secrets out of public places.** Use the GitHub "noreply" email for public commits. Keep tokens and passwords in a private folder and never in a repo. Read what's being published.
- **Don't make it guess about people.** Say who will use the thing and what they know.
- **Be honest about AI help.** Every project I publish says it was built with AI assistance. People appreciate it, and it's the truth.
- **Keep it fun.** Name things. Give the yeti a personality. Hobby projects should make you smile.

## Where this is heading
I'd love to teach this to students one day. My robot project, [Jawalle](../projects/jawalle/), is planned as a STEM kit with an **AI-prompting curriculum**, so kids can extend their robot by describing what they want, with both local and cloud AI options for schools that keep things offline.

## What AI didn't do for me
It didn't decide what was worth building, know what my household needs, or test things in my house. And it can't tell when something *feels* right. That part is still the human's job, and honestly it's the best part.

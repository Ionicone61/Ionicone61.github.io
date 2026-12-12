---
title: Jawalle, the desktop AI robot
kind: Where it all started
status: paused
order: 10
image: img/robot.svg
summary: A 3D-printed AI assistant robot on tracks, too big for a typical desk bot and not stuck on a desk. Mark 1 parts are in hand, and the long-term plan is a STEM kit for schools.
tags: [robotics, AI, Raspberry Pi, 3D printing, STEM, work in progress]
---
> [!NOTE]
> **Work in progress.** Jawalle is paused while the homelab catches up, not abandoned. When it kicks back off it'll get its own repo, and build videos will follow.

Before the dashboards, the DNS, and the yeti, there was **Jawalle**: a DIY **desktop AI assistant robot**. It's bigger than the usual desk bots and isn't meant to stay on a desk. I started planning it earlier this year in conversations with Claude on my phone, and that's where this whole journey really began.

## Mark 1 hardware
| Part | Notes |
|---|---|
| Raspberry Pi 4 | The brain, running Raspberry Pi OS. On loan to the lab for now (see below) |
| AIPI module | Voice and AI |
| Touchscreen "face" | Working, currently the ICE BOX screen |
| Camera | In hand |
| Speaker + mic | Upgraded from the basics |
| Tracked drivetrain | Bought tracks and frame for Mark 1. Later versions will use printed tracks to cut cost |
| Motors, servos, ESC | Salvaged from a RidgeRock RC rock crawler |
| LiPo battery pack | Onboard power |
| Head | Swivels up to 45° |
| Arm + scoop | Planned for later |
| Body | 3D printed |

Side experiment: TensorFlow running in a Python virtual environment on a 2 GB Pi 4B, which should eventually move into Mark 1.

## Personality
My own build gets a **sassy British butler** voice, because every robot needs a bit of attitude. In the kit version, **you** pick the voice and personality.

## Build log
| When | What happened |
|---|---|
| Early 2026 | Idea and planning, with Claude on my phone |
| Setup | Pi 4 set up and updated, touchscreen face working, camera in hand |
| Oct 2026 | All Mark 1 parts arrived. Wiring is being prototyped on two breadboards before anything gets soldered |
| Late 2026 | Pi 4 and touchscreen repurposed for the homelab (DNS and the ICE BOX screen) |
| Next | A Pi 5 takes over the lab, the Pi 4 returns to the robot, then finish Mark 1 and record build videos |

## The roadmap
1. **Mark 1:** my personal, daily-use proof of concept to shake out the bugs.
2. **Mark 2:** built from Mark 1's lessons. It becomes the instructional base for a product, tested in local middle-school robotics classes, with a kit or two donated to a school robotics class for honest feedback.
3. **Product:** how-to videos, printed instructions and kit options.

## The kit idea (STEM first)
The long-term goal is a kit aimed mainly at **schools**, then hobbyists.

| Tier | What's in it |
|---|---|
| Kit 1 | AIPI, Pi 4, touchscreen face, speaker, tracks, printed body |
| Kit 2 | Adds a scoop arm, head and arm servos, camera, LEDs, and a better speaker and mic |
| Kit 3 | Adds spatial and positional awareness |

Other options I'm considering: STL files only, a printed body only, a full kit, a ready-to-run version, and a charging dock add-on.

There's also an **electronics-only kit**, with wheels or tracks and a published mounting spec, so students can **design their own robot bodies**. A walking chassis would be an educational concept module only, not a supported kit.

## Teaching prompting, not just wiring
The part I'm most excited about is an **AI-prompting curriculum**, so students can extend their robot by describing what they want, the same way I build everything on this site. It'll have **local-AI and cloud-AI options**, because plenty of schools won't allow internet-connected kits. That ties straight back to the [offline-first](../offline-library/) thinking behind my homelab.

## Why it matters to the rest of the lab
Chasing Jawalle got me comfortable with Raspberry Pis and Linux, and with [working alongside AI](../../prompting/) on something bigger than one question at a time. Wanting a solid home setup to build on is what turned into the homelab. ## Jawalle's brain is on loan to the lab
Here's a fun twist: Jawalle's **Raspberry Pi 4 and touchscreen face** are the same Pi and screen that run my lab right now. They're the primary DNS server, and the kitchen screen where [ICE BOX](../ice-box/) and Frosty live. That's why the Pi is still named *jawalle*.

The plan is to give them back. After the other lab hardware upgrades, a **Raspberry Pi 5** takes over the lab duties, and the Pi 4 and its face go home to the robot.

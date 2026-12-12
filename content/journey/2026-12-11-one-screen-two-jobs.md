---
title: One screen, two jobs (for now)
date: 2026-12-11
order: 4
summary: My wall screen went back to being my system monitor, with a one-tap toggle to ICE BOX, and it flips to ICE BOX by itself when something goes wrong.
tags: [ice box, kiosk, raspberry pi, dashboards]
---
When I built [ICE BOX](../../projects/ice-box/), I put it on the small touchscreen by the Pi and replaced the system monitor panel I'd had there. It looked great, but I missed my panel: the Proxmox, Docker VM and Pi gauges, and the health checks for everything on the network.

Then I realized something. **That screen is really mine.** The rest of the house uses ICE BOX on their **phones**, which is where they actually are when something happens. The wall screen didn't need to be ICE BOX all the time. It only needed to be ICE BOX *when it matters*.

## The toggle
So the screen now has two modes:
- **Default: my system monitor.** All the gauges, back where they belong.
- **A small ❄ ICE BOX button** in an empty spot in the header flips the screen over to ICE BOX. A **📊 Panel** button flips it back.
- **When ICE mode starts, the screen switches to ICE BOX on its own**, and the toggle disappears so nobody can switch away by accident during an emergency. When things are back to normal, it goes back to the monitor.
- If someone opens ICE BOX and walks away, the screen drifts back to the monitor after 10 idle minutes.

<figure class="shot"><img src="../../img/lab-wall-panel.jpg" alt="The wall screen showing the system monitor panel with gauges and service tiles, and a small ICE BOX button in the header" loading="lazy" width="1600" height="960"><figcaption>The wall screen today: my monitor panel, with the ❄ ICE BOX button up top. Addresses are swapped for role names.</figcaption></figure>

## How it works (the short version)
The screen opens a small "shell" page that holds both views. The monitor panel sits in one frame and ICE BOX in the other. Every few seconds the shell asks ICE BOX "are we in ICE mode?", and if the answer is yes, ICE BOX comes to the front. It doesn't change either app. It just decides which one you're looking at.

I published it as part of [ICE BOX v0.3.0](https://github.com/Ionicone61/ice-box/releases/tag/v0.3.0), so anyone with an existing wall dashboard can keep it and still have ICE BOX ready.

## Testing without scaring anyone
A real practice drill sends a "practice" alert to my partner's phone. I didn't want to do that just to test a toggle, so the test faked ICE mode inside the test browser only, and nobody's phone buzzed. **Test the thing you changed, not the whole house.**

## Where this is heading
One screen doing two jobs is a stopgap. The plan is **two separate screens**:
- **A home panel** where ICE BOX lives full-time, somewhere the whole household walks past.
- **A system monitor panel** that's just for me, wherever I'm working.

That fits the [Pi 5 plan](../../projects/lab-v2/) nicely too. When the Pi 4 and its touchscreen go back into [Jawalle](../../projects/jawalle/), the lab gets new screens anyway.

## Lessons
- **Ask who a screen is really for.** I'd been designing for the household when the household was mostly using their phones.
- **Automatic beats remembering.** In an emergency nobody should have to find a toggle. The screen switches itself.
- **A stopgap is fine if you know it's a stopgap.** Write down where it's heading, then move on.

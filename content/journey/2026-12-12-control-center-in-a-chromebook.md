---
title: A control center in an old Chromebook
date: 2026-12-12
summary: An old Chromebook became the laptop that runs my lab from anywhere: live gauges for the laptop and the lab, Tailscale that knows when I'm home, a yeti named Bruce, and a red "ops mode".
tags: [laptop, linux mint, tailscale, conky, desk yeti]
---
My homelab is at home. I'm not always. I wanted a small laptop that shows me the whole lab at a glance and lets me fix things from wherever I am. The laptop I had was an old Chromebook running Linux Mint, with a 2-core Celeron and 32 GB of storage. Its board's codename turned out to be **Cyan**, which felt like a sign.

<figure class="shot"><img src="../../img/laptop-desktop.jpg" alt="The finished desktop: laptop gauges on the left, homelab gauges on the right, an animated orb wallpaper, and Bruce the yeti" loading="lazy" width="1366" height="768"><figcaption>Where it ended up. Private names and addresses are covered up.</figcaption></figure>

## One long session
I did all of this in a single day with Claude Code, one request at a time:
1. **Animate the wallpaper.** Light pulses run along the orb's cyan lines. The pulse paths are worked out from the picture itself, so they follow the real lines.
2. **Gauges on both sides,** in the same style as my desktop and the Homepage dashboard. Left is the laptop, right is the lab: Proxmox, every guest, storage, services, and which Tailscale devices are online.
3. **Tailscale,** plus a small hook that notices whether I'm home. At home the laptop uses the local network; away, it goes through the Proxmox host. The panel says which mode it's in.
4. **A yeti.** ICE BOX has Hugo for the household, so this laptop got his dark little brother, **Bruce**. He's a Clippy-style helper that lives on the desktop: click for a menu, ask him questions, and he warns me when something at home breaks.
5. **A cave.** Bruce roams the bottom of the screen. After 20 minutes unused, he walks into a cave door that shuts and fades. A cave-door button on the taskbar knocks, and out he comes.
6. **Ops mode.** One button turns the whole desktop dark red: a Kali-style terminal, and Bruce's alter ego **Dark Night** (a raven suit, an owl-faced winged helm and a war hammer) on watch.

<div class="shots"><figure><img src="../../img/laptop-cave.jpg" alt="Bruce stepping out of his cave" loading="lazy" width="160" height="160"><figcaption>Bruce answering the door</figcaption></figure><figure><img src="../../img/laptop-ops.jpg" alt="The desktop in ops mode, in muted red, with Dark Night on watch" loading="lazy" width="1366" height="768"><figcaption>Ops mode and Dark Night</figcaption></figure></div>

## Then the hard part: keeping it fast
A small machine shows every mistake. Two things surprised me:
- **A forgotten copy of the wallpaper player** had been running all day next to the new one, doubling the work. You only find that by measuring.
- **Drawing is cheap; showing it isn't.** Making Bruce's drawing more than twice as fast barely helped, because the real cost was the display server putting animations on screen. The fix was to **pause the wallpaper and Bruce whenever a window covers them.**

Then a clean-out: old kernels, a second copy of Chrome, Flatpak apps I didn't use, firmware for hardware this laptop doesn't have, and some background services. Disk use went from **80% to 49%**.

## Lessons
- **Measure before you optimize.** My first guesses about what was slow were wrong.
- **Small hardware is a great teacher.** Every background process shows up.
- **A character makes a tool friendlier,** even one only I use.

[See the full project page →](../../projects/control-laptop/)

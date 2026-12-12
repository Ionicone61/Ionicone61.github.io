---
title: The touchscreen that wasn't broken
date: 2026-12-12
order: 9
summary: My Chromebook's touchscreen stopped working, and restarting never fixed it. The hardware was fine. A keyboard-remapping service was quietly grabbing the screen and throwing every touch away.
tags: [chromebook, linux mint, troubleshooting, keyd]
---
My away-from-home control center is an [old Chromebook running Linux Mint](../../projects/control-laptop/). It folds back into a tablet, which makes the touchscreen genuinely useful. Then the touchscreen stopped working, and stayed broken through several restarts. I assumed the hardware was failing.

It wasn't. Here's how Claude Code and I tracked it down, one layer at a time.

## 1. Is the screen even there?
Linux listed an **Elan Touchscreen** as an input device, it was switched on, and its firmware reported a healthy "Normal" mode. So the hardware was detected and nothing was disabled.

## 2. Does it react to a finger?
Every touch makes the touch chip fire an *interrupt*, a little "something happened" signal, and Linux counts them in `/proc/interrupts`. I tapped for 40 seconds. The count jumped by over a thousand, and it didn't move at all when I wasn't touching it.

So the chip felt every touch. The problem was further up.

## 3. One false lead
The kernel log had one error from the touchscreen driver: `unknown packet ff ff ff ff`, garbage instead of a touch position. Resetting the driver cleared that, and with debug output switched on, the driver now decoded real touches with positions:

```text
n_fingers: 1  x=1732 y=552
```

But the desktop **still** ignored them. The driver was fine. Something between the driver and the desktop was eating the touches.

## 4. The real culprit: keyd
Chromebook keyboards have special top-row keys (back, refresh, brightness, volume). Many Chromebook Linux setups use **keyd** to remap them, and keyd works by *grabbing* the input devices it manages. A grabbed device only talks to keyd.

keyd's Chromebook config matched devices by ID, including `0000:0000`, the generic ID some built-in keys report. The touchscreen *also* reports `0000:0000`. So keyd grabbed the touchscreen too, passed on only key presses, and dropped every touch. It did that again at every boot, which is why restarting never helped. The keyd log said so plainly:

```text
DEVICE: match 0000:0000:404212c6 /etc/keyd/cros.conf (Elan Touchscreen)
```

## The fix: one line
keyd lets you exclude a single device by its full ID. I added one line at the top of the `[ids]` section in `/etc/keyd/cros.conf`:

```ini
[ids]
-0000:0000:404212c6
```

Then ran `sudo systemctl restart keyd`. The log now says `ignoring … (Elan Touchscreen)`, the top-row keys still work, and touch is back. Your touchscreen's ID may differ: find yours with `journalctl -u keyd | grep -i touch`.

## Lessons
- **Work up the layers.** Hardware, then driver, then the services in between, then the desktop. Each check rules out a whole layer.
- **Counters don't lie.** The interrupt count proved the hardware worked in seconds.
- **Restarting can't fix a config problem.** If a bug survives every reboot, it's probably being re-created at every boot.
- **Check what's grabbing your devices.** Remappers like keyd are great, until they grab something that isn't a keyboard.

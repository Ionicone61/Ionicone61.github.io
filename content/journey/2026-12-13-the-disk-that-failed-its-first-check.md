---
title: The disk that failed its first check (and the spare that came loose)
date: 2026-12-13
order: 10
summary: My NAS ran its first ever scrub on an old single-disk pool and found errors it couldn't repair. Nothing of mine was on it, except the NAS's own system data. Moving that off, retiring the disk, adding a hot spare, and then finding out why the brand-new spare vanished seven minutes later.
tags: [truenas, zfs, hardware, troubleshooting, work in progress]
---
Sunday morning started with an alert from my TrueNAS box: **"One or more devices has experienced an error resulting in data corruption."** That's not a sentence you want to read before coffee. Here's how it went, one step at a time, with Claude Code doing the digging.

## What the alert meant
The NAS has two pools:
- **The main pool:** four 1 TB drives in RAIDZ1, so any one drive can fail without losing data. Media, the [offline library](../../projects/offline-library/) and the Proxmox backups all live here.
- **An old single-disk pool:** one 750 GB Seagate Barracuda ES.2 from the parts bin. I'd already moved everything off it, because a few days earlier it had reported uncorrectable errors and was running hot.

ZFS scrubs a pool about once a month, and Sunday was this disk's turn for its first ever scrub. It found **3 read errors it couldn't repair**, and an hour later the disk failed its own SMART self-test. The disk was dying, which I half expected.

## The one thing still on it
The pool looked empty, but it wasn't quite: **TrueNAS keeps its own system dataset there** (logs, reporting charts, some service state). It goes on whichever pool you set up first, and nothing tells you when that pool is a lone old disk.

None of my files were at risk, but if the disk died completely, the NAS could lose its logs and some services could misbehave. So the plan was:
1. Move the system dataset to the healthy main pool.
2. Disconnect the old pool.
3. Pull the disk.

**The first move failed:** while copying, TrueNAS hit an unreadable file, a chunk of its reporting-chart history that sat right on the bad sectors. The second attempt went through. The only casualty was a stretch of old CPU and disk graphs.

## Which drive is it?
Inside the case, three of the four main-pool drives are *also* Seagates. Pulling "the Seagate" could have taken out a healthy pool member. What worked:
- **Ask the NAS which port the drive is on.** Linux calls the controller ports host 0 to 5, so this one was on the second port. Boards label ports either from 0 or from 1, so check yours.
- **Match the serial number on the drive's label**, or at least the size, before pulling anything.
- **Shut down first.** Always.

## A spare drive becomes a hot spare
I had a spare 1 TB WD Blue on the shelf, so it went into the empty slot. Rather than leave it idle, it became a **hot spare** for the main pool. Three of those four drives are a Seagate model with a reputation for dying young, so if one fails, ZFS now starts rebuilding onto the spare straight away instead of waiting for me to notice.

## …which vanished seven minutes later
Later I tried to run a long SMART test on the new drive and got "no such device". The drive was **gone**, and the pool listed its spare as *REMOVED*.

The NAS's kernel log told the story:
- The drive came up fine at boot, at full 6 Gbps.
- It became the spare, and was quiet for seven minutes.
- Then: `SATA link down`, three reconnect attempts, and the drive was detached.

There were **no read errors and no warnings beforehand**, just a connection that disappeared. That pattern almost always means a loose cable, not a dying drive. I opened the case and reseated the SATA and power cables, and the spare came back on its own.

The drive's own health counters backed that up: no bad sectors, and a **CRC error count of 0**. CRC errors are what a bad cable leaves behind, so this was a connector working loose, not a faulty cable. A long self-test is running as I write this.

## What I took away
- **A first scrub can surprise you.** ZFS waits about a month before a new pool's first scrub, so a weak disk can sit there looking fine for weeks.
- **Check where TrueNAS keeps its system dataset** before retiring any pool.
- **Never trust a brand to identify a drive.** Use the port and the serial number.
- **Sudden "link down" with no errors means cables first.** Reseat both data and power before blaming the drive.
- **A hot spare is cheap insurance** when your pool is made of tired old drives.

## Also this weekend
**The HUD learned to tell the truth about memory.** My [desktop HUD](../../projects/hud/) got a redesign: framed panels with arc gauges, a guest table and a services grid. It also had my Home Assistant and Docker VMs at nearly 90% memory, which looked alarming. Inside the VMs, the real figures were 37% and 50%. Proxmox counts a VM's disk cache as "used", so busy VMs always look full. The panel now asks each VM for its real usage through the QEMU guest agent, once a minute, and marks any fallback figure with a `~`.

**Bruce learned to hurry.** When the desktop switches modes, [Bruce](../../projects/desk-yeti/) walks to his cave and comes back out in his other suit. It was taking a minute or two. Part of that was by design: he strolled, and the cave door is a slow animation. The rest was a bug I'd shipped. The new Settings window stored his walking speed on the wrong scale, so saving Settings slowed him to a tenth of his normal pace. Now he runs to the cave on a mode switch, the door moves twice as fast, and the whole change takes about six seconds. The speed bug is fixed for everyone, and configs already saved with the bad value are corrected automatically.

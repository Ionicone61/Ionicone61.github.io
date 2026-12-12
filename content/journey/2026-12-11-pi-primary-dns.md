---
title: Promoting the Pi to primary DNS
date: 2026-12-11
order: 1
summary: My Raspberry Pi was supposed to be the main Pi-hole all along. Here's how it got there, with unbound, synced settings and a backup that stays in charge of DHCP.
tags: [pi-hole, unbound, dns, docker]
---
While chasing an internet hiccup I asked whether my standalone Pi running Pi-hole was causing problems. It wasn't. But the question exposed something else: **the Pi was meant to be the main Pi-hole, and it wasn't.** The Proxmox one was doing all the work.

## The plan
1. Add **unbound** on the Pi so it resolves DNS itself instead of asking Google or Cloudflare.
2. Merge the blocklists so both Pi-holes block the same things.
3. Keep them in sync automatically with **nebula-sync**.
4. Have DHCP hand out the Pi *first*, with the Proxmox Pi-hole as backup.
5. Monitor both.

## What it took
- **unbound** runs in Docker with a fixed IP on the compose network, and Pi-hole points at it.
- The blocklists were merged by copying the backup's database to the Pi and re-adding the Pi's own allow rules. The result: about 301,000 blocked domains on both.
- **nebula-sync** copies lists, groups, clients and local DNS names from the Pi to the backup every hour. I used *selective* sync so it never overwrites the backup's DHCP settings.
- The backup's DHCP now tells every device: "ask the Pi first, then me".
- **Uptime Kuma** got a second DNS monitor for the Pi.

## Lessons
- **Ask the side question.** "Is the Pi causing problems?" led to fixing the real issue.
- Pi-hole v6 settings set by environment variables show as locked in the web UI. That's deliberate, but it confused me at first.
- **Back up the database before merging anything.** I did, and it made the merge a low-stress job.

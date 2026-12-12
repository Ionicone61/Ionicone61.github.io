---
title: The DNS bug that was really a double NAT
date: 2026-12-11
order: 2
summary: My laptop couldn't use the backup Pi-hole over Tailscale. The culprit was a single firewall checkbox on a Proxmox container.
tags: [proxmox, tailscale, networking, troubleshooting]
---
Tailscale started showing a DNS health warning. Fixing my desktop was easy: point `/etc/resolv.conf` back at systemd-resolved's stub. But something stranger turned up: over Tailscale, my laptop could reach the **backup** Pi-hole, yet its DNS queries just timed out.

## The clue
The Pi-hole is set to only answer devices on the local network, which is a sensible default. From its point of view, my laptop's queries weren't coming from the local network. They were coming from the Proxmox host's **Tailscale** address.

## The cause
The Pi-hole container had Proxmox's per-container **firewall** box ticked. That checkbox quietly makes Proxmox add an extra little bridge in front of the container. Combined with the way the host routes Tailscale traffic, packets got address-translated **twice**. By the time they reached the Pi-hole, they looked like they came from outside the LAN, and the Pi-hole politely ignored them.

## The fix
Untick the firewall option on that container, since it wasn't needed there. Now queries arrive from the host's normal LAN address, and the Pi-hole's "local only" setting can stay on. The quick fix would have been to let the Pi-hole answer everyone, but that would have hidden the real problem.

## Lessons
- **"Allow everything" is a symptom fix.** Find out *why* traffic looks wrong first.
- **A checkbox can change the plumbing.** One small option quietly changed how traffic flowed into the container.
- Ask "where does the traffic look like it's coming from?" It's one of the most useful networking questions there is.

---
title: Redundant DNS with two Pi-holes
kind: Network
status: active
order: 3
image: img/dns.svg
summary: A Raspberry Pi as the primary Pi-hole with its own recursive DNS (unbound), a Proxmox container as backup, and settings that sync automatically.
tags: [Pi-hole, unbound, Docker, nebula-sync, Uptime Kuma]
---
DNS is the thing everyone notices when it breaks. I wanted ad blocking that never takes the house offline.

## The setup
- **Primary:** Pi-hole v6 on the Raspberry Pi 4 in Docker, talking to its own **unbound** container, so DNS lookups go straight to the root servers instead of a third-party resolver.
- **Backup:** a second Pi-hole in a Proxmox container. It also runs DHCP and hands out *both* Pi-holes to every device.
- **Sync:** **nebula-sync** copies blocklists, allow lists, groups, clients and local DNS records from the primary to the backup every hour.
- **Monitoring:** Uptime Kuma checks both Pi-holes and alerts me if either stops answering.

<figure class="shot"><img src="../../img/pihole-card.jpg" alt="Pi-hole stats card: 75,695 queries, 33,201 blocked (44%), 301,398 domains on the blocklists" loading="lazy" width="794" height="200"><figcaption>The Pi-hole card on my dashboard. Almost half of all lookups in the house get blocked.</figcaption></figure>

Here's what blocking looks like from any device on the network: ad domains answer `0.0.0.0` (nowhere), and normal sites resolve as usual.

```
$ dig doubleclick.net +short
0.0.0.0
$ dig ads.youtube.com +short
0.0.0.0
$ dig wikipedia.org +short
208.80.153.224
```

## Gotchas I hit
- Pi-hole v6 settings set by environment variables are *locked* in the web UI. That's handy for upstream DNS, confusing if you forget.
- Give unbound a **fixed IP** on the Docker network, or Pi-hole's upstream setting breaks on restart.
- A firewall checkbox on the backup container caused a sneaky double-NAT problem over Tailscale. [Full story here](../../journey/dns-double-nat/).

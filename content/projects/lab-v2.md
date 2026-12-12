---
title: Lab v2 upgrades
kind: Homelab iteration
status: building
order: 2
image: img/server.svg
summary: The next version of the lab: a real firewall and managed switch with VLANs, a new AM5 Proxmox host, and an SSD NAS.
tags: [OPNsense, VLANs, Proxmox, NAS, in progress]
---
Version 1.5 of the lab works well, but it's sitting on an ISP router and older hardware. Version 2 is about doing the network properly and refreshing the core machines.

## The plan
| Step | What | Why |
|---|---|---|
| 1 | OPNsense firewall + managed PoE switch | Real control over the network, on a starter budget of about $300 |
| 2 | VLANs: home, lab, IoT | Keep smart-home gadgets and experiments away from family devices |
| 3 | New AM5 Proxmox host | More headroom, lower idle power, and room for a GPU later |
| 4 | SSD NAS | Retire the old TrueNAS box. Quieter, faster, less power |
| 5 | Raspberry Pi 5 for DNS + ICE BOX | Frees the Pi 4 and touchscreen to go back into the [Jawalle robot](../jawalle/) |

## Where it stands
- Hardware research is done, with AI help comparing options.
- The firewall and switch setup will be done as a hands-on walkthrough, because I want to *understand* it, not just have it.
- Updates will land in the [journey log](../../journey/) as each step happens.

## Why it matters for off-grid
Every watt counts on battery. Lower idle power on the new host and NAS directly means more hours of runtime later. See [My homelab](../../homelab/) for the full roadmap.

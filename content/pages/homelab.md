---
title: My homelab
summary: The hardware, what runs where, the versions it's been through, and where it's heading.
---
A homelab is never "done". Mine has already been through a few shapes, and the next ones are planned. Here's the tour. Private details like IP addresses and passwords are left out on purpose.

## Lab versions

<div class="iterations">
<div class="iter"><div class="v">v0<small class="chip paused">WHERE IT STARTED</small></div><div><h3>Jawalle, the desktop AI robot</h3><p>Earlier in 2026: a 3D-printed AI assistant robot on tracks, planned with Claude on my phone. The Mark 1 parts arrived in October and are being wired on breadboards. Its Pi 4 and touchscreen are on loan to the lab today. It got me into Raspberry Pis, Linux and building with AI. <a href="../projects/jawalle/">More about Jawalle →</a></p></div></div>
<div class="iter"><div class="v">v1<small class="chip active">DONE</small></div><div><h3>Getting it running</h3><p>One Proxmox host, an older TrueNAS box for storage, a Raspberry Pi, and the consumer router from the ISP. Learning the basics: VMs vs containers, backups, Docker, Tailscale for remote access.</p></div></div>
<div class="iter now"><div class="v">v1.5<small class="chip live">NOW</small></div><div><h3>Making it reliable, and usable by the whole house</h3><ul><li>Two Pi-holes: the Pi as primary with its own recursive DNS (unbound), and the Proxmox container as backup. Settings sync automatically.</li><li>Uptime monitoring, plus a Homepage dashboard and desktop gauges in one cyan HUD style.</li><li>An offline library (Kiwix) with medical, repair, water and food references.</li><li><a href="../projects/ice-box/">ICE BOX</a>: an emergency screen the rest of the household can actually use.</li></ul></div></div>
<div class="iter"><div class="v">v2<small class="chip building">IN PROGRESS</small></div><div><h3>Proper network and new core hardware</h3><ul><li>A dedicated OPNsense firewall and a managed PoE switch, with VLANs to keep home, lab and IoT apart.</li><li>Moving the Proxmox host to a new AM5 build.</li><li>Replacing the old TrueNAS box with an SSD-based NAS.</li><li>A Raspberry Pi 5 takes over DNS and ICE BOX, so the Pi 4 can go back into the Jawalle robot.</li></ul></div></div>
<div class="iter"><div class="v">v3<small class="chip planned">PLANNED</small></div><div><h3>Off-grid ready</h3><ul><li>UPS and a portable solar generator, with ICE BOX showing battery hours left and what to shut down.</li><li>Meshtastic radios for messaging when phones are down.</li><li>Two wall screens: a <b>home panel</b> where ICE BOX lives full-time, and a <b>system monitor</b> panel just for me. Today one screen does both, with a toggle.</li><li>Local AI running on a new GPU, answering questions from the offline library.</li></ul></div></div>
</div>

<figure class="shot"><img src="../img/lab-wall-panel.jpg" alt="Wall screen monitor panel: Proxmox host, Docker VM and Pi gauges, plus health tiles for each service" loading="lazy" width="1600" height="960"><figcaption>The little wall screen by the Pi: the whole lab at a glance. Addresses are swapped for role names.</figcaption></figure>

## What runs where

| Box | Role | What runs on it |
|---|---|---|
| Proxmox host | The main server | Backup Pi-hole (LXC), a Docker VM (Uptime Kuma and other services), Homepage dashboard, media servers |
| TrueNAS box | Storage (retiring in v2) | ZFS pools for media and backups, NFS shares for the offline library |
| Raspberry Pi 4 (on loan from the robot) | Always-on helper | Primary Pi-hole + unbound, Pi-hole settings sync, the ICE BOX server, and a small touchscreen in kiosk mode |
| Home Assistant | Home automation | Lights, presence, weather, phone notifications, ICE BOX alerts |
| Desktop (CachyOS, KDE) | Where I work | Conky HUD gauges, a live video wallpaper, and Claude Code |
| Tailscale | Remote access | Reach the lab from anywhere without opening ports |

<figure class="diagram">
<svg viewBox="0 0 760 300" role="img" aria-label="Diagram: internet to ISP gateway to home network; Proxmox host, TrueNAS, Raspberry Pi and Home Assistant on the network; Tailscale for remote access">
<style>.b{fill:#041e2a;stroke:#00d8ff;stroke-width:1.5}.t{fill:#d7f6ff;font:13px DejaVu Sans Mono,monospace}.s{fill:#8fbccb;font:11px DejaVu Sans Mono,monospace}.l{stroke:#00d8ff;stroke-opacity:.55;stroke-width:1.5;fill:none}.h{stroke:#8cf7ff}</style>
<rect class="b" x="300" y="12" width="160" height="40" rx="6"/><text class="t" x="380" y="37" text-anchor="middle">Internet</text>
<rect class="b" x="300" y="82" width="160" height="40" rx="6"/><text class="t" x="380" y="102" text-anchor="middle">ISP gateway</text><text class="s" x="380" y="116" text-anchor="middle">v2: + OPNsense</text>
<path class="l" d="M380 52 V82 M380 122 V150 M90 150 H670 M90 150 V180 M280 150 V180 M480 150 V180 M670 150 V180"/>
<rect class="b" x="20" y="180" width="140" height="56" rx="6"/><text class="t" x="90" y="203" text-anchor="middle">Proxmox host</text><text class="s" x="90" y="221" text-anchor="middle">VMs · LXCs · Docker</text>
<rect class="b" x="210" y="180" width="140" height="56" rx="6"/><text class="t" x="280" y="203" text-anchor="middle">TrueNAS</text><text class="s" x="280" y="221" text-anchor="middle">storage · library</text>
<rect class="b h" x="410" y="180" width="140" height="56" rx="6"/><text class="t" x="480" y="203" text-anchor="middle">Raspberry Pi 4</text><text class="s" x="480" y="221" text-anchor="middle">DNS · ICE BOX</text>
<rect class="b" x="600" y="180" width="140" height="56" rx="6"/><text class="t" x="670" y="203" text-anchor="middle">Home Assistant</text><text class="s" x="670" y="221" text-anchor="middle">lights · alerts</text>
<text class="s" x="380" y="276" text-anchor="middle">Tailscale connects phones and laptops from anywhere · two Pi-holes answer DNS for everything</text>
</svg>
<figcaption>The current shape of the lab (v1.5). The firewall and switch from v2 will sit between the gateway and everything else.</figcaption>
</figure>

## The off-grid goal

The big goal is a lab that keeps the house informed, connected and useful **with no internet and no grid power**. Progress so far:

{{milestones}}

## Lessons so far
- **Redundancy beats cleverness.** Two plain Pi-holes saved me more headaches than any fancy setup.
- **Write it down.** Every fix in my [journey log](../journey/) started as "I'll remember this". I didn't.
- **Build for the person who didn't build it.** That idea became [ICE BOX](../projects/ice-box/), my favorite project so far.

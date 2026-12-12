---
title: Pick a distro
summary: Linux comes in many versions called distributions. For your first one, choose something stable, popular and boring, in the best way.
---
A **distribution** ("distro") is Linux plus a set of apps, a look, and a team that keeps it updated. They all share the same core, and the skills carry over between them, so there is no wrong first choice. There are just easier ones.

[← Back to Linux help](../linux/)

## What I run
I use three distros right now, each picked for its job:
- **[CachyOS](https://cachyos.org)** on my main laptop: Arch-based, fast, always up to date. My "tinkering" system, and not where I'd start a beginner.
- **[Linux Mint Xfce](https://linuxmint.com)** on a little Chromebook: light, calm, and it just works on modest hardware. It turned a laptop built for a browser into a real computer.
- **[Ubuntu](https://ubuntu.com/desktop)** on a separate laptop I look after for my church. Stable, familiar, and easy for other people to use, with the biggest pile of help online when something comes up.

That's the whole idea of this page: pick the distro that fits the job and the person using it.

## Two words worth knowing
- **LTS (long-term support):** a version that gets security updates for years without big changes. The most **stable** choice, and what I recommend first.
- **Rolling release:** always the newest software, updated constantly. Exciting, and it occasionally needs fixing. Save it for later.

You'll also see **desktop environments** (Cinnamon, GNOME, KDE Plasma, Xfce). That's just the look and feel: the taskbar, menus and windows. Pick whatever feels comfortable. You can try them all on a live USB.

## For your first desktop

| Distro | Why pick it | Feels like |
|---|---|---|
| **[Linux Mint](https://linuxmint.com)** (Cinnamon) | My top pick for beginners. Calm, stable, everything works out of the box, built-in backup snapshots | Windows 7/10 |
| **[Ubuntu LTS](https://ubuntu.com/desktop)** | The most popular. The most guides and answers online for any problem | Its own style, a bit like macOS |
| **[Zorin OS](https://zorin.com/os/)** | Made for people coming from Windows | Windows 10/11 |
| **[Fedora Workstation](https://fedoraproject.org/workstation/)** | Newer software, very polished, still stable. Upgrades about once a year | Clean and modern |
| **[Pop!_OS](https://system76.com/pop/)** | Good if you have an **NVIDIA** graphics card (it has an install image with the drivers included) | Modern, keyboard-friendly |

**Not sure?** Pick **Linux Mint**. If you like it, you can stay forever.

## For an older or slower computer
- **[Linux Mint Xfce](https://linuxmint.com)**: the same friendly Mint, lighter on resources. I run it myself.
- **[Xubuntu](https://xubuntu.org)** or **[Lubuntu](https://lubuntu.me)**: Ubuntu with very light desktops.

Linux often brings a 10-year-old laptop back to life. That's a great first project.

### Got a Chromebook?
That's how I run Mint Xfce. There are two ways:
- **The easy way: [Linux on ChromeOS](https://chromeos.dev/en/linux).** Most Chromebooks can turn on a built-in Linux environment in Settings and run Linux apps next to ChromeOS. Nothing to erase. It's great for learning the terminal.
- **The full way: replace ChromeOS.** Many Chromebooks can run a regular distro like Mint, but they first need new **firmware** (the startup software) from the [MrChromebox project](https://mrchromebox.tech). This **erases ChromeOS**, and it involves a small **hardware step**, so it's a more advanced job. Try a regular laptop first if you're brand new.

#### Replacing ChromeOS, step by step
This is how my Chromebook went from ChromeOS to Mint. The [MrChromebox docs](https://docs.mrchromebox.tech) are the real instructions. Read the page for each step before you do it.

1. **Check your model is supported.** Find it on the **[supported devices list](https://docs.mrchromebox.tech/docs/supported-devices.html)**. The **[Getting Started guide](https://docs.mrchromebox.tech/docs/getting-started.html)** shows how to identify your exact model (Chromebooks go by a "board name").
2. **Make a ChromeOS recovery USB first.** It's your way back if you change your mind. Use Google's **[Chromebook Recovery Utility](https://chromewebstore.google.com/detail/chromebook-recovery-utili/pocpnlppkickgojjlmhdmidojbmbodfm)**, and see **[Recover your Chromebook](https://support.google.com/chromebook/answer/1080595)**.
3. **Turn on Developer Mode.** This erases everything stored on the Chromebook. See **[Developer Mode](https://docs.mrchromebox.tech/docs/boot-modes/developer.html)**.
4. **Disable firmware write protection: the hardware step.** The firmware chip is locked, and unlocking it is physical. Depending on the model's age, you'll **remove a special screw** inside the case, **disconnect the battery** and run from the charger, or use a **debug cable** (SuzyQable). See **[what write protection is](https://docs.mrchromebox.tech/docs/firmware/wp/)** and **[how to disable it on your model](https://docs.mrchromebox.tech/docs/firmware/wp/disabling.html)**. Unplug the charger before opening the case, and be gentle with ribbon cables.
5. **Flash the new firmware** with the **[Firmware Utility Script](https://docs.mrchromebox.tech/docs/fwscript.html)**. For a Linux-only machine you'll usually want the **UEFI Full ROM**. **[Firmware types](https://docs.mrchromebox.tech/docs/firmware/types.html)** explains the choices. **Say yes when it offers to back up the original firmware to a USB stick**, and keep that stick safe.
6. **Install Linux** from a USB stick, exactly like on any PC: [make a USB stick](../linux-try-it/), then [install](../linux-install/#bare-metal-linux-only).
7. **Fix the leftovers.** Some Chromebooks need extra steps for audio or the special keys. The **[Chrultrabook docs](https://docs.chrultrabook.com/docs/installing/installing-linux.html)** cover them model by model.

**If something goes wrong:**
- The **[Unbricking guide](https://docs.mrchromebox.tech/docs/support/unbricking/)** brings a Chromebook back from a bad flash, including **[with a SuzyQable](https://docs.mrchromebox.tech/docs/support/unbricking/unbrick-suzyq.html)**.
- Read the **[MrChromebox FAQ](https://docs.mrchromebox.tech/docs/faq.html)** first, then ask on the **[Chrultrabook forum](https://forum.chrultrabook.com)**.

> [!NOTE]
> Opening the case can void a warranty. A Chromebook that's out of warranty, or that no longer gets ChromeOS updates, is the perfect candidate. That's exactly when Linux gives it a second life.

## For a home server
For a machine that runs services 24/7, with no screen needed most of the time:
- **[Debian](https://www.debian.org)**: rock solid, the base for many other distros. My choice for "set it and forget it".
- **[Ubuntu Server LTS](https://ubuntu.com/server)**: the same idea, with the biggest pile of guides.
- **[Proxmox VE](https://www.proxmox.com/en/products/proxmox-virtual-environment/overview)**: turns a computer into a host for many virtual machines and containers. It's what my main server runs, but get comfortable with a regular distro first.
- **Raspberry Pi OS**: for a Raspberry Pi. It has its own page: **[Raspberry Pi help →](../linux-raspberry-pi/)**

## Popular distros and what they're for
A bigger map, for when you're curious what else is out there. **Bold** means beginner-friendly.

| Distro | Main use | Based on | Release style |
|---|---|---|---|
| **[Linux Mint](https://linuxmint.com)** | Everyday desktop, Windows switchers | Ubuntu | LTS |
| **[Ubuntu](https://ubuntu.com/desktop)** | Everyday desktop, laptops, development | Debian | LTS + 6-month releases |
| **[Zorin OS](https://zorin.com/os/)** | Windows switchers, schools, offices | Ubuntu | LTS |
| **[Fedora Workstation](https://fedoraproject.org/workstation/)** | Modern desktop, developers | Independent (Red Hat community) | About every 6 months |
| **[Pop!_OS](https://system76.com/pop/)** | Desktop, NVIDIA and gaming laptops, developers | Ubuntu | LTS |
| **[elementary OS](https://elementary.io)** | A simple, macOS-like desktop | Ubuntu | LTS |
| **[Xubuntu](https://xubuntu.org) / [Lubuntu](https://lubuntu.me)** | Older and low-power computers | Ubuntu | LTS |
| [KDE neon](https://neon.kde.org) | The newest KDE Plasma desktop on a stable base | Ubuntu | LTS base, fresh desktop |
| [openSUSE](https://www.opensuse.org) | Desktop or server. Leap is stable, Tumbleweed is rolling | Independent | Fixed or rolling |
| [Debian](https://www.debian.org) | Servers, and very stable desktops | Independent | About every 2 years |
| [Ubuntu Server](https://ubuntu.com/server) | Home and cloud servers | Debian | LTS |
| [AlmaLinux](https://almalinux.org) / [Rocky Linux](https://rockylinux.org) | Business-style servers (Red Hat compatible) | Red Hat Enterprise Linux | Long-term |
| [Proxmox VE](https://www.proxmox.com/en/products/proxmox-virtual-environment/overview) | Hosting virtual machines and containers (homelab core) | Debian | Stable |
| [TrueNAS Community Edition](https://www.truenas.com/truenas-community-edition/) | Network storage (NAS) appliance | Debian | Stable |
| [Alpine Linux](https://www.alpinelinux.org) | Tiny containers and appliances | Independent | Stable |
| [Bazzite](https://bazzite.gg) | Gaming PCs and handhelds, console-like | Fedora | Image-based updates |
| [Arch Linux](https://archlinux.org) | Building your system your way, learning the internals | Independent | Rolling |
| [CachyOS](https://cachyos.org) | Fast, tuned Arch with an easy installer | Arch | Rolling |
| [EndeavourOS](https://endeavouros.com) | Arch with a friendly installer and community | Arch | Rolling |
| [Manjaro](https://manjaro.org) | Arch-based desktop with delayed, tested updates | Arch | Rolling (held back) |
| [NixOS](https://nixos.org) | The whole system described in one config file | Independent | 6-month + rolling |

[DistroWatch](https://distrowatch.com) tracks hundreds more, if you want to keep exploring.

## Save these for later
- **Arch Linux** and its relatives (like CachyOS, which I use daily): fast and fully customizable, but you're expected to fix things yourself. Wonderful for a second or third distro.
- **Anything with no recent updates, or that you only found in a random video.** Stick to the well-known names while you learn.

## Will it work on my computer?
Most PCs from the last 10 to 15 years run Linux fine. A comfortable minimum:
- A **64-bit** processor (almost everything since about 2010).
- **4 GB of RAM** to run, **8 GB** to be comfortable.
- **25 to 50 GB** of free disk space for an install.

The one real test is the **live USB** in the next step: if your Wi-Fi, sound, screen and touchpad work there, they'll work after you install.

## Docs, wikis and forums
Bookmark the official help for your distro. These are where the good answers live:

| Distro | Official docs / wiki | Community forum |
|---|---|---|
| Linux Mint | [Mint documentation](https://linuxmint.com/documentation.php) | [Linux Mint Forums](https://forums.linuxmint.com) |
| Ubuntu | [Ubuntu Desktop docs](https://documentation.ubuntu.com/desktop/en/latest/) | [Ask Ubuntu](https://askubuntu.com) |
| Fedora | [Fedora Docs](https://docs.fedoraproject.org) | [Fedora Discussion](https://discussion.fedoraproject.org) |
| Debian | [Debian Wiki](https://wiki.debian.org) | (linked from the wiki) |
| Arch, CachyOS and friends | [ArchWiki](https://wiki.archlinux.org), [CachyOS Wiki](https://wiki.cachyos.org) | (linked from each site) |

> [!NOTE]
> **The [ArchWiki](https://wiki.archlinux.org) is useful no matter what you run.** It's one of the best Linux references anywhere. Most of it applies to every distro, so you'll end up there often.

**Next:** [Make a USB stick and try it →](../linux-try-it/)

---
title: Raspberry Pi help
summary: A tiny, cheap Linux computer that's perfect for learning and for your first home server. What to buy, how to set it up, and where to learn more.
---
A **Raspberry Pi** is a credit-card-sized computer that runs Linux. It sips power, costs little, and is very hard to break, which makes it the best way to learn Linux on real hardware. My Pi 4 runs my home's DNS ad blocking and [ICE BOX](../projects/ice-box/), around the clock.

[← Back to Linux help](../linux/)

## Which Pi?

| Model | Good for |
|---|---|
| **Raspberry Pi 5** | The fastest. A small desktop, a home server, or several services at once. Can use a fast NVMe SSD with an add-on board |
| **Raspberry Pi 4** | Still great: DNS ad blocking, Home Assistant, dashboards, kiosks. Mine runs 24/7 |
| **Raspberry Pi 500 / 400** | A Pi built into a keyboard. Plug into a TV or monitor and you have a computer. Great for kids and learning |
| **Raspberry Pi Zero 2 W** | Tiny and low-power, for small single-purpose gadgets |
| Raspberry Pi **Pico** | Not a Linux computer: a microcontroller for electronics projects (programmed in MicroPython or C) |

See them all on the official [Raspberry Pi products page](https://www.raspberrypi.com/products/).

## What you need
- **The official power supply** for your model: the 27 W USB-C one for a Pi 5, the 15 W one for a Pi 4. Most "weird" Pi problems are a weak phone charger.
- **A microSD card**, 32 GB or bigger, from a known brand (look for the **A2** rating). A USB or NVMe SSD is faster and lasts longer for servers.
- **Cooling:** the official **Active Cooler** for a Pi 5, or a case with a heatsink or fan.
- **A case**, so nothing touches the bare board.
- For a desktop: a **micro-HDMI** cable (Pi 4 and 5 use micro, not full-size), a keyboard and a mouse. A server needs none of these.

**Buy from an approved reseller:** the products page lists them for your country. **[Adafruit](https://www.adafruit.com/category/105)** is a great one in the US, with kits, cases, add-on boards and excellent tutorials.

## Set it up with Raspberry Pi Imager
**[Raspberry Pi Imager](https://www.raspberrypi.com/software/)** is the official tool, and the easiest way to start:
1. Install Imager on your regular computer (Windows, Mac or Linux).
2. Choose your **Pi model**, then the **operating system**, then your **microSD card**.
3. Use the **customisation** step. Set a **username and password**, your **Wi-Fi**, and turn on **SSH** if you'll control the Pi from another computer. This saves a lot of fiddling later.
4. Write the card, put it in the Pi, and plug in power. The first boot takes a few minutes.

Adafruit's classic walkthrough, **[Preparing an SD card for your Raspberry Pi](https://learn.adafruit.com/adafruit-raspberry-pi-lesson-1-preparing-and-sd-card-for-your-raspberry-pi)**, shows the same idea with pictures.

## Which operating system?

| OS | Use it for |
|---|---|
| **[Raspberry Pi OS](https://www.raspberrypi.com/software/)** (with desktop) | Learning, a small desktop, most projects. The official choice, based on Debian |
| **Raspberry Pi OS Lite** | Servers and gadgets with no screen. Smaller and lighter |
| [Ubuntu for Raspberry Pi](https://ubuntu.com/download/raspberry-pi) | Ubuntu Desktop or Server, if that's what you already know |
| [DietPi](https://dietpi.com) | A very light server OS with an easy menu of popular self-hosted apps |
| [LibreELEC](https://libreelec.tv) | Turning a Pi into a TV media player (Kodi) |
| [Home Assistant OS](https://www.home-assistant.io/installation/raspberrypi) | A dedicated smart-home hub |

All of them are in Raspberry Pi Imager's menu. See the official **[Raspberry Pi OS documentation](https://www.raspberrypi.com/documentation/computers/os.html)** for the details.

## Your first hour on the Pi
- **Update it:** `sudo apt update && sudo apt full-upgrade`, then `sudo reboot`.
- **Settings:** `sudo raspi-config` opens a simple menu for the hostname, interfaces, localization and more. See the **[configuration guide](https://www.raspberrypi.com/documentation/computers/configuration.html)**.
- **Control it from your computer:** `ssh yourname@yourpi.local`. The **[remote access guide](https://www.raspberrypi.com/documentation/computers/remote-access.html)** covers SSH, VNC and more.
- **Change the default password** if you didn't set your own in Imager.

## First projects that teach a lot
- **Network-wide ad blocking** with [Pi-hole](https://docs.pi-hole.net). It's one of the jobs my own Pi does. See my [DNS project](../projects/dns/).
- **A smart-home hub** with [Home Assistant](https://www.home-assistant.io/installation/raspberrypi).
- **A dashboard or kiosk screen** with a small touchscreen, like my [ICE BOX](../projects/ice-box/).
- **Electronics:** LEDs, buttons and sensors on the GPIO pins. [Adafruit Learn](https://learn.adafruit.com/category/raspberry-pi) has hundreds of step-by-step projects.

## Wikis, docs and communities

| Resource | What it is |
|---|---|
| **[Raspberry Pi documentation](https://www.raspberrypi.com/documentation/)** | The official manual: setup, configuration, every model. Start here |
| [Getting started guide](https://www.raspberrypi.com/documentation/computers/getting-started.html) | The official first-time setup walkthrough |
| [Raspberry Pi Forums](https://forums.raspberrypi.com) | The official community, very beginner-friendly |
| **[Adafruit Learn: Raspberry Pi](https://learn.adafruit.com/category/raspberry-pi)** | Hundreds of illustrated projects and tutorials |
| [Adafruit shop: Raspberry Pi](https://www.adafruit.com/category/105) | Boards, kits, cases, displays and add-ons |
| [The MagPi](https://magpi.raspberrypi.com) | The official Raspberry Pi magazine, with free PDF issues full of projects |
| [eLinux RPi Hub](https://elinux.org/RPi_Hub) | The long-running community wiki: hardware details, history, troubleshooting |
| [pinout.xyz](https://pinout.xyz) | An interactive map of the GPIO pins. Keep it open for electronics projects |

> [!NOTE]
> **Power first, then cooling.** If a Pi reboots randomly, corrupts its SD card, or shows a lightning-bolt icon, it's almost always the power supply. Use the official one before you troubleshoot anything else.

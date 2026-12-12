---
title: Install it your way
summary: Four ways to install Linux, from zero risk to the full switch, and the exact precautions for each one.
---
[← Back to Linux help](../linux/)

> [!NOTE]
> **Before any real install: back up.** Photos, documents, anything you'd miss, onto an external drive or cloud storage. Installers are reliable, but a backup turns any mistake into a minor annoyance instead of a loss.

## Virtual machine (the safest practice)
A **virtual machine** (VM) is a pretend computer running in a window on your real one. You can install Linux there, break it, and start over, with zero risk.
- **On Windows:** **VirtualBox** (free), or **Hyper-V** on Windows Pro.
- **On Linux:** **GNOME Boxes** (the simplest) or **virt-manager**.
- Give the VM **2 CPU cores, 4 GB of RAM and 25 GB of disk**, point it at the ISO you downloaded, and install like normal.

This is perfect for learning the installer and the terminal. It won't tell you whether your Wi-Fi and graphics work. The [live USB](../linux-try-it/) does that.

## Thumb drive OS
Linux you can carry in your pocket and plug into almost any PC. There are three levels:

| Level | What happens | Good for |
|---|---|---|
| **Live USB** | Nothing is saved. Every boot is fresh | Testing, rescue, borrowing a computer |
| **Live USB with persistence** | Your files and settings are saved on the stick | A personal Linux on any PC |
| **Full install on a USB drive** | A real install, just on an external drive | A complete portable system |

- **Persistence:** **Rufus** (Windows) has a "persistent partition" slider for Ubuntu and Mint. **Ventoy** supports it with a small add-on file. Simple and safe.
- **Full install on USB:** use a **USB SSD**, not a cheap stick, or it will be very slow. In the installer, choose **"Something else"/manual** and pick the **USB drive** for everything, *including where the boot loader goes*. This is the trickiest option on this page. If you're unsure, stay with persistence.

## Dual boot (Windows and Linux)
Keep Windows **and** have Linux, choosing one each time you start the computer.

**Get Windows ready first:**
1. **Back up.** (Yes, again.)
2. **Save your BitLocker recovery key.** Many Windows 11 PCs encrypt the drive automatically. Changing the disk can make Windows ask for this key, and without it you can be locked out. Find it at **aka.ms/myrecoverykey** while signed in, and write it down or save it somewhere off this computer.
3. **Make space:** right-click Start → **Disk Management** → right-click the C: drive → **Shrink Volume**. Free at least **50 GB** (100 GB is comfortable). Leave it as "Unallocated". Don't format it.
4. **Turn off Fast Startup:** Control Panel → Power Options → *Choose what the power buttons do* → *Change settings that are currently unavailable* → untick **Turn on fast startup**. It can lock the disk in a half-asleep state that Linux can't safely touch.

**Then install Linux:**
1. Boot the [live USB](../linux-try-it/) and start the installer from the desktop.
2. When asked about the disk, choose **"Install alongside Windows"** (Ubuntu and Mint offer it), or let it use the free space you made.
3. Finish the installer and restart. You'll get a menu (called **GRUB**) to choose Linux or Windows.

**Common surprises:**
- **The clock is wrong in Windows after using Linux.** They store time differently. The easy fix, in Linux: `timedatectl set-local-rtc 1`.
- **A big Windows update makes the computer skip the menu** and go straight to Windows. Open the firmware settings (or the boot menu key) and put the Linux entry (often called "ubuntu" or the distro's name) first again.
- **Install Windows first, then Linux**, if you're ever setting up a fresh machine. Windows doesn't know how to share nicely; Linux does.

## Bare metal (Linux only)
Linux as the only operating system on the computer. This is the cleanest and fastest setup, and the best use for an old laptop or a home-server box.
1. **Back up everything** you want from that computer. **This erases the whole drive.**
2. Boot the live USB and start the installer.
3. Choose **"Erase disk and install"**.
4. **Optional:** tick **encrypt the disk** for a laptop that leaves the house. You'll type a password at every startup. Don't lose it: there's no recovery.
5. Pick your username and a password you'll remember. You'll use that password for admin tasks.

For a **home server**, use a [server distro](../linux-pick-a-distro/#for-a-home-server) the same way. During setup, tick **OpenSSH server** so you can manage it from another computer.

**Next:** [After you install →](../linux-after-install/)

---
title: After you install
summary: The first hour on your new Linux system: updates, drivers, a safety net, apps, and a tiny terminal cheat sheet.
---
[← Back to Linux help](../linux/)

## The first hour
1. **Run updates.** Mint: **Update Manager**. Ubuntu: **Software Updater**. Fedora: **Software → Updates**. Restart when it asks.
2. **Drivers.** Mint: **Driver Manager**. Ubuntu: **Additional Drivers**. They'll offer the right driver for NVIDIA cards and some Wi-Fi chips. On Fedora, NVIDIA drivers come from **RPM Fusion** (enable "third-party repositories" in Software).
3. **Set up snapshots: your undo button.** **Timeshift** (built into Mint, one install away on others) takes a snapshot of the system. If an update or experiment goes wrong, roll back in a few clicks. Set it to keep a few **daily** and **boot** snapshots.
4. **Turn on the firewall.** Mint has a **Firewall** app; on Ubuntu and Mint, `sudo ufw enable` does the same.
5. **Install your apps** from the **Software Manager / App Center**. Many popular apps (Discord, Spotify, OBS, Steam) are there, often as **Flatpaks** from Flathub.

## Don't fear the terminal
You can use Linux for years without it, but a few commands go a long way:

| Command | What it does |
|---|---|
| `sudo apt update && sudo apt upgrade` | Update everything (Mint, Ubuntu, Debian) |
| `sudo dnf upgrade` | Update everything (Fedora) |
| `ls` | List the files in this folder |
| `cd Documents` | Go into a folder (`cd ..` goes back up) |
| `df -h` | How full are my disks? |
| `free -h` | How much memory is in use? |
| `ip a` | My network connections and addresses |
| `man ls` | The manual for any command (`q` to quit) |

`sudo` means "do this as administrator". It asks for your password, and nothing appears while you type it. That's normal.

## Staying safe
- **Only paste commands you understand**, especially ones with `sudo`, or anything like `curl … | sudo bash`. If a guide doesn't explain what a command does, find one that does.
- **Install software from your distro's app store or official sources**, not random websites.
- **Keep updating.** Updates are most of your security.

## Getting help (the right way)
1. **Copy the exact error message** and search for it with your distro's name.
2. **Your distro's forum:** Linux Mint Forums, Ask Ubuntu, Fedora Discussion. Beginners are welcome.
3. **AI assistants** are great at explaining errors and commands. That's how I learned a lot of this. Give them your **distro and version**, **what you did**, and the **full error**. Never paste passwords, keys or your IP addresses, and ask it to **explain each command before you run it**. There's more on how I work with AI on the [AI prompting](../prompting/) page.

## Where to go from here
- Try a few desktop environments or distros on the live USB.
- Turn an old computer into a **home server** and host something small, like a dashboard or a Pi-hole ad blocker. That's how my [homelab](../homelab/) started.
- Keep notes. You'll be the one helping someone else soon.

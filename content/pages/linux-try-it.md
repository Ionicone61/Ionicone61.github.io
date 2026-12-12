---
title: Make a USB stick and try it
summary: Put Linux on a USB stick, start your computer from it, and test-drive everything without installing a thing.
---
This is the most important step, and the safest. A **live USB** runs Linux entirely from the stick. Your hard drive isn't touched, and when you restart without the stick, your computer is exactly as it was.

[← Back to Linux help](../linux/)

## 1. Download the distro
- Get it **only from the official website** of the distro (for example linuxmint.com or ubuntu.com). Never from a random download site.
- You're downloading an **ISO file**, about 3 to 6 GB.
- **Optional, but a good habit:** check the download isn't damaged. The download page lists a **SHA256** "checksum". Compare it with yours:
  - Windows (PowerShell): `Get-FileHash .\linuxmint.iso`
  - Linux or Mac: `sha256sum linuxmint.iso`

  If the long strings of letters and numbers match, the file is good.

## 2. Write it to the USB stick
**This erases the USB stick.** Copy anything on it somewhere else first.

Pick one tool:
- **balenaEtcher** (Windows, Mac, Linux): the simplest. Choose the ISO, choose the stick, click Flash.
- **Rufus** (Windows): fast, with extra options, including saving your changes on the stick (see [thumb drive OS](../linux-install/#thumb-drive-os)).
- **Fedora Media Writer**: for Fedora. It can download and write it in one go.
- **Ventoy**: install it on the stick once, then just **copy ISO files onto it** like normal files, and pick one at boot. Great when you want to try several distros.

Dragging an ISO file onto a stick with File Explorer does **not** work (except with Ventoy). It has to be written with one of these tools.

## 3. Start the computer from the USB stick
Plug in the stick, then restart, and **tap the boot menu key** right as the computer powers on:

| Brand | Boot menu key (usually) |
|---|---|
| Dell | F12 |
| HP | F9 or Esc |
| Lenovo | F12 (or the tiny "Novo" button) |
| Acer, ASUS laptops | F12 or Esc |
| ASUS desktops | F8 |
| MSI | F11 |
| Gigabyte | F12 |
| Mac (Intel) | Hold **Option** |

Choose the entry with your USB stick's name. If it says **UEFI**, pick that one.

**From Windows instead:** hold **Shift** while you click **Restart**, then choose **Use a device → your USB stick**.

### If it doesn't boot
- **Secure Boot:** Mint, Ubuntu, Fedora, Debian and Pop!_OS all work with Secure Boot left **on**. If you get a "security violation" message, try a different stick tool first. Turning Secure Boot off in the firmware settings is a last resort.
- **Still boots straight into Windows:** you missed the key timing. Try again, tapping the key repeatedly from the moment you press power.
- **A black screen after choosing Linux:** often a graphics driver issue (common with NVIDIA). Look for a **"compatibility mode"** or **"safe graphics"** option in the first menu.

## 4. Take it for a test drive
You'll land on a Linux desktop. It may be a little slower than normal, because it's running from USB. Check:
- [ ] **Wi-Fi** connects (top-right or bottom-right corner)
- [ ] **Sound** plays (try a video in the browser)
- [ ] **Screen** looks right, and brightness keys work on a laptop
- [ ] **Touchpad, keyboard, webcam**
- [ ] **Sleep and wake**, if you use a laptop

If everything works, you're ready to install. If something doesn't, try a different distro. Different ones include different drivers.

Nothing you do here is saved. To leave, just shut down, remove the stick, and start the computer normally.

**Next:** [Install it your way →](../linux-install/)

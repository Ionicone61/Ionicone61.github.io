---
title: Bruce wouldn't listen (a KDE keyboard bug, fixed)
date: 2026-12-12
summary: After Bruce moved to my KDE laptop, his Ask box showed up but ignored every key I pressed. Here's how I tracked it down, the fix, and how to fix it yourself if it happens to you.
tags: [desk yeti, kde, debugging, walkthrough]
---
After I brought [Bruce](../../projects/desk-yeti/) over to my main laptop (KDE Plasma), almost everything worked. But one thing didn't: I'd click him, pick **Ask Bruce…**, the chat bubble opened... and nothing I typed showed up. The keyboard worked in every other app. On my other laptop (XFCE) the same Bruce worked fine.

## If this is happening to you: the fix
Update desk-yeti to **v0.3.0 or newer**:
```sh
cd desk-yeti && git pull && ./install.sh     # add --ops if you use ops mode
pkill -f desk-yeti/yeti.py; ~/.local/share/desk-yeti/yeti.py &
```
Then click Bruce, choose **Ask Bruce…**, and type. It should work straight away. The repo's README has a [troubleshooting section](https://github.com/Ionicone61/desk-yeti#troubleshooting) with a few more checks in case it doesn't.

## How we found it
I did this with Claude Code. It was a good lesson in not trusting your first guess.

**Guess #1: KDE's focus-stealing protection.** KDE won't let a window grab the keyboard unless the request comes from something you just clicked. That's a real thing, so the first fix made Bruce pass along the time of your click with the request. A test that opened the Ask box by itself said everything worked... but when I tried it, it still didn't. **The test was checking the wrong thing.**

**Guess #2: an input method eating keys.** Some setups route typing through a helper program (for typing other languages). It wasn't running here, so that wasn't it.

**The real test: do exactly what a person does.** We wrote a test that clicks Bruce, waits for the menu, clicks **Ask Bruce…**, and then types "hi", all with fake mouse and keyboard events. With the old code the result was the same every time: the bubble wasn't active and the box stayed empty. **Now the bug showed up on demand.**

**The cause.** Bruce's speech bubbles are "look, don't type" windows, so they never steal your keyboard while you're working. When you clicked **Ask**, Bruce reused the menu bubble that was already on screen and flipped it to "accepts typing" in place. KDE's window manager only decides which windows may take the keyboard when a window is first shown, so to KDE the bubble was still "no keyboard". XFCE checks again, which is why the other laptop never had the problem.

**The fix.** When the Ask box opens, Bruce now hides the bubble for a moment and shows it again as a typing window. Then KDE hands it the keyboard. The same test then passed 3 times out of 3. While we were in there, we also fixed a smaller bug: an old bubble's "hide in a few seconds" timer could close a newer bubble.

## What I learned
- **Reproduce it the way a person does it.** A shortcut test (opening the box directly) skipped the step that caused the bug.
- **"Works on my other machine" is a clue.** The difference between XFCE and KDE pointed straight at the window manager.
- **Fix it for everyone.** The fix is in the public [desk-yeti v0.3.0](https://github.com/Ionicone61/desk-yeti/releases/tag/v0.3.0) release, with a troubleshooting section in the README. That release also lets you choose what Bruce's alter ego does in ops mode.

---
title: The SOS that went missing
date: 2026-12-23
order: 10
summary: One of Robin's test SOS messages never showed up on the laptop. I still can't prove why, but looking for it turned up three ways Robin could lose a message, and all three are fixed.
tags: [robin, meshtastic, lora, testing, debugging]
---
[Robin](../../projects/robin/) is my pocket emergency helper: a phone app that sends check-ins and an SOS over a small Meshtastic radio, with no cell service. On December 22 he got his first test with real radios. One was paired with my phone, and the other was plugged into Alfred, my [travel laptop](../../projects/control-laptop/).

Check-ins worked. The first SOS set off Alfred's alarm about a second later, and Robin showed the "seen" reply. Then I sent another SOS, and Alfred showed nothing.

<div class="shots"><figure><img src="../../img/robin-sos-seen.png" alt="Robin's SOS screen: SOS is on, Alex saw it, sending your position every 2 minutes, with buttons to text your location, call 911, blink the flashlight, sound the siren and stop the SOS" loading="lazy" width="750" height="760"><figcaption>Sending: someone has seen it</figcaption></figure><figure><img src="../../img/robin-sos-alarm.png" alt="Robin's alarm screen: SOS from Alex, 1.07 miles northeast of you, with buttons Lead me there, I see it, Call 911 and Close" loading="lazy" width="750" height="760"><figcaption>Receiving: the full-screen alarm</figcaption></figure></div>

*Both ends of an SOS when it works. These are screenshots of Robin running with a pretend radio, so the names and locations are made up.*

## What the search found
All of Robin's earlier tests had used a pretend radio, and it was more forgiving than a real one. Claude Code read the radio's firmware, taught the pretend radio the same rules, and found three problems:

| Problem | Fix |
|---|---|
| The radio drops a text sent within 2 seconds of the last one. Robin then waited a full minute to try the SOS again. | Texts are spaced out, and a refused SOS goes again in about 5 seconds |
| "SOS cancelled" was sent only once. If it got lost, everyone else would think the emergency was still on. | It's sent three times |
| If the SOS text failed, Robin still tried to send the location, so a position could arrive with no SOS to explain it. | No location goes out until the radio has the SOS |

## What I still don't know
**The cause of that one missing SOS isn't proven.** The first problem fits, because Alfred's log shows positions from my radio but no SOS. It could also have been lost over the air, or between the radio and the laptop.

Alfred's side was checked too. An SOS with a location, sent through a pretend radio, does set off his alarm. He also logs every packet now, before doing anything else with it, so the next miss should show where it was lost.

## Where it stands
<div class="shots"><figure><img src="../../img/robin-radio.jpg" alt="A small olive-green Meshtastic radio with a tall black antenna, a little screen and two buttons, standing next to a laptop" loading="lazy" width="800" height="1002"><figcaption>One of the two radios (name pixelated)</figcaption></figure><figure><img src="../../img/robin-home.jpg" alt="Robin's home screen on a phone: a big Hold for SOS button, and a radio card that says Connected, your partner heard just now, with check-in buttons" loading="lazy" width="800" height="1002"><figcaption>Robin on my phone, connected to a real radio</figcaption></figure></div>

- **Phone to phone works.** Robin is on two phones, each with its own radio, and our tests between them have gone well.
- **Alfred doesn't count yet.** His radio went to the second phone. Until he has his own and passes a new test, nobody should rely on him to catch an SOS.
- **A locked phone may stay quiet.** The SOS arrives, but the alarm may not show until Robin is opened. For now, the radio's own buzzer covers that.

> [!WARNING]
> Robin is a work in progress and doesn't replace 911. Test it with your own people before you count on it.

If you have a pair of Meshtastic radios, [try Robin](https://ionicone61.github.io/robin-pocket/) and tell me how it goes in [the discussions](https://github.com/Ionicone61/robin-pocket/discussions).

## What I learned
- **A pretend radio only knows the rules you give it.** Test on real hardware early, then teach the pretend one what you learned.
- **Log first, sort later.** Alfred's old log skipped packets he couldn't use, and that left gaps when I needed answers.
- **"Fixed" and "explained" are different.** Three real problems are gone, but I'm keeping this one open.

// Level 1: The USB Invasion, in the Dark Library (the team's NAS HQ).
// Screens are laid end to end; each is at least one view (480) wide. Waves arrive in M3, pickups and
// checkpoints in M4. Adding a level = adding a file like this one.
export const LEVEL1 = {
  id: "usb-invasion", n: 1,
  tough: 1,                     // each level is a little tougher: enemies move and attack this much faster, and hits cost this much more
  backdrop: "library", music: "level", terminal: "CHI",
  boss: { name: "THE BIG WORM", intro: "WARNING! THE BIG WORM" },
  clear: { line: "The Dark Library is safe!", next: 2 },
  name: "The USB Invasion",
  place: "The Dark Library",
  start: { x: 60, y: 214 },
  // waves: each spawns when the one before is gone. side r/l = walks in from the right/left edge, y = depth lane
  screens: [
    { width: 480, waves: [                                                   // 1: worm grubs (teaches move + combo)
      [{ kind: "grub", side: "r", y: 200 }, { kind: "grub", side: "r", y: 236 }],
      [{ kind: "grub", side: "l", y: 190 }, { kind: "grub", side: "r", y: 220 }, { kind: "grub", side: "r", y: 250 }],
    ] },
    { width: 720, checkpoint: 600, pickups: [{ kind: "patch", x: 380, y: 232 }], waves: [                                  // 2: grubs + spam bots (teaches dodging)
      [{ kind: "grub", side: "r", y: 210 }, { kind: "spambot", side: "r", y: 190 }],
      [{ kind: "spambot", side: "r", y: 240 }, { kind: "grub", side: "l", y: 200 }, { kind: "grub", side: "r", y: 225 }],
    ] },
    { width: 720, hazards: [{ kind: "drive", x: 400, lanes: [190, 240, 215] }],
      pickups: [{ kind: "radio", x: 120, y: 205 }], waves: [   // 3: glitches + failing drive
      [{ kind: "glitch", side: "r", y: 210 }, { kind: "grub", side: "l", y: 230 }],
      [{ kind: "glitch", side: "r", y: 190 }, { kind: "glitch", side: "l", y: 240 }, { kind: "spambot", side: "r", y: 215 }],
    ] },
    { width: 480, waves: [], boss: "bigworm" },                              // boss room: The Big Worm
  ],
};

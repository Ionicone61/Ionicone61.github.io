// Level 2: One Job, in the neon city on Bane's circuit board. Junk mail pours in because nobody is blocking it.
export const LEVEL2 = {
  id: "one-job", n: 2, tough: 1.12,
  name: "One Job",
  place: "The Pi District",
  backdrop: "city", music: "city", terminal: "BANE",
  boss: { name: "BANE", intro: "ONE JOB, BANE! WAKE UP!" },
  clear: { line: "Bane is on the job!" },
  start: { x: 60, y: 214 },
  screens: [
    { width: 480, waves: [                                                   // 1: meet the phish (don't take the bait)
      [{ kind: "phish", side: "r", y: 214 }],
      [{ kind: "phish", side: "r", y: 196 }, { kind: "spambot", side: "r", y: 240 }, { kind: "phish", side: "l", y: 226 }],
    ] },
    { width: 720, checkpoint: 600, pickups: [{ kind: "patch", x: 380, y: 232 }],      // 2: the floor starts to heat up
      hazards: [{ kind: "tile", x: 300, y: 196, wait: 1.5 }, { kind: "tile", x: 440, y: 236, wait: 3.2 }, { kind: "tile", x: 580, y: 200, wait: 2.4 }],
      waves: [
        [{ kind: "spambot", side: "r", y: 200 }, { kind: "phish", side: "r", y: 236 }],
        [{ kind: "phish", side: "l", y: 200 }, { kind: "spambot", side: "r", y: 224 }, { kind: "phish", side: "r", y: 246 }],
      ] },
    { width: 720, pickups: [{ kind: "radio", x: 120, y: 205 }],                       // 3: junk from both sides on a hot floor
      hazards: [{ kind: "tile", x: 290, y: 188, wait: 1.0 }, { kind: "tile", x: 380, y: 216, wait: 2.0 }, { kind: "tile", x: 470, y: 244, wait: 3.0 }, { kind: "tile", x: 600, y: 210, wait: 4.0 }],
      waves: [
        [{ kind: "phish", side: "r", y: 200 }, { kind: "phish", side: "l", y: 236 }, { kind: "spambot", side: "r", y: 250 }],
        [{ kind: "spambot", side: "r", y: 192 }, { kind: "spambot", side: "l", y: 240 }, { kind: "phish", side: "r", y: 216 }, { kind: "phish", side: "l", y: 206 }],
      ] },
    { width: 480, waves: [], boss: "bane" },                                 // Bane's place
  ],
};

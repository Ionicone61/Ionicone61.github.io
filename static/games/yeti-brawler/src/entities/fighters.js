// Who you can play as, and what differs between them. Moves and numbers live in systems/combat.js.
export const FIGHTERS = {
  hugo: { name: "Hugo", line: "Keeper of the ICE BOX", special: "ice", meter: "ICE", button: "ICE", ready: "ICE READY!",
          power: "ICE BLOCK", powerLine: "Slides down the lane, hits hard", helper: "ROBIN", helperLine: "Flies in and throws nets",
          pickup: "radio", bar: ["#8fe9ff", "#2a8fe0"] },
  bruce: { name: "Bruce", line: "Night shift on the laptop", special: "ray", meter: "VOLT", button: "RAY", ready: "RAY READY!",
           power: "LIGHTNING RAY", powerLine: "Hits the whole lane at once", helper: "DARK NIGHT", helperLine: "Hammer stuns and freezes",
           pickup: "alert", bar: ["#d9ccff", "#7a5cff"] },
};
export const ORDER = ["hugo", "bruce"];
// Dark Night: Bruce's power-up. 12 seconds, a bit faster, and the hammer instead of fists.
export const DARK = { time: 12, speed: 1.25 };

// Fixed numbers for the whole game. Logical screen is 480 x 270 (16:9); everything is in logical pixels.
export const VIEW_W = 480;
export const VIEW_H = 270;
export const STEP = 1 / 60;            // fixed update step (60 Hz), see systems/loop.js
export const FLOOR_TOP = 168;          // the walkable floor "belt" in screen y (depth axis)
export const FLOOR_BOTTOM = 258;
export const EDGE_PAD = 20;            // how close a fighter may get to the screen edge
// Fighters are drawn this much bigger than the M1 placeholders: big characters filling the screen, like the
// classic arcade brawlers (feel only; every character and background is original, in the comic style).
export const FIGHTER_SCALE = 1.7;
export const PLAYER = {
  walk: 92,        // px/s left-right
  depth: 58,       // px/s up-down on the belt (slower, reads as depth)
  jumpV: 235,      // px/s up at take-off
  gravity: 780,    // px/s^2
};

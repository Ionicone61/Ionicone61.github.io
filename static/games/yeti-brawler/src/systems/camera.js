import { VIEW_W, EDGE_PAD } from "../config.js";

// Screens are laid end to end. The camera follows Bruce to the right, never scrolls back, and can't
// pass the end of the first screen that isn't cleared yet. Once the camera reaches that screen's
// start it is "locked": the fight happens there until the screen is cleared.
export function spans(level) {
  let x = 0;
  return level.screens.map((s) => { const sp = { start: x, end: x + s.width }; x += s.width; return sp; });
}

export function newCamera() { return { x: 0, locked: -1 }; }

export function firstUncleared(level, cleared) {
  for (let i = 0; i < level.screens.length; i++) if (!cleared.has(i)) return i;
  return -1;
}

// Move the camera for this step; returns the x range Bruce may stand in.
export function updateCamera(cam, playerX, level, cleared) {
  const sp = spans(level);
  const end = sp[sp.length - 1].end;
  const open = firstUncleared(level, cleared);
  const maxX = (open === -1 ? end : sp[open].end) - VIEW_W;
  const target = playerX - VIEW_W * 0.42;
  cam.x = Math.max(cam.x, Math.min(target, maxX));          // forward only, up to the barrier
  cam.x = Math.max(0, Math.min(cam.x, end - VIEW_W));
  cam.locked = open !== -1 && cam.x >= sp[open].start - 0.001 ? open : -1;
  return { minX: cam.x + EDGE_PAD, maxX: cam.x + VIEW_W - EDGE_PAD };
}

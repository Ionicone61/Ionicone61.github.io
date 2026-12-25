// Hot floor tiles (level 2: bane's chip runs hot). A tile glows as a warning, burns, then cools off again.
// Step off it or jump. It burns enemies too, except the ones that float.
export const TILE = { w: 64, d: 22, cool: 2.4, warn: 1.0, hot: 1.2, clear: 8 };       // clear = how high you must be to miss it
export const BURN = { dmg: 8, knock: 90, stun: 0.35 };

// wait = seconds until its first warning; once = a boss's trail: it burns one time and is gone
export function newTile(x, y, { wait = TILE.cool, once = false, warn = TILE.warn } = {}) {
  return { kind: "tile", x, y, phase: "cool", t: TILE.cool - wait, once, warn, gone: false, hitIds: new Set() };
}
export function stepTile(h, dt) {
  h.t += dt;
  const next = (phase) => { h.phase = phase; h.t = 0; };
  if (h.phase === "cool" && h.t >= TILE.cool) next("warn");
  else if (h.phase === "warn" && h.t >= h.warn) { h.hitIds = new Set(); next("hot"); }
  else if (h.phase === "hot" && h.t >= TILE.hot) { if (h.once) h.gone = true; next("cool"); }
  return h;
}
export function tileHits(h, b) {
  return h.phase === "hot" && !h.gone && b.z < TILE.clear && Math.abs(b.y - h.y) <= TILE.d / 2 && Math.abs(b.x - h.x) <= TILE.w / 2 + 4;
}

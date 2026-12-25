// Hugo's ice block: slides along the lane it was thrown on, hits every enemy in that lane once, then melts.
export const ICE = { speed: 230, life: 1.6, band: 13 };

let iceId = 700000;
export function newIceBlock(x, y, face, big) {
  return { id: iceId++, kind: "ice", x, y, z: 0, vx: face * ICE.speed, face, big, w: big ? 40 : 28, h: big ? 34 : 24, t: 0, hit: new Set(), gone: false };
}
export function stepIce(b, dt) { b.x += b.vx * dt; b.t += dt; if (b.t >= ICE.life) b.gone = true; return b; }
export function iceHits(b, e) {
  if (b.gone || b.hit.has(e.id) || Math.abs(b.y - e.y) > ICE.band) return false;
  return Math.abs(b.x - e.x) <= (b.w + (e.w || 30)) / 2;
}

// Bruce's lightning ray: the whole lane in front of him at once, each enemy hit once. Big = right after a combo.
export const RAY = { life: 0.35, len: 270, band: 13, bigBand: 24 };
let rayId = 800000;
export function newRay(x, y, face, big) { return { id: rayId++, kind: "ray", x, y, face, big, t: 0, hit: new Set(), gone: false }; }
export function stepRay(r, dt) { r.t += dt; if (r.t >= RAY.life) r.gone = true; return r; }
export function rayHits(r, e) {
  if (r.gone || r.hit.has(e.id) || Math.abs(r.y - e.y) > (r.big ? RAY.bigBand : RAY.band)) return false;
  const ahead = (e.x - r.x) * r.face, half = (e.w || 30) / 2;
  return ahead > -half * 0.5 && ahead - half < RAY.len;
}

// Hardware hazards. Level 1: a failing hard drive at the right edge of screen 3.
// It spins, clicks three times (the "click of death"), marks a floor lane in red, then a bad-sector wave
// runs left along that lane. Step off the lane or jump over it. It hits enemies too.
export const DRIVE = { spin: 3.2, click: 1.0, warn: 0.9, wave: 1.6, speed: 330, front: 16, height: 18, band: 12 };
export const SECTOR = { dmg: 10, knock: 90, stun: 0.4 };

export function newDrive(x, lanes) {
  return { kind: "drive", x, lanes, cycle: 0, lane: lanes[0], phase: "spin", t: 0, waveX: x, hitIds: new Set() };
}

export function stepDrive(h, dt) {
  h.t += dt;
  const next = (phase) => { h.phase = phase; h.t = 0; };
  if (h.phase === "spin" && h.t >= DRIVE.spin) next("click");
  else if (h.phase === "click" && h.t >= DRIVE.click) { h.lane = h.lanes[h.cycle % h.lanes.length]; next("warn"); }
  else if (h.phase === "warn" && h.t >= DRIVE.warn) { h.waveX = h.x; h.hitIds = new Set(); next("wave"); }
  else if (h.phase === "wave") {
    h.waveX -= DRIVE.speed * dt;
    if (h.t >= DRIVE.wave) { h.cycle++; next("spin"); }
  }
  return h;
}

export function driveHits(h, b) {
  if (h.phase !== "wave" || Math.abs(b.y - h.lane) > DRIVE.band || b.z > DRIVE.height) return false;
  return Math.abs(b.x - h.waveX) <= DRIVE.front + (b.w || 30) / 2 - 8;
}

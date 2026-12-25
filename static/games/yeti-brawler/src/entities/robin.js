// Robin: Hugo's fight assistant (Hugo and Bruce's little brother, a feathered yeti cub with his radio). Called by a radio pickup.
// He flies in, stays a while behind Hugo, and throws a net at the nearest enemy every few seconds.
// A netted enemy can't move or attack until it wriggles free. Netting the boss makes it tired. No harm done.
export const ROBIN = { arrive: 1.0, stay: 12, netEvery: 2.2, netRange: 240, netHold: 2.5, netSpeed: 260, flySpeed: 320 };

export function newRobin(p) {
  return { kind: "robin", x: p.x - 260, y: p.y, z: 70, state: "in", t: 0, cool: 0.5, face: 1, gone: false };
}

const BUSY = ["frozen", "deleted", "enter", "netted", "intro", "burrow", "under", "erupt"];

// w = { enemies, nets }
export function stepRobin(r, p, dt, w) {
  r.t += dt;
  const tx = p.x - p.face * 34, ty = p.y - 4, tz = 46 + Math.sin(r.t * 4) * 3;
  const move = (sp) => {
    const dx = tx - r.x, dy = ty - r.y, d = Math.hypot(dx, dy) || 1, v = Math.min(d, sp * dt);
    r.x += (dx / d) * v; r.y += (dy / d) * v; r.z += (tz - r.z) * Math.min(1, dt * 4);
    if (Math.abs(dx) > 2) r.face = dx > 0 ? 1 : -1;
  };
  if (r.state === "in") { move(ROBIN.flySpeed); if (r.t >= ROBIN.arrive) { r.state = "help"; r.t = 0; } }
  else if (r.state === "help") {
    move(ROBIN.flySpeed * 0.6);
    r.cool -= dt;
    if (r.cool <= 0) {
      let best = null, bd = ROBIN.netRange;
      for (const e of w.enemies) {
        if (BUSY.includes(e.state) || e.gone) continue;
        const d = Math.hypot(e.x - r.x, e.y - r.y);
        if (d < bd) { bd = d; best = e; }
      }
      if (best) { w.nets.push({ x: r.x, y: r.y, z: r.z, target: best, t: 0, gone: false, caught: false }); r.cool = ROBIN.netEvery; r.face = best.x > r.x ? 1 : -1; r.throwT = 0.3; }
    }
    r.throwT = Math.max(0, (r.throwT || 0) - dt);
    if (r.t >= ROBIN.stay) { r.state = "out"; r.t = 0; }
  } else if (r.state === "out") {
    r.z += 90 * dt; r.x -= 160 * dt; r.face = -1;
    if (r.t >= 1.2) r.gone = true;
  }
  return r;
}

export function stepNet(n, dt) {
  const e = n.target;
  n.t += dt;
  if (e.gone || BUSY.includes(e.state) && e.state !== "netted" || n.t > 2) { n.gone = true; return n; }
  const tz = (e.h || 30) / 2;
  const dx = e.x - n.x, dy = e.y - n.y, dz = tz - n.z, d = Math.hypot(dx, dy, dz) || 1, v = ROBIN.netSpeed * dt;
  if (d <= Math.max(10, v)) {
    n.caught = true; n.gone = true;
    if (e.boss) { if (["approach", "windup", "ports", "rev"].includes(e.state)) { e.state = "tired"; e.t = 0; } }
    else { e.state = "netted"; e.netT = ROBIN.netHold; e.atk = null; e.wind = 0; e.vx = 0; }
    return n;
  }
  n.x += (dx / d) * v; n.y += (dy / d) * v; n.z += (dz / d) * v;
  return n;
}
export const netHits = (n) => n.caught;

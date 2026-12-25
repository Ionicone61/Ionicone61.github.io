// Combat rules, no drawing. Times in seconds, distances in logical pixels.
// Beaten things are never hurt or killed: at 0 hp they freeze in an ice cube, then delete into pixels.
export const ATTACKS = {
  // Hugo
  jab1: { dmg: 5, startup: 0.05, active: 0.07, recover: 0.10, reach: 40, z: [10, 52], knock: 0, stun: 0.25 },
  jab2: { dmg: 5, startup: 0.05, active: 0.07, recover: 0.10, reach: 40, z: [10, 52], knock: 0, stun: 0.25 },
  jab3: { dmg: 10, startup: 0.08, active: 0.09, recover: 0.22, reach: 46, z: [6, 56], knock: 150, stun: 0.45 },
  kick: { dmg: 8, startup: 0.04, active: 0.30, recover: 0.0, reach: 44, z: [-10, 44], knock: 100, stun: 0.4, air: true },
  // Dark Night (Bruce's power-up): a wide swing that reaches behind him too. It stuns, and small bugs freeze in one blow.
  // boss = damage on the boss, so the hammer helps there without ending the fight
  hammer: { dmg: 20, boss: 9, startup: 0.12, active: 0.12, recover: 0.14, reach: 54, back: 28, band: 24, z: [-6, 70], knock: 110, stun: 1.3 },
  hammer2: { dmg: 24, boss: 12, startup: 0.12, active: 0.14, recover: 0.24, reach: 60, back: 34, band: 26, z: [-6, 74], knock: 190, stun: 1.6 },
  hammerAir: { dmg: 20, boss: 9, startup: 0.05, active: 0.40, recover: 0.0, reach: 50, back: 20, band: 22, z: [-30, 44], knock: 130, stun: 1.3, air: true },
  // enemies (their wind-up tell comes before startup, see entities/enemy.js)
  bite: { dmg: 6, startup: 0.0, active: 0.15, recover: 0.25, reach: 30, z: [0, 30], knock: 60, stun: 0.35 },
  dash: { dmg: 7, startup: 0.0, active: 0.30, recover: 0.30, reach: 26, z: [0, 44], knock: 120, stun: 0.4 },
  nip: { dmg: 7, startup: 0.0, active: 0.18, recover: 0.3, reach: 40, z: [0, 44], knock: 80, stun: 0.35 },
  mail: { dmg: 8, knock: 50, stun: 0.3 },
  // Hugo's power move: the wind-up ("ice") throws a sliding ice block; ice_hit / iceBig are what the block does
  ice: { dmg: 0, startup: 0.25, active: 0.05, recover: 0.25, reach: 0, z: [0, 0], knock: 0, stun: 0 },
  ice_hit: { dmg: 22, knock: 190, stun: 0.6 },
  iceBig: { dmg: 40, knock: 250, stun: 0.8 },
  // Bruce's power move: instant and long, a little weaker than the ice, but it leaves them dazed
  ray: { dmg: 0, startup: 0.25, active: 0.35, recover: 0.15, reach: 0, z: [0, 0], knock: 0, stun: 0 },
  ray_hit: { dmg: 20, knock: 60, stun: 1.0 },
  rayBig: { dmg: 34, knock: 120, stun: 1.3 },
};
export const NEXT = { jab1: "jab2", jab2: "jab3", hammer: "hammer2" };
export const isSpecial = (name) => name === "ice" || name === "ray";
export const COMBO_WINDOW = 0.3;    // time after an attack ends in which the next press still chains
export const DEPTH_BAND = 12;       // hits only land when attacker and target are this close on the depth axis
export const FREEZE_TIME = 0.9;     // seconds in the ice cube
export const DELETE_TIME = 0.5;     // seconds of pixel pop
const FRICTION = 900;               // px/s^2 slowing a knockback slide

let nextId = 1;
export function newBody(kind, x, y, hp, w = 36, h = 44) {
  return { id: nextId++, kind, x, y, z: 0, vx: 0, hp, maxHp: hp, w, h, state: "idle", t: 0, stun: 0, face: -1, gone: false };
}

export function attackPhase(a, t) {
  if (t < a.startup) return "startup";
  if (t < a.startup + a.active) return "active";
  if (t < a.startup + a.active + a.recover) return "recover";
  return "done";
}

export function canHit(attacker, target) {
  const atk = attacker.atk;
  if (!atk || target.gone || target.state === "frozen" || target.state === "deleted") return false;
  const a = ATTACKS[atk.name];
  if (!a.dmg || attackPhase(a, atk.t) !== "active" || atk.hit.has(target.id)) return false;
  if (Math.abs(attacker.y - target.y) > (a.band || DEPTH_BAND)) return false;
  const near = a.back ? -a.back : 4, far = 4 + a.reach;          // back = how far a swing also reaches behind
  const x0 = attacker.face > 0 ? attacker.x + near : attacker.x - far;
  const x1 = attacker.face > 0 ? attacker.x + far : attacker.x - near;
  const hw = (target.w || 22) / 2;
  if (x1 < target.x - hw || x0 > target.x + hw) return false;
  const z0 = attacker.z + a.z[0], z1 = attacker.z + a.z[1];
  return !(z1 < target.z || z0 > target.z + (target.h || 26));
}

// face = which way the attacker faces (+1 right / -1 left): knockback pushes that way
export function applyHit(target, a, face) {
  target.hp = Math.max(0, target.hp - a.dmg);
  if (target.state === "netted") {               // caught in Robin's net: hits count, the net holds
    target.flash = 0.12;
    if (target.hp === 0) { target.state = "frozen"; target.t = 0; target.vx = 0; }
    return;
  }
  if (target.hp === 0) { target.state = "frozen"; target.t = 0; target.vx = 0; return; }
  target.state = "hurt"; target.t = 0; target.stun = a.stun; target.vx = face * a.knock;
  target.face = -face;
}

export function stepBody(b, dt) {
  b.t += dt;
  if (b.vx) {
    b.x += b.vx * dt;
    const s = Math.sign(b.vx), v = Math.abs(b.vx) - FRICTION * dt;
    b.vx = v > 0 ? s * v : 0;
  }
  if (b.state === "hurt") { b.stun -= dt; if (b.stun <= 0 && !b.vx) { b.state = "idle"; b.t = 0; } }
  else if (b.state === "frozen" && b.t >= FREEZE_TIME) { b.state = "deleted"; b.t = 0; }
  else if (b.state === "deleted" && b.t >= DELETE_TIME) b.gone = true;
  return b;
}

// Hugo getting hit. A short safe moment follows every hit. At 0 Uptime he reboots (blinks back in full)
// and uses a life; with no lives left the system is "halted" until the player continues. Nobody dies.
// Returns false when the hit didn't count.
export function hurtPlayer(p, a, face) {
  if (p.invulnT > 0 || p.rebootT > 0 || p.state === "halted") return false;
  p.atk = null; p.queued = false;
  const dmg = Math.round(a.dmg * (p.tough || 1));                    // later levels hit a little harder
  p.taken = (p.taken || 0) + dmg;
  p.hp = Math.max(0, p.hp - dmg);
  if (p.hp === 0) {
    p.lives = Math.max(0, (p.lives ?? 3) - 1); p.dark = 0;
    if (p.lives === 0) { p.state = "halted"; p.vx = 0; p.t = 0; return true; }
    p.hp = p.maxHp; p.rebootT = 1.2; p.reboots = (p.reboots || 0) + 1; p.invulnT = 2.0;
    p.state = p.z > 0 ? "jump" : "idle"; p.vx = 0; return true;
  }
  p.state = "hurt"; p.stun = a.stun; p.vx = face * a.knock; p.invulnT = 0.8; p.t = 0;
  return true;
}

// CONTINUE after a halt: back in place with 3 lives (unlimited continues; it's a game for 13 and up, not a coin-op)
export function continuePlayer(p) {
  p.lives = 3; p.hp = p.maxHp; p.state = "idle"; p.t = 0; p.invulnT = 2.5; p.rebootT = 0;
  p.continues = (p.continues || 0) + 1;
}

// junk mail thrown by spam bots: flies straight along its lane, can be punched out of the air
let mailId = 100000;
export function newMail(x, y, face) {
  return { id: mailId++, kind: "mail", x, y, z: 26, vx: face * 110, w: 16, h: 12, t: 0, state: "idle", gone: false };
}
export function stepMail(m, dt) { m.x += m.vx * dt; m.t += dt; if (m.t > 2.6) m.gone = true; return m; }
export function mailHits(m, p) {
  if (m.gone || Math.abs(m.y - p.y) > DEPTH_BAND) return false;
  if (Math.abs(m.x - p.x) > (m.w + (p.w || 40)) / 2) return false;
  return m.z + m.h >= p.z && m.z <= p.z + (p.h || 54);
}

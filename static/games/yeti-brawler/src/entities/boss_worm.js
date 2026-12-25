// Level 1 boss: The Big Worm, a huge USB worm made of drive-platter segments.
// Moves: lunge (long "!" wind-up, fast slam along its lane, then it's tired = your window),
// burrow (dives, a crack follows Hugo, then it erupts under him), and at half Uptime it calls 2 worm grubs.
// Jabs don't stagger it (it's big) but every hit counts. At 0 it freezes in a giant ice cube like everyone else.
import { ATTACKS } from "../systems/combat.js";
import { FLOOR_TOP, FLOOR_BOTTOM } from "../config.js";

export const BOSS = {
  hp: 180, speed: 38, depth: 30, spacing: 90, intro: 1.6, windup: 0.8, lunge: 0.5, lungeSpeed: 300, tired: 1.1,
  burrow: 0.6, under: 1.6, lock: 0.6, underSpeed: 480, erupt: 0.6, burrowEvery: 9, w: 70, h: 56,
  recoilGap: 66, recoilSpeed: 240,   // after a lunge it slides back off Hugo, so it never sits on top of him
};
ATTACKS.slam = { dmg: 12, startup: 0, active: BOSS.lunge, recover: 0, reach: 40, z: [0, 50], knock: 170, stun: 0.5 };
ATTACKS.erupt = { dmg: 10, startup: 0.1, active: 0.25, recover: 0.25, reach: 0, z: [0, 60], knock: 130, stun: 0.5, around: 34 };

let bossId = 900000;
export function newBigWorm(x, y) {
  return { id: bossId++, kind: "bigworm", boss: true, x, y, z: 0, vx: 0, hp: BOSS.hp, maxHp: BOSS.hp, w: BOSS.w, h: BOSS.h,
           state: "intro", t: 0, face: -1, gone: false, atk: null, flash: 0, called: false, nextBurrow: BOSS.burrowEvery, wind: 0 };
}

export function hitBoss(b, a) {
  if (["intro", "burrow", "under", "frozen", "deleted"].includes(b.state)) return false;
  b.hp = Math.max(0, b.hp - a.dmg); b.flash = 0.12;
  if (b.hp === 0) { b.state = "frozen"; b.t = 0; b.atk = null; }
  return true;
}

// w = { spawn: [] (grubs to add), rand, view }
export function stepBoss(b, p, dt, w) {
  b.t += dt; b.flash = Math.max(0, b.flash - dt);
  const to = (s) => { b.state = s; b.t = 0; };
  if (b.state === "frozen") { if (b.t >= 1.6) to("deleted"); return b; }
  if (b.state === "deleted") { if (b.t >= 0.9) b.gone = true; return b; }
  if (b.state === "intro") { if (b.t >= BOSS.intro) to("approach"); return b; }
  if (!b.called && b.hp <= BOSS.hp / 2) {
    b.called = true;
    w.spawn.push({ kind: "grub", x: b.x + 40, y: FLOOR_TOP + 12 }, { kind: "grub", x: b.x + 40, y: FLOOR_BOTTOM - 8 });
  }
  b.nextBurrow -= dt;
  const side = Math.sign(b.x - p.x) || 1;
  if (b.state === "approach") {
    b.face = -side;
    if (b.nextBurrow <= 0) { to("burrow"); b.nextBurrow = BOSS.burrowEvery; return b; }
    const dx = p.x + side * BOSS.spacing - b.x, dy = p.y - b.y;
    b.x += Math.sign(dx) * Math.min(Math.abs(dx), BOSS.speed * dt);
    b.y += Math.sign(dy) * Math.min(Math.abs(dy), BOSS.depth * dt);
    if (Math.abs(p.x + side * BOSS.spacing - b.x) < 12 && Math.abs(p.y - b.y) < 5) to("windup");
  } else if (b.state === "windup") {
    if (b.t >= BOSS.windup) { to("lunge"); b.atk = { name: "slam", t: 0, hit: new Set() }; }
  } else if (b.state === "lunge") {
    b.atk.t += dt; b.x += b.face * BOSS.lungeSpeed * dt;
    if (b.t >= BOSS.lunge) { b.atk = null; to("tired"); }
  } else if (b.state === "tired") {
    const gap = Math.abs(b.x - p.x);
    if (gap < BOSS.recoilGap && Math.abs(b.y - p.y) < 30) {
      let dir = Math.sign(b.x - p.x) || -b.face;
      const edge = p.x + dir * BOSS.recoilGap;                       // no room on that side: go to the other one
      if (edge < w.view.minX + 20 || edge > w.view.maxX - 10) dir = -dir;
      const to = p.x + dir * BOSS.recoilGap, d = to - b.x;
      b.x += Math.sign(d) * Math.min(Math.abs(d), BOSS.recoilSpeed * dt);
    }
    if (b.t >= BOSS.tired) to("approach");
  } else if (b.state === "burrow") {
    if (b.t >= BOSS.burrow) to("under");
  } else if (b.state === "under") {          // the crack races to Hugo, then stops and shakes: step away!
    b.locked = b.t >= BOSS.under - BOSS.lock;
    if (!b.locked) {
      const dx = p.x - b.x, dy = p.y - b.y, d = Math.hypot(dx, dy) || 1, v = Math.min(d, BOSS.underSpeed * dt);
      b.x += (dx / d) * v; b.y += (dy / d) * v;
    }
    if (b.t >= BOSS.under) { b.locked = false; to("erupt"); b.atk = { name: "erupt", t: 0, hit: new Set() }; }
  } else if (b.state === "erupt") {
    b.atk.t += dt;
    if (b.t >= BOSS.erupt) { b.atk = null; to("tired"); }
  }
  b.x = Math.min(Math.max(b.x, w.view.minX + 20), w.view.maxX - 10);
  b.y = Math.min(Math.max(b.y, FLOOR_TOP), FLOOR_BOTTOM);
  return b;
}

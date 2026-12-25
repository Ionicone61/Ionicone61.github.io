import { PLAYER } from "../config.js";
import { FIGHTERS, DARK } from "./fighters.js";
import { ATTACKS, NEXT, COMBO_WINDOW, attackPhase, isSpecial } from "../systems/combat.js";
const FRICTION = 900;

// The playable yeti (Hugo or Bruce, see fighters.js). World: x = left/right, y = depth on the floor belt,
// z = jump height (0 = on the floor). States: idle, walk, jump; p.atk is the attack in progress.
export function newPlayer(x, y, who = "hugo") {
  return { id: 0, who, x, y, z: 0, vz: 0, face: 1, state: "idle", t: 0, landT: 0,
           hp: 100, maxHp: 100, meter: 0, atk: null, queued: false, last: null, sinceAtk: 99, w: 40, h: 54,
           vx: 0, stun: 0, invulnT: 0, rebootT: 0, reboots: 0, hurtT: 0, lives: 3, continues: 0,
           throwIce: null, fireRay: null, dark: 0, comboHitT: 99, mDown: 99, mFwd: 99 };
}

function startAttack(p, name) { p.atk = { name, t: 0, hit: new Set() }; p.queued = false; }

// One fixed step. inp = {left, right, up, down, jumpPressed, attackPressed}; bounds = {minX, maxX, minY, maxY}.
export function stepPlayer(p, inp, dt, bounds) {
  if (p.state === "halted") { p.t += dt; return p; }
  p.dark = Math.max(0, p.dark - dt);
  p.invulnT = Math.max(0, p.invulnT - dt); p.rebootT = Math.max(0, p.rebootT - dt);
  if (p.state === "hurt") {                       // knocked back: no control until the stun wears off
    if (p.vx) { p.x = clamp(p.x + p.vx * dt, bounds.minX, bounds.maxX); const v = Math.abs(p.vx) - FRICTION * dt; p.vx = v > 0 ? Math.sign(p.vx) * v : 0; }
    if (p.z > 0) { p.vz -= PLAYER.gravity * dt; p.z = Math.max(0, p.z + p.vz * dt); }
    p.stun -= dt; p.t += dt;
    if (p.stun <= 0 && !p.vx && p.z === 0) { p.state = "idle"; p.t = 0; p.vz = 0; }
    return p;
  }
  const air = p.z > 0 || p.state === "jump";
  // fighting-game motion for the power move: down, then forward, then attack (within a short time)
  p.comboHitT += dt;
  p.mDown = inp.down ? 0 : p.mDown + dt;
  p.mFwd = (inp.right || inp.left) && !inp.down && p.mDown < 0.3 ? 0 : p.mFwd + dt;
  const motion = inp.attackPressed && p.mFwd < 0.25 && p.mDown < 0.5;
  // power move: meter full + special (or the motion): Hugo throws an ice block, Bruce fires his ray. Not as Dark Night. Right after a 3-hit combo lands
  // (p.comboHitT is reset by the level when jab3 connects) it's the big block.
  if ((inp.specialPressed || motion) && p.meter >= 100 && !air && !p.dark && (!p.atk || !isSpecial(p.atk.name))) {
    p.atk = { name: FIGHTERS[p.who].special, t: 0, hit: new Set(), big: p.comboHitT <= 0.6, thrown: false };
    p.queued = false; inp = { ...inp, attackPressed: false };
  }
  // attacks: chain while the current one is past its wind-up, or shortly after it ends
  if (inp.attackPressed) {
    const dark = p.dark > 0, next = NEXT[p.last];                 // Dark Night swings the hammer instead
    const chain = p.sinceAtk <= COMBO_WINDOW && next && next.startsWith("hammer") === dark;
    if (air) { if (!p.atk) startAttack(p, dark ? "hammerAir" : "kick"); }
    else if (!p.atk) startAttack(p, chain ? next : dark ? "hammer" : "jab1");
    else if (NEXT[p.atk.name] && p.atk.t >= ATTACKS[p.atk.name].startup) p.queued = true;
  }

  const ground = p.atk && !ATTACKS[p.atk.name].air;        // ground attacks root him in place
  let dx = (inp.right ? 1 : 0) - (inp.left ? 1 : 0);
  let dy = (inp.down ? 1 : 0) - (inp.up ? 1 : 0);
  if (ground) { dx = 0; dy = 0; }
  if (dx && dy) { dx *= Math.SQRT1_2; dy *= Math.SQRT1_2; }      // diagonals aren't faster
  if (dx && !p.atk) p.face = dx > 0 ? 1 : -1;
  const speed = p.dark > 0 ? DARK.speed : 1;
  p.x = clamp(p.x + dx * PLAYER.walk * speed * dt, bounds.minX, bounds.maxX);
  p.y = clamp(p.y + dy * PLAYER.depth * speed * dt, bounds.minY, bounds.maxY);

  if (inp.jumpPressed && p.z === 0 && !p.atk) { p.vz = PLAYER.jumpV; p.state = "jump"; p.t = 0; }
  if (p.state === "jump") {
    p.vz -= PLAYER.gravity * dt;
    p.z += p.vz * dt;
    if (p.z <= 0) {
      p.z = 0; p.vz = 0; p.state = "idle"; p.landT = 0.12;
      if (p.atk && ATTACKS[p.atk.name].air) { p.atk = null; p.last = null; }
    }
  }
  if (p.state !== "jump") {
    const next = dx || dy ? "walk" : "idle";
    if (next !== p.state) { p.state = next; p.t = 0; }
  }

  p.sinceAtk += dt;
  if (p.atk) {
    p.atk.t += dt;
    if (isSpecial(p.atk.name) && !p.atk.thrown && p.atk.t >= ATTACKS[p.atk.name].startup) {
      p.atk.thrown = true; p[p.atk.name === "ice" ? "throwIce" : "fireRay"] = { big: p.atk.big, face: p.face }; p.meter = 0;
    }
    if (attackPhase(ATTACKS[p.atk.name], p.atk.t) === "done") {
      const name = p.atk.name;
      if (isSpecial(name)) { p.atk = null; p.last = null; p.sinceAtk = 99; p.t += dt; return p; }
      p.last = name; p.sinceAtk = 0; p.atk = null;
      if (p.queued && NEXT[name]) startAttack(p, NEXT[name]);
      else if (!NEXT[name]) p.last = null;                    // jab3 ends the combo
    }
  }
  p.t += dt;
  p.landT = Math.max(0, p.landT - dt);
  return p;
}

export function clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }

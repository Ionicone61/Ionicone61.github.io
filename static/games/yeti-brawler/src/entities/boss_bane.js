// Level 2 boss: Bane, a grumpy little robot built from a small computer board. He had one job and won't do it.
// Three rounds. Each one you win gets another part of him working: ears, filter, shield. He is never frozen or
// deleted: at the end he does his job.
//   round 0 "not listening":   nap (free hits) -> wakes up cross -> two hops with a belly-flop -> tired -> nap
//   round 1 "lets junk in":    opens his ports, junk mail flies down the lanes -> one hop -> tired
//   round 2 "overheating":     revs up, slides along your lane leaving hot tiles -> dizzy (free hits)
import { ATTACKS, newMail } from "../systems/combat.js";
import { FLOOR_TOP, FLOOR_BOTTOM } from "../config.js";

export const BANE = {
  roundHp: 80, rounds: 3, intro: 1.8, nap: 3.2, napHurt: 20, wake: 0.7, crouch: 0.55, hop: 0.65, hopHigh: 46, flop: 0.4,
  tired: 1.2, ports: 0.8, spew: 1.3, mails: 3, rev: 0.9, lock: 0.3, slide: 0.85, slideSpeed: 330, dizzy: 1.8,
  working: 1.7, maskAt: 0.35, maskFly: 0.8, shieldAt: 1.3, fixed: 3.9, depth: 70, w: 52, h: 58,
};
const CROSS = ["wake", "crouch", "hop", "flop", "ports", "rev", "slide"];      // braced: hits count half. Nap, tired, spew and dizzy are your openings
// his mask is a clunky heat sink clamped over his face: it cracks a little more each round and pops off when he gives in
export const maskOn = (b) => b.state !== "fixed" || b.t < BANE.maskAt;
export const PARTS = ["EARS ON!", "FILTER ON!", "SHIELD ON!"];
ATTACKS.flop = { dmg: 10, startup: 0, active: 0.15, recover: 0.25, reach: 0, z: [0, 40], knock: 150, stun: 0.45, around: 46 };
ATTACKS.skid = { dmg: 11, startup: 0, active: BANE.slide, recover: 0, reach: 30, z: [0, 44], knock: 170, stun: 0.5 };

let baneId = 950000;
export function newBane(x, y) {
  const hp = BANE.roundHp * BANE.rounds;
  return { id: baneId++, kind: "bane", boss: true, x, y, z: 0, vx: 0, hp, maxHp: hp, w: BANE.w, h: BANE.h, state: "intro", t: 0, face: -1,
           gone: false, done: false, atk: null, flash: 0, called: false, wind: 0, round: 0, parts: 0, hops: 0, hurtInNap: 0, sent: 0, shield: false,
           tx: x, ty: y, trail: 0 };
}

export function hitBane(b, a) {
  if (["intro", "working", "fixed"].includes(b.state)) return false;
  const floor = BANE.roundHp * (BANE.rounds - 1 - b.round);        // one blow never skips a round
  b.hp = Math.max(floor, b.hp - (CROSS.includes(b.state) ? Math.ceil(a.dmg / 2) : a.dmg)); b.flash = 0.12;
  if (b.state === "nap") b.hurtInNap += a.dmg;
  if (b.hp === floor) { b.parts++; b.atk = null; b.z = 0; b.t = 0; b.state = b.parts === BANE.rounds ? "fixed" : "working"; }
  return true;
}

// w = { spawn: [], mail: [], tiles: [], shake, rand, view }: what he sends into the level this step
export function stepBane(b, p, dt, w) {
  b.t += dt; b.flash = Math.max(0, b.flash - dt);
  const to = (s) => { b.state = s; b.t = 0; };
  const look = () => { b.face = p.x < b.x ? -1 : 1; };
  const inX = (x) => Math.min(Math.max(x, w.view.minX + 24), w.view.maxX - 24), inY = (y) => Math.min(Math.max(y, FLOOR_TOP + 6), FLOOR_BOTTOM);
  const start = () => { b.hops = 0; b.sent = 0; look(); to(["nap", "ports", "rev"][b.round]); b.hurtInNap = 0; };
  const crouch = () => { look(); b.tx = inX(p.x); b.ty = inY(p.y); to("crouch"); };
  switch (b.state) {
    case "intro": if (b.t >= BANE.intro) start(); break;
    case "nap": if (b.t >= BANE.nap || b.hurtInNap >= BANE.napHurt) to("wake"); break;
    case "wake": look(); if (b.t >= BANE.wake) crouch(); break;
    case "crouch":                                                  // the landing spot is marked now: get out of it
      if (b.t >= BANE.crouch) { b.x0 = b.x; b.y0 = b.y; to("hop"); }
      break;
    case "hop": {
      const k = Math.min(1, b.t / BANE.hop);
      b.x = b.x0 + (b.tx - b.x0) * k; b.y = b.y0 + (b.ty - b.y0) * k; b.z = 4 * BANE.hopHigh * k * (1 - k);
      if (k === 1) { b.z = 0; b.hops++; w.shake = 0.3; to("flop"); b.atk = { name: "flop", t: 0, hit: new Set() }; }
      break;
    }
    case "flop":
      b.atk.t += dt;
      if (b.t >= BANE.flop) { b.atk = null; if (b.round === 0 && b.hops < 2) crouch(); else to("tired"); }
      break;
    case "tired": if (b.t >= BANE.tired) start(); break;
    case "ports": look(); if (b.t >= BANE.ports) { b.lane = p.y; to("spew"); } break;
    case "spew":
      while (b.sent < BANE.mails && b.t >= b.sent * (BANE.spew - 0.4) / BANE.mails) {
        w.mail.push(newMail(b.x + b.face * 26, inY(b.lane + [0, -32, 32][b.sent]), b.face)); b.sent++;
      }
      if (b.t >= BANE.spew) crouch();
      break;
    case "rev":                                                     // lines up with you, then holds still for a moment
      if (b.t < BANE.rev - BANE.lock) { look(); const dy = inY(p.y) - b.y; b.y += Math.sign(dy) * Math.min(Math.abs(dy), BANE.depth * dt); }
      if (b.t >= BANE.rev) { to("slide"); b.trail = 0; b.atk = { name: "skid", t: 0, hit: new Set() }; }
      break;
    case "slide": {
      b.atk.t += dt;
      const x = inX(b.x + b.face * BANE.slideSpeed * dt); b.trail += Math.abs(x - b.x); b.x = x;
      if (b.trail >= 62) { b.trail = 0; w.tiles.push({ x: b.x - b.face * 34, y: b.y }); }
      if (b.t >= BANE.slide) { b.atk = null; to("dizzy"); }
      break;
    }
    case "dizzy": if (b.t >= BANE.dizzy) start(); break;
    case "working":                                                 // one more part of him works now
      if (b.t >= BANE.working) {
        b.round++; start();
        if (b.round === 1) { b.called = true; w.spawn.push({ kind: "spambot", x: b.x > (w.view.minX + w.view.maxX) / 2 ? w.view.minX + 10 : w.view.maxX - 10, y: 236 }); }
      }
      break;
    case "fixed":
      if (b.t >= BANE.shieldAt) b.shield = true;
      if (b.t >= BANE.fixed) b.done = true;
      break;
  }
  return b;
}

// Enemies (bad code, never people) and the one brain they share:
// walk to a spacing spot beside Hugo, line up on his depth, show a wind-up the player can see, attack, back off.
// No more than MAX_ATTACKERS wind up or attack at the same time.
import { ATTACKS, DEPTH_BAND, attackPhase, stepBody, newBody, newMail } from "../systems/combat.js";
import { FLOOR_TOP, FLOOR_BOTTOM } from "../config.js";

export const MAX_ATTACKERS = 3;
export const ENEMIES = {
  grub:    { hp: 20, speed: 50, depth: 34, spacing: 44,  attack: "bite",  windup: 0.45, cool: 1.0, w: 40, h: 34 },
  spambot: { hp: 30, speed: 42, depth: 30, spacing: 160, attack: "throw", windup: 0.6,  cool: 2.4, w: 40, h: 56 },
  glitch:  { hp: 10, speed: 64, depth: 44, spacing: 80,  attack: "dash",  windup: 0.5,  cool: 1.6, w: 34, h: 42, teleport: 2.2 },
  phish:   { hp: 20, speed: 46, depth: 32, spacing: 112, attack: "lure", windup: 0.6,  cool: 2.0, w: 40, h: 34, float: 14 },
};
const DASH_SPEED = 280, BACKOFF = 40, RECOVER = 0.35;
export const LURE = { time: 1.6, pull: 46, range: 170, nip: 42 };      // the phish's bait: pulls you in, then he nips

export function newEnemy(kind, x, y, entering = false, pace = 1) {      // pace: the level's toughness, faster on their feet and between attacks
  const d = ENEMIES[kind];
  const e = newBody(kind, x, y, d.hp, d.w, d.h);
  e.z = d.float || 0;
  return Object.assign(e, { state: entering ? "enter" : "approach", atk: null, cool: 0, wind: 0, rt: 0, pace, tele: d.teleport || 0, flash: 0, dashV: 0 });
}

export const attackersNow = (list) => list.filter((e) => e.state === "windup" || e.state === "attack" || e.state === "lure").length;

// w = { enemies, mail, rand, view: {minX, maxX} }
export function stepEnemy(e, p, dt, w) {
  const d = ENEMIES[e.kind];
  e.flash = Math.max(0, e.flash - dt);
  if (e.state === "netted") {                      // caught in Robin's net: can't move or attack until it wriggles free
    e.atk = null; e.wind = 0; e.netT -= dt;
    stepBody(e, dt);
    if (e.netT <= 0 && e.state === "netted") { e.state = "approach"; e.cool = Math.max(e.cool, 0.5); }
    clampView(e, w);
    return e;
  }
  if (e.state === "hurt" || e.state === "frozen" || e.state === "deleted" || e.state === "idle") {
    e.atk = null; e.wind = 0;
    stepBody(e, dt);
    if (e.state === "idle") e.state = "approach";
    clampView(e, w);
    return e;
  }
  e.t += dt; e.cool = Math.max(0, e.cool - dt);
  const side = Math.sign(e.x - p.x) || 1;

  if (e.state === "enter") {
    e.face = -side;
    e.x += -side * d.speed * e.pace * dt;
    if (e.x >= w.view.minX && e.x <= w.view.maxX) e.state = "approach";
    return e;
  }
  if (e.state !== "attack") e.face = p.x < e.x ? -1 : 1;

  if (e.state === "approach") {
    if (d.teleport) {
      e.tele -= dt;
      if (e.tele <= 0) { e.x = p.x + side * (d.spacing + 10); e.y = p.y + (w.rand() - 0.5) * 30; e.tele = d.teleport; e.flash = 0.25; }
    }
    const dx = p.x + side * d.spacing - e.x, dy = p.y - e.y;
    e.x += Math.sign(dx) * Math.min(Math.abs(dx), d.speed * e.pace * dt);
    e.y += Math.sign(dy) * Math.min(Math.abs(dy), d.depth * e.pace * dt);
    separate(e, w, dt);
    const near = Math.abs(p.x + side * d.spacing - e.x) < (d.attack === "throw" || d.attack === "lure" ? 40 : 8) && Math.abs(p.y - e.y) < 4;
    if (near && e.cool <= 0 && attackersNow(w.enemies) < MAX_ATTACKERS) { e.state = "windup"; e.wind = 0; }
  } else if (e.state === "windup") {
    e.wind += dt;
    if (e.wind >= d.windup) {
      e.state = "attack";
      if (d.attack === "throw") {
        w.mail.push(newMail(e.x + e.face * 18, e.y, e.face));
        e.state = "recover"; e.cool = d.cool / e.pace; e.rt = RECOVER;
      } else if (d.attack === "lure") { e.state = "lure"; e.rt = LURE.time; } else {
        e.atk = { name: d.attack, t: 0, hit: new Set() };
        e.dashV = d.attack === "dash" ? e.face * DASH_SPEED : 0;
      }
    }
  } else if (e.state === "lure") {                 // w.tug: how hard (px/s) and which way he pulls the player this step
    e.rt -= dt;
    const gap = Math.abs(e.x - p.x), sees = Math.abs(e.y - p.y) <= DEPTH_BAND && p.z === 0 && !["hurt", "halted"].includes(p.state) && !(p.rebootT > 0);
    if (sees && gap <= LURE.nip) { e.state = "attack"; e.atk = { name: "nip", t: 0, hit: new Set() }; }
    else if (sees && gap < LURE.range) w.tug = side * LURE.pull;
    if (e.rt <= 0 && e.state === "lure") { e.state = "recover"; e.cool = d.cool / e.pace; e.rt = RECOVER; }
  } else if (e.state === "attack") {
    e.atk.t += dt;
    if (e.dashV && attackPhase(ATTACKS[e.atk.name], e.atk.t) === "active") e.x += e.dashV * dt;
    if (attackPhase(ATTACKS[e.atk.name], e.atk.t) === "done") { e.atk = null; e.state = "recover"; e.cool = d.cool / e.pace; e.rt = RECOVER; e.dashV = 0; }
  } else if (e.state === "recover") {
    e.x += side * BACKOFF * dt;
    e.rt -= dt;
    if (e.rt <= 0) e.state = "approach";
  }
  clampView(e, w);
  return e;
}

// keep out of each other's way: a crowding neighbour pushes this one back and off the shared lane
function separate(e, w, dt) {
  for (const o of w.enemies) {
    if (o === e || o.state === "frozen" || o.state === "deleted" || o.state === "enter") continue;
    const dx = e.x - o.x, dy = e.y - o.y;
    if (Math.abs(dx) < 34 && Math.abs(dy) < 16) {
      const sy = dy !== 0 ? Math.sign(dy) : (e.id > o.id ? 1 : -1);
      const sx = dx !== 0 ? Math.sign(dx) : (e.id > o.id ? 1 : -1);
      e.y += sy * 60 * dt; e.x += sx * 30 * dt;
    }
  }
}

function clampView(e, w) {
  e.x = Math.min(Math.max(e.x, w.view.minX), w.view.maxX);
  e.y = Math.min(Math.max(e.y, FLOOR_TOP), FLOOR_BOTTOM);
}

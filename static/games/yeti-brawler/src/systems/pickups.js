// Things on the floor: walk onto them. patch = +35 Uptime; radio = Robin flies in to help Hugo with his net;
// alert = the glowing hammer, Bruce becomes Dark Night.
import { newRobin } from "../entities/robin.js";
import { DARK } from "../entities/fighters.js";

let pkId = 800000;
export function newPickup(kind, x, y) { return { id: pkId++, kind, x, y, z: 0, t: 0, gone: false }; }
export function pickupTouch(k, p) { return !k.gone && Math.abs(k.x - p.x) < 20 && Math.abs(k.y - p.y) < 10 && p.z < 20; }
export function applyPickup(k, p, s) {
  k.gone = true;
  if (k.kind === "patch") p.hp = Math.min(p.maxHp, p.hp + 35);
  if (k.kind === "radio") s.robin = newRobin(p);
  if (k.kind === "alert") { p.dark = DARK.time; p.invulnT = Math.max(p.invulnT, 1); }
}

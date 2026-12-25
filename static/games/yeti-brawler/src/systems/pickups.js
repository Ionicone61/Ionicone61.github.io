// Things on the floor: walk onto them. patch = +35 Uptime; radio = Robin flies in to help with his net.
import { newRobin } from "../entities/robin.js";

let pkId = 800000;
export function newPickup(kind, x, y) { return { id: pkId++, kind, x, y, z: 0, t: 0, gone: false }; }
export function pickupTouch(k, p) { return !k.gone && Math.abs(k.x - p.x) < 20 && Math.abs(k.y - p.y) < 10 && p.z < 20; }
export function applyPickup(k, p, s) {
  k.gone = true;
  if (k.kind === "patch") p.hp = Math.min(p.maxHp, p.hp + 35);
  if (k.kind === "radio") s.robin = newRobin(p);
}

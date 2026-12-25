// Painted Level 1 backgrounds (AI renders from the comic's style, converted by tools/make_art.py) plus the code effects on top:
// blinking status lights, coolant mist, drifting dust. Falls back to the code-drawn library until loaded.
import { VIEW_W, VIEW_H } from "../config.js";
import DATA from "../../assets/level1/art_data.js";

export const ART = { ready: false, loads: 0 };
export const WALL_PARALLAX = 0.654;     // puts the vault door mid-screen in the boss room (cam 1920)
const FRONT_PARALLAX = 1.25, FRONT_EVERY = 1100;
// coolant mist spots on the wall strip (game pixels): B's valve, C's three vents
const MIST = [[923, 24, 1.0], [1301, 44, 0.7], [1401, 44, 0.7], [1717, 44, 0.7]];

const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

export function loadArt(base = new URL("../../assets/level1/", import.meta.url).href) {
  ART.loads++;
  const one = (f) => new Promise((ok, bad) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => bad(new Error("art " + f)); im.src = base + f; });
  return Promise.all(["wall.webp", "floor.webp", "front.png"].map(one)).then(([wall, floor, front]) => {
    Object.assign(ART, { wall, floor, front, ready: true });
    return ART;
  });
}

export function wallOffset(camX) { return Math.max(0, Math.min(camX * WALL_PARALLAX, DATA.wall.w - VIEW_W)); }

export function drawLibraryArt(ctx, camX, time) {
  const PX = DATA.px, ox = wallOffset(camX);
  ctx.fillStyle = "#04070c"; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  ctx.drawImage(ART.wall, ox * PX, 0, VIEW_W * PX, DATA.wall.h * PX, 0, 0, VIEW_W, DATA.wall.h);
  // status lights: a few blink brighter at a time
  ctx.globalCompositeOperation = "lighter";
  DATA.lights.forEach(([x, y, c], i) => {
    const sx = x - ox; if (sx < -4 || sx > VIEW_W + 4) return;
    const k = Math.sin(time * (1.5 + rnd(i) * 5) + rnd(i, 1) * 6);
    if (k < 0.55) return;
    ctx.fillStyle = c === "c" ? `rgba(95,230,255,${(k - 0.55) * 1.6})` : `rgba(95,255,170,${(k - 0.55) * 1.6})`;
    ctx.fillRect(sx - 1, y - 1, 2, 2);
  });
  ctx.globalCompositeOperation = "source-over";
  // coolant mist puffs drifting up and right
  for (const [mx, my, power] of MIST) {
    const sx = mx - ox; if (sx < -40 || sx > VIEW_W + 40) continue;
    for (let m = 0; m < 10; m++) {
      const t = (time * 0.35 + m / 10 + rnd(mx, m)) % 1;
      ctx.fillStyle = `rgba(200,235,255,${0.16 * (1 - t) * power})`;
      ctx.beginPath(); ctx.arc(sx + t * 14 + Math.sin(time + m) * 3, my - t * 26, 2 + t * 7, 0, Math.PI * 2); ctx.fill();
    }
  }
  // floor (repeats, moves with the fighters)
  const fw = DATA.floor.w, fy = DATA.floor.top - 0.5;
  for (let x = -((camX % fw) + fw) % fw; x < VIEW_W; x += fw)
    ctx.drawImage(ART.floor, x, fy, fw + 0.5, DATA.floor.h + 1);
  const fog = ctx.createLinearGradient(0, fy - 6, 0, fy + 26);
  fog.addColorStop(0, "rgba(10,16,30,0)"); fog.addColorStop(0.3, "rgba(30,50,80,0.25)"); fog.addColorStop(1, "rgba(10,16,30,0)");
  ctx.fillStyle = fog; ctx.fillRect(0, fy - 6, VIEW_W, 32);
  // dust drifting in the lamplight
  for (let i = 0; i < 24; i++) {
    const x = ((rnd(i) * VIEW_W * 1.4 - camX * 0.3 + time * (3 + rnd(i, 2) * 4)) % (VIEW_W + 20) + VIEW_W + 20) % (VIEW_W + 20) - 10;
    const y = 20 + rnd(i, 3) * 130 + Math.sin(time * 0.6 + i) * 6;
    ctx.fillStyle = `rgba(255,215,150,${0.18 + 0.2 * Math.sin(time * 1.3 + i * 2) ** 2})`;
    ctx.fillRect(x, y, 1, 1);
  }
}

export function drawLibraryFrontArt(ctx, camX, time) {
  const fx = camX * FRONT_PARALLAX, w = DATA.front.w;
  ctx.globalAlpha = 0.85;
  for (let k = Math.floor((fx - w) / FRONT_EVERY); k <= Math.floor((fx + VIEW_W) / FRONT_EVERY) + 1; k++) {
    const x = k * FRONT_EVERY + 380 - fx + Math.sin(time * 0.8 + k) * 0.8;
    if (x > VIEW_W || x + w < 0) continue;
    ctx.drawImage(ART.front, x, -26, w, DATA.front.h);       // only the lowest loops hang into view
  }
  ctx.globalAlpha = 1;
}

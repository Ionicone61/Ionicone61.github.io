// Level 2's drawings: the Pi District (a neon city on Bane's circuit board), hot tiles, phish and Bane himself.
// All drawn in code for now; painted art can replace each one later, like level 1.
import { VIEW_W, VIEW_H, FLOOR_TOP } from "../config.js";
import { shadow } from "./draw.js";
import { drawPixels, drawCube, drawTell } from "./draw_fighters.js";
import { TILE } from "./tiles.js";
import { BANE, maskOn } from "../entities/boss_bane.js";
import { ENEMIES } from "../entities/enemy.js";
import { lettering } from "./comic.js";
import { SPRITES, drawItem, drawSprite, baneFrame, phishFrame } from "./sprites.js";
import { CITY, CITY_PARALLAX, SIGNS as FRAMES } from "./art_city.js";

const INK = "#07130f";
const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };
const box = (ctx, x, y, w, h, r, fill, line = 2) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill(); if (line) { ctx.strokeStyle = INK; ctx.lineWidth = line; ctx.stroke(); } };
const dot = (ctx, x, y, r, fill, line = 0) => { ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fillStyle = fill; ctx.fill(); if (line) { ctx.strokeStyle = INK; ctx.lineWidth = line; ctx.stroke(); } };

// chip-shaped towers with lit windows; each layer scrolls at its own speed
const SIGNS = ["YOU WON!", "FREE!", "CLICK ME", "AD", "1 NEW PRIZE", "HOT DEAL"];
function towers(ctx, camX, par, step, seed, base, minH, varH, body, lit, time, signs, calm) {
  const ox = camX * par;
  for (let i = Math.floor(ox / step) - 1; i <= Math.floor((ox + VIEW_W) / step) + 1; i++) {
    const w = step * (0.62 + 0.3 * rnd(i, seed)), h = minH + varH * rnd(i, seed + 1), x = Math.round(i * step - ox), y = base - h;
    ctx.fillStyle = body; ctx.fillRect(x, y, w, h);
    ctx.fillStyle = "rgba(200,255,225,0.10)"; ctx.fillRect(x, y, w, 2); ctx.fillRect(x, y, 1.5, h);
    ctx.fillStyle = "#b99b4a"; for (let p = 4; p < w - 4; p += 7) ctx.fillRect(x + p, y - 4, 3, 4);       // gold chip legs on the roof
    for (let r = 0; r < Math.floor(h / 11) - 1; r++) for (let c = 0; c < Math.floor((w - 8) / 9); c++) {
      const k = rnd(i * 31 + r * 7 + c, seed + 2); if (k < 0.55) continue;
      ctx.fillStyle = k > 0.985 && Math.sin(time * 5 + r) > 0 ? "#ffffff" : lit[Math.floor(k * 97) % lit.length];
      ctx.globalAlpha = 0.35 + 0.5 * rnd(i + r, c); ctx.fillRect(x + 5 + c * 9, y + 8 + r * 11, 5, 6); ctx.globalAlpha = 1;
    }
    if (signs && rnd(i, seed + 5) > 0.45) {                                    // junk adverts; the shield switches them off
      const s = SIGNS[Math.floor(rnd(i, seed + 6) * SIGNS.length)], on = !calm && Math.sin(time * 7 + i * 3) > -0.8, sw = w + 8, sy = y + 16 + 26 * rnd(i, seed + 7);
      box(ctx, x - 4, sy, sw, 19, 3, "#0d0a18", 2); ctx.strokeStyle = on ? "#ff4fd8" : "#39323f"; ctx.lineWidth = 1.4; ctx.strokeRect(x - 1.5, sy + 2.5, sw - 5, 14);
      lettering(ctx, s, x - 4 + sw / 2, sy + 13.5, { size: 10, align: "center", max: sw - 10, fill: on ? "#ffd21f" : "#4b4552", ink: 0 });
    }
  }
}
function junkSky(ctx, camX, time) {                                            // the junk nobody is blocking, streaming over the roofs
  for (let i = 0; i < 12; i++) {
    const x = ((rnd(i) * 560 - time * (26 + 22 * rnd(i, 1)) - camX * 0.25) % 560 + 560) % 560 - 40, y = 14 + rnd(i, 2) * 74 + Math.sin(time * 2 + i) * 4;
    ctx.globalAlpha = 0.6; if (!drawItem(ctx, "mail", x, y, 12, 9.6, Math.sin(time * 3 + i) * 0.4)) { ctx.fillStyle = "#dfe8ee"; ctx.fillRect(x - 5, y - 4, 10, 7); } ctx.globalAlpha = 1;
  }
}
function paintedCity(ctx, camX, time, calm) {
  const D = CITY.data, w = D.city.w, h = D.city.h, ox = Math.max(0, Math.min(camX * CITY_PARALLAX, w * 2 - VIEW_W));
  ctx.imageSmoothingEnabled = true;
  ctx.drawImage(CITY.city, -ox, 0, w, h);
  ctx.save(); ctx.translate(w * 2 - ox, 0); ctx.scale(-1, 1); ctx.drawImage(CITY.city, 0, 0, w + 0.5, h); ctx.restore();
  if (!calm) junkSky(ctx, camX, time);
  FRAMES.forEach((f, i) => { for (const mirror of [0, 1]) {                    // junk adverts in the painted neon frames; the shield switches them off
    const x = (mirror ? w * 2 - f.x : f.x) - ox; if (x < -40 || x > VIEW_W + 40) continue;
    const on = !calm && Math.sin(time * 6 + i * 2.3 + mirror) > -0.75;
    if (!on) { ctx.fillStyle = "rgba(10,16,24,0.72)"; ctx.fillRect(x - f.w / 2 - 2, f.y - f.h / 2 - 2, f.w + 4, f.h + 4); continue; }
    if (!f.v) lettering(ctx, f.s, x, f.y + 2.4, { size: 6.6, align: "center", max: f.w - 2, fill: "#ffe27a", ink: 0 });
    else [...f.s].forEach((c, n) => lettering(ctx, c, x, f.y + 2.4 + (n - (f.s.length - 1) / 2) * 7, { size: 6.6, align: "center", fill: "#ffe27a", ink: 0 }));
  } });
  const fw = D.floor.w; for (let x = -((camX % fw) + fw) % fw; x < VIEW_W; x += fw) ctx.drawImage(CITY.floor, x, h - 0.5, fw + 0.5, D.floor.h);
  const g = ctx.createLinearGradient(0, h - 1, 0, h + 26); g.addColorStop(0, "rgba(3,12,14,0.65)"); g.addColorStop(1, "rgba(3,12,14,0)"); ctx.fillStyle = g; ctx.fillRect(0, h - 1, VIEW_W, 27);
  for (let i = 0; i < 9; i++) { const y = FLOOR_TOP + 6 + 84 * rnd(i, 60), k = (time * (0.08 + 0.08 * rnd(i, 61)) + rnd(i, 62)) % 1, x = ((k * 700 - camX) % 520 + 520) % 520 - 20; ctx.fillStyle = calm ? "rgba(95,255,176,0.7)" : "rgba(143,245,255,0.6)"; ctx.fillRect(x, y, 5, 1); }   // signals
}
export function drawCity(ctx, camX, time, calm = false) {
  if (CITY.ready) return paintedCity(ctx, camX, time, calm);
  const sky = ctx.createLinearGradient(0, 0, 0, FLOOR_TOP);
  sky.addColorStop(0, "#050b1c"); sky.addColorStop(0.6, "#0a2a35"); sky.addColorStop(1, "#14564a");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
  for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(220,255,240,${0.2 + 0.4 * rnd(i, 4)})`; ctx.fillRect((rnd(i) * 520 - camX * 0.04 + 2000) % 500 - 10, rnd(i, 1) * 80, 1, 1); }
  towers(ctx, camX, 0.15, 58, 3, FLOOR_TOP, 60, 70, "#0c2b33", ["#2f7f78", "#2b6a86"], time);
  if (!calm) junkSky(ctx, camX, time);
  towers(ctx, camX, 0.4, 92, 11, FLOOR_TOP, 62, 54, "#103a37", ["#5fffb0", "#ffd98a", "#5fe6ff"], time, true, calm);
  // the edge of the board: capacitors and a copper kerb
  const kx = camX * 0.8;
  for (let i = Math.floor(kx / 74) - 1; i <= Math.floor((kx + VIEW_W) / 74) + 1; i++) {
    const x = i * 74 - kx, h = 18 + 10 * rnd(i, 21);
    if (rnd(i, 20) > 0.5) { box(ctx, x, FLOOR_TOP - 4 - h, 15, h, 3, "#2a5f9e"); ctx.fillStyle = "#c9d6e2"; ctx.fillRect(x + 1.5, FLOOR_TOP - 3 - h, 12, 3); ctx.fillStyle = "rgba(255,255,255,0.25)"; ctx.fillRect(x + 3, FLOOR_TOP - h, 2.5, h - 8); }
    else { box(ctx, x, FLOOR_TOP - 16, 32, 13, 2, "#10151a"); ctx.fillStyle = "#c8a852"; for (let p = 3; p < 30; p += 6) ctx.fillRect(x + p, FLOOR_TOP - 4, 3, 4); }
  }
  // the floor: a green board with copper traces, moving with the fighters
  const g = ctx.createLinearGradient(0, FLOOR_TOP - 8, 0, VIEW_H); g.addColorStop(0, "#0c4a3a"); g.addColorStop(1, "#072a24");
  ctx.fillStyle = g; ctx.fillRect(0, FLOOR_TOP - 6, VIEW_W, VIEW_H); ctx.fillStyle = "#c8a852"; ctx.fillRect(0, FLOOR_TOP - 7, VIEW_W, 2);
  ctx.lineJoin = "round";
  for (let i = Math.floor(camX / 60) - 3; i <= Math.floor((camX + VIEW_W) / 60) + 1; i++) {
    const x = i * 60 - camX, y = FLOOR_TOP + 4 + 90 * rnd(i, 30), y2 = FLOOR_TOP + 4 + 90 * rnd(i, 31), len = 60 + 80 * rnd(i, 32), bend = Math.sign(y2 - y) * Math.min(26, Math.abs(y2 - y));
    ctx.strokeStyle = "rgba(210,176,92,0.42)"; ctx.lineWidth = 1.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len * 0.5, y); ctx.lineTo(x + len * 0.5 + Math.abs(bend), y + bend); ctx.lineTo(x + len + 26, y + bend); ctx.stroke();
    dot(ctx, x, y, 2.6, "#d2b05c"); dot(ctx, x, y, 1.1, "#06241e"); dot(ctx, x + len + 26, y + bend, 2.6, "#d2b05c"); dot(ctx, x + len + 26, y + bend, 1.1, "#06241e");
    const k = (time * 0.5 + rnd(i, 33)) % 1; dot(ctx, x + k * len * 0.5, y, 1.5, calm ? "#5fffb0" : "#8ff5ff");         // signals running along
  }
}
export function drawCityFront(ctx, camX, time) {                                // a few loose jumper wires hanging in front
  const fx = camX * 1.25;
  for (let k = Math.floor(fx / 620) - 1; k <= Math.floor((fx + VIEW_W) / 620) + 1; k++) {
    const x = k * 620 + 420 - fx, s = Math.sin(time * 0.8 + k) * 3;
    ["#d8412f", "#1d7fd1", "#e0a21b"].forEach((c, i) => { ctx.strokeStyle = INK; ctx.lineWidth = 5; const a = () => { ctx.beginPath(); ctx.moveTo(x + i * 14, -4); ctx.quadraticCurveTo(x + 50 + s, 26 + i * 9, x + 120 + i * 10, -4); ctx.stroke(); }; a(); ctx.strokeStyle = c; ctx.lineWidth = 2.6; a(); });
  }
}

export function drawTile(ctx, h, sx, time) {
  const w = TILE.w / 2, d = TILE.d / 2, lean = 5, path = (g = 0) => { ctx.beginPath(); ctx.moveTo(sx - w + lean - g, h.y - d - g); ctx.lineTo(sx + w + lean + g, h.y - d - g); ctx.lineTo(sx + w - lean + g, h.y + d + g); ctx.lineTo(sx - w - lean - g, h.y + d + g); ctx.closePath(); };
  const warn = h.phase === "warn", hot = h.phase === "hot", k = warn ? h.t / h.warn : 0, blink = 0.5 + 0.5 * Math.sin(h.t * (10 + 14 * k));
  if (h.once && h.phase === "cool") return;
  path(); ctx.fillStyle = hot ? "#ff7a1f" : warn ? `rgba(255,150,40,${0.18 + 0.4 * k * blink})` : "#0e1b1e"; ctx.fill();
  ctx.strokeStyle = hot ? "#fff0b0" : warn ? `rgba(255,200,80,${0.5 + 0.5 * blink})` : "#7d8f90"; ctx.lineWidth = hot || warn ? 2.2 : 1.4; ctx.stroke();
  if (!hot && !warn) { ctx.strokeStyle = "rgba(125,143,144,0.5)"; ctx.lineWidth = 1; for (let i = 1; i < 6; i++) { const x = sx - w + (i * TILE.w) / 6; ctx.beginPath(); ctx.moveTo(x + lean, h.y - d + 3); ctx.lineTo(x - lean, h.y + d - 3); ctx.stroke(); } return; }
  if (warn) return drawTell(ctx, sx, h.y - 6, k);
  const g = ctx.createRadialGradient(sx, h.y, 4, sx, h.y, w + 14); g.addColorStop(0, "rgba(255,240,170,0.9)"); g.addColorStop(0.5, "rgba(255,120,30,0.45)"); g.addColorStop(1, "rgba(255,80,20,0)");
  ctx.fillStyle = g; ctx.save(); ctx.translate(0, h.y); ctx.scale(1, 0.45); ctx.translate(0, -h.y); ctx.fillRect(sx - 60, h.y - 60, 120, 120); ctx.restore();
  for (let i = 0; i < 6; i++) { const t = (time * 1.4 + i / 6) % 1, x = sx - w + 8 + i * 10 + Math.sin(time * 6 + i) * 2; ctx.fillStyle = `rgba(255,${200 - 120 * t},70,${0.8 * (1 - t)})`; ctx.beginPath(); ctx.ellipse(x, h.y - 2 - t * 26, 3.4 * (1 - t) + 0.6, 7 * (1 - t) + 1, 0, 0, Math.PI * 2); ctx.fill(); }
}

// tip of the painted fishing rod in each pose, as a share of the picture's width and height
const ROD = { swim: [0.99, 0.13], lure: [0.985, 0.045], bite: [0.99, 0.14], bumped: [0.745, 0.015] };
function drawnPhish(ctx, e, time, flash, open) {                    // the code-drawn stand-in
  const wag = Math.sin(time * 9 + e.id) * 3;
  ctx.fillStyle = "#1fa39a"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(-24, -9 + wag); ctx.lineTo(-20, wag * 0.6); ctx.lineTo(-24, 9 + wag); ctx.closePath(); ctx.fill(); ctx.stroke();     // tail
  ctx.beginPath(); ctx.moveTo(-6, -9); ctx.lineTo(-2, -17); ctx.lineTo(6, -10); ctx.closePath(); ctx.fill(); ctx.stroke();                                              // fin
  box(ctx, -15, -11, 30, 22, 8, flash ? "#ffffff" : "#e9f3f0");
  ctx.strokeStyle = "#8fb8b0"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-13, -8); ctx.lineTo(-2, 2); ctx.lineTo(7, -9); ctx.stroke();                         // envelope flap
  dot(ctx, 6, -3, 4.6, "#ffffff", 1.4); dot(ctx, 7.4, -2.6, 2, "#c2183c"); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(1, -9); ctx.lineTo(11, -6); ctx.stroke();
  ctx.fillStyle = "#5a1226"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(15, 3 - open * 3); ctx.quadraticCurveTo(7, 5, 4, 4); ctx.quadraticCurveTo(8, 7 + open * 5, 14, 7 + open * 3); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#fff"; for (const x of [7, 10, 13]) { ctx.beginPath(); ctx.moveTo(x - 1.4, 4 - open); ctx.lineTo(x, 7 - open); ctx.lineTo(x + 1.4, 4 - open); ctx.fill(); }
}
// Phish: a fish made of a folded envelope, with a glowing prize dangling from the rod on its head
export function drawPhish(ctx, e, sx, time) {
  if (e.state === "deleted") return drawPixels(ctx, e, sx);
  shadow(ctx, sx, e.y, e.z, 13);
  const f = e.face, y = e.y - e.z - 15 + Math.sin(time * 3 + e.id) * 2, flash = e.state === "hurt" && Math.floor(e.t * 20) % 2 === 0, open = e.state === "attack" || e.state === "windup" ? 1 : 0;
  const paint = SPRITES.phish, pose = phishFrame(e), foot = y + 13;
  if (paint) {
    if (e.state === "hurt" && flash) ctx.globalAlpha = 0.55;
    drawSprite(ctx, paint, pose, sx, foot, f, 1, 1 + Math.sin(time * 6 + e.id) * 0.025); ctx.globalAlpha = 1;
  }
  ctx.save(); ctx.translate(sx, y); ctx.scale(f, 1); ctx.lineJoin = "round"; ctx.lineCap = "round";
  if (!paint) drawnPhish(ctx, e, time, flash, open);
  // the bait: hangs near him, swings out toward you while he's luring
  const out = e.state === "lure" ? Math.min(1, (1.6 - e.rt) / 0.25) : e.state === "windup" ? 0.3 : 0, bx = 20 + out * 30, by = -10 + out * 4 + Math.sin(time * 5) * 2;
  let rx = 2, ry = -12;                                              // where the line starts: the painted rod's tip, or his head
  if (paint) { const fr = paint.data.frames[pose], u = paint.data.unit, [tx, ty] = ROD[pose]; rx = (tx * fr.w - fr.ax) / u; ry = 13 + (ty - 1) * fr.h / u; }
  if (e.state !== "frozen") {
    ctx.strokeStyle = INK; ctx.lineWidth = paint ? 1.8 : 2.6; ctx.beginPath(); ctx.moveTo(rx, ry); if (paint) ctx.quadraticCurveTo((rx + bx) / 2, ry - 5, bx, by - 8); else ctx.quadraticCurveTo(12, -32, bx, by - 8); ctx.stroke(); ctx.strokeStyle = "#7fe9dd"; ctx.lineWidth = paint ? 0.8 : 1.2; ctx.stroke();
    const g = ctx.createRadialGradient(bx, by, 1, bx, by, 15 + out * 5); g.addColorStop(0, "rgba(255,224,90,0.8)"); g.addColorStop(1, "rgba(255,200,40,0)"); ctx.fillStyle = g; ctx.fillRect(bx - 21, by - 21, 42, 42);
    box(ctx, bx - 6, by - 5, 12, 11, 2, "#ffd21f", 1.6); ctx.fillStyle = "#fff2a8"; ctx.fillRect(bx - 5, by - 4, 10, 1.6); ctx.fillStyle = "#e0263c"; ctx.fillRect(bx - 1.4, by - 5, 2.8, 11); ctx.fillRect(bx - 6, by - 1, 12, 2.4); dot(ctx, bx - 2.6, by - 7, 2.2, "#e0263c", 1); dot(ctx, bx + 2.6, by - 7, 2.2, "#e0263c", 1);
  }
  ctx.restore();
  if (e.state === "lure" && out === 1) for (let i = 0; i < 3; i++) { const t = (time * 1.6 + i / 3) % 1, x = sx + f * (92 - t * 40); ctx.strokeStyle = `rgba(255,214,60,${0.7 * Math.sin(t * Math.PI)})`; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(x + f * 4, y - 6); ctx.lineTo(x, y); ctx.lineTo(x + f * 4, y + 6); ctx.stroke(); }   // the pull
  if (e.state === "windup") drawTell(ctx, sx, y - 30, e.wind / ENEMIES.phish.windup);
  if (e.state === "frozen") drawCube(ctx, sx, e.y - e.z, e);
}

// Where Bane is about to land
export function drawLanding(ctx, b, camX) {
  if (b.state !== "crouch" && b.state !== "hop") return;
  const k = b.state === "hop" ? 1 : b.t / BANE.crouch;
  ctx.strokeStyle = `rgba(255,110,60,${0.4 + 0.5 * k})`; ctx.lineWidth = 2.5; ctx.setLineDash([7, 5]); ctx.beginPath(); ctx.ellipse(b.tx - camX, b.ty, 50, 15, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
  ctx.fillStyle = `rgba(255,90,40,${0.12 + 0.16 * k})`; ctx.fill();
}

// Bane: a stubby robot built from a small green computer board. Parts light up as they start working.
export function drawBane(ctx, b, sx, time) {
  const st = b.state, foot = b.y - b.z, asleep = st === "nap" || (st === "intro"), happy = !maskOn(b), dizzy = st === "dizzy" || st === "tired" || (st === "fixed" && !happy);
  const shake = st === "rev" || st === "wake" ? Math.sin(time * 60) * 1.4 : 0, flash = b.flash > 0 && Math.floor(b.flash * 40) % 2 === 0;
  let kx = 1, ky = 1;
  if (asleep) { ky = 1 + Math.sin(time * 2) * 0.03; } else if (st === "crouch") { ky = 0.8; kx = 1.14; } else if (st === "hop") { ky = 1.12; kx = 0.92; } else if (st === "flop") { const k = Math.max(0, 1 - b.t / 0.25); ky = 1 - 0.38 * k; kx = 1 + 0.3 * k; }
  shadow(ctx, sx, b.y, b.z, 25);
  if (SPRITES.bane) paintedBane(ctx, b, sx + shake, foot, kx, ky, time, happy, dizzy, flash);
  else drawnBane();
  function drawnBane() {
  ctx.save(); ctx.translate(sx + shake, foot); if (st === "slide") ctx.rotate(b.face * 0.3); if (dizzy) ctx.rotate(Math.sin(time * 4) * 0.07); ctx.scale(kx * b.face, ky); ctx.lineJoin = "round"; ctx.lineCap = "round";
  const board = flash ? "#eafff2" : b.round === 2 && !happy && b.parts < 3 ? "#8f4a2c" : "#1d8a54", dark = flash ? "#cfeedd" : "#11613a";
  const step = st === "slide" ? 0 : Math.sin(time * 5) * (happy ? 1.5 : 0);
  box(ctx, -17, -7 + step, 13, 7 - Math.min(0, step), 3, "#2b3238"); box(ctx, 4, -7 - step, 13, 7, 3, "#2b3238");                       // feet
  // arms: folded across when he won't listen, up when he's happy
  const arm = (x0, y0, x1, y1) => { ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.strokeStyle = "#9fb0b8"; ctx.lineWidth = 4.6; ctx.stroke(); dot(ctx, x1, y1, 4.6, "#dfe8ec", 1.8); };
  if (happy) { arm(-20, -26, -31, -44 + Math.sin(time * 8) * 2); arm(20, -26, 31, -44 - Math.sin(time * 8) * 2); } else if (st === "slide") { arm(20, -26, 33, -30); arm(-20, -26, -32, -22); } else if (dizzy || asleep) { arm(-20, -26, -26, -9); arm(20, -26, 26, -9); } else arm(-20, -24, -29, -14);
  box(ctx, -23, -51, 46, 45, 6, board, 2.4);
  ctx.strokeStyle = dark; ctx.lineWidth = 1.6; for (const y of [-46, -11]) { ctx.beginPath(); ctx.moveTo(-18, y); ctx.lineTo(-6, y); ctx.lineTo(-2, y + 3); ctx.lineTo(18, y + 3); ctx.stroke(); }
  for (const [x, y] of [[-19, -47], [19, -47], [-19, -10], [19, -10]]) { dot(ctx, x, y, 2.4, "#e2c25f"); dot(ctx, x, y, 1.1, INK); }                 // mounting holes
  ctx.fillStyle = INK; ctx.fillRect(-16, -57, 32, 6); ctx.fillStyle = "#ecc94f"; for (let i = 0; i < 8; i++) { ctx.fillRect(-15 + i * 4, -62, 2, 6); }                 // a crew cut of gold pins
  // his face is the big chip
  box(ctx, -16, -44, 32, 21, 3, "#20272c", 2); const eye = (x) => {
    if (dizzy && !happy) { ctx.strokeStyle = "#ffe08a"; ctx.lineWidth = 1.5; ctx.beginPath(); for (let a = 0; a < 11; a += 0.4) { const r = a * 0.42; ctx.lineTo(x + Math.cos(a + time * 6) * r, -34 + Math.sin(a + time * 6) * r); } ctx.stroke(); return; }
    if (asleep) { ctx.strokeStyle = "#8ff5ff"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, -35, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); return; }
    dot(ctx, x, -34, 5, happy ? "#8ff5ff" : "#ffe9c2"); dot(ctx, x + 1.4, -33.4, 2.2, INK); dot(ctx, x + 2, -34.4, 0.8, "#fff");
    if (!happy) { ctx.fillStyle = "#20272c"; ctx.fillRect(x - 6, -40, 12, 4.6); }                                                   // heavy, bored eyelids
  };
  eye(-6); eye(8);
  if (!happy && !dizzy && !asleep) { ctx.strokeStyle = "#ff8a5c"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-12, -40); ctx.lineTo(-1, -36.6); ctx.moveTo(14, -40); ctx.lineTo(3, -36.6); ctx.stroke(); }
  ctx.strokeStyle = "#dfe8ec"; ctx.lineWidth = 1.8; ctx.beginPath(); if (happy) ctx.arc(1, -29.5, 4.5, 0.1 * Math.PI, 0.9 * Math.PI); else if (asleep) ctx.arc(1, -26.5, 1.8, 0, Math.PI * 2); else ctx.arc(1, -24.6, 3.6, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke();
  if (!happy) drawMask(ctx, b.parts, b.round === 2);
  // two ports on his tummy: shut, or wide open and letting everything through
  const open = st === "ports" ? Math.min(1, b.t / 0.4) : st === "spew" ? 1 : 0;
  for (const x of [-15, 2]) { box(ctx, x, -20, 13, 9, 1.5, "#c3ced4", 1.8); ctx.fillStyle = open ? "#ff4fd8" : "#46525a"; ctx.fillRect(x + 2.5, -18 + 2 * (1 - open), 8, 1.5 + 4 * open); }
  // the three parts
  const lamp = (x, on) => { dot(ctx, x, -7.6, 1.9, on ? "#5fffb0" : "#5a2430", 1); };
  lamp(-7, b.parts > 0); lamp(0, b.parts > 1); lamp(7, b.parts > 2);
  const up = b.parts > 0; ctx.strokeStyle = INK; ctx.lineWidth = 4; const ant = () => { ctx.beginPath(); ctx.moveTo(-19, -51); if (up) ctx.lineTo(-22, -70); else ctx.quadraticCurveTo(-24, -60, -31, -50); ctx.stroke(); }; ant(); ctx.strokeStyle = "#aebbc2"; ctx.lineWidth = 2; ant();
  dot(ctx, up ? -22 : -31, up ? -71 : -49, 3.4, up ? "#5fffb0" : "#6d777d", 1.6);
  if (up) { ctx.strokeStyle = `rgba(95,255,176,${0.4 + 0.4 * Math.sin(time * 6)})`; ctx.lineWidth = 1.6; for (const r of [7, 11]) { ctx.beginPath(); ctx.arc(-22, -71, r, -0.9, 0.9); ctx.stroke(); } }
  if (b.parts > 1) { ctx.fillStyle = "rgba(95,230,255,0.3)"; ctx.strokeStyle = "#5fe6ff"; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.roundRect(-18, -22, 36, 13, 3); ctx.fill(); ctx.stroke(); ctx.lineWidth = 0.8; ctx.beginPath(); for (let x = -13; x < 18; x += 5) { ctx.moveTo(x, -22); ctx.lineTo(x, -9); } ctx.stroke(); }
  ctx.restore();
  }
  if (happy) {                                                       // the mask pops off, tumbles and stays on the floor beside him
    const k = Math.min(1, (b.t - BANE.maskAt) / BANE.maskFly), hop = k < 0.75 ? k / 0.75 : (k - 0.75) / 0.25, high = k < 0.75 ? 34 * 4 * hop * (1 - hop) : 7 * 4 * hop * (1 - hop);
    ctx.save(); ctx.translate(sx + b.face * (4 + 44 * k), b.y + 3 - (1 - Math.min(1, k / 0.75)) * 34 - high - 7); ctx.rotate(b.face * (k * 6.28 + 0.12)); ctx.scale(b.face, k === 1 ? 0.8 : 1); if (SPRITES.bane) drawSprite(ctx, SPRITES.bane, "mask", 0, 13.5); else { ctx.translate(-1, 33.5); drawMask(ctx, 3, false); } ctx.restore();
  }
  // around him
  if (asleep) for (let i = 0; i < 3; i++) { const t = (time * 0.45 + i / 3) % 1; lettering(ctx, "Z", sx + 20 + t * 16 + Math.sin(t * 6) * 3, foot - 52 - t * 26, { size: 7 + t * 6, fill: "#bff4ff", alpha: Math.sin(t * Math.PI) }); }
  if (["wake", "crouch", "ports", "rev"].includes(st)) drawTell(ctx, sx, foot - 72, Math.min(1, b.t / 0.6));
  if (b.round === 2 && !happy && st !== "working") for (let i = 0; i < 5; i++) { const t = (time * 0.7 + i / 5) % 1; ctx.fillStyle = `rgba(235,235,235,${0.3 * (1 - t)})`; ctx.beginPath(); ctx.arc(sx - 14 + i * 7 + Math.sin(time * 2 + i) * 3, foot - 60 - t * 30, 3 + t * 6, 0, Math.PI * 2); ctx.fill(); }
  if (dizzy) for (let i = 0; i < 3; i++) { const a = time * 4 + i * 2.1; dot(ctx, sx + Math.cos(a) * 20, foot - 66 + Math.sin(a) * 5, 2.3, "#ffd84a", 1); }
  if (st === "working") { const k = b.t / BANE.working; ctx.strokeStyle = `rgba(95,255,176,${1 - k})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(sx, foot - 30, 26 + k * 40, 0, Math.PI * 2); ctx.stroke(); }
}

// tip of the drooping antenna in the round 1 poses: it lights up green once his ears are on
const TIP = { nap: [0.96, 0.2], cross: [0.955, 0.165], hop: [0.915, 0.16], flop: [0.875, 0.2], fold: [0.96, 0.175] };
function paintedBane(ctx, b, x, foot, kx, ky, time, happy, dizzy, flash) {
  const S = SPRITES.bane, name = baneFrame(b, happy), fr = S.data.frames[name], u = S.data.unit;
  if (name === "flop") { ky = 0.6 + ky * 0.4; kx = 0.6 + kx * 0.4; }                  // already painted flat
  ctx.save(); ctx.translate(x, foot); if (dizzy) ctx.rotate(Math.sin(time * 4) * 0.06); if (happy) ctx.translate(0, -Math.abs(Math.sin(time * 5)) * 2);
  if (flash) ctx.globalAlpha = 0.6;
  drawSprite(ctx, S, name, 0, 0, b.face, kx, ky); ctx.globalAlpha = 1;
  if (b.parts > 0 && TIP[name]) {
    const tx = b.face * kx * (TIP[name][0] * fr.w - fr.ax) / u, ty = ky * (TIP[name][1] - 1) * fr.h / u, g = ctx.createRadialGradient(tx, ty, 0.5, tx, ty, 9);
    g.addColorStop(0, "rgba(95,255,176,0.8)"); g.addColorStop(1, "rgba(95,255,176,0)"); ctx.fillStyle = g; ctx.fillRect(tx - 9, ty - 9, 18, 18); dot(ctx, tx, ty, 2.6, "#7dffc0");
  }
  ctx.restore();
}

// Bane's mask: a finned metal heat sink with two grumpy eye slots, held on by a clip each side. Original design.
// Drawn in his own coordinates (face centre about 1, -33.5). cracks = rounds he has lost.
function drawMask(ctx, cracks, hot) {
  const slots = () => { ctx.moveTo(-13, -40); ctx.lineTo(0, -35.5); ctx.lineTo(0, -29.5); ctx.lineTo(-11, -29.5); ctx.closePath(); ctx.moveTo(15, -40); ctx.lineTo(2, -35.5); ctx.lineTo(2, -29.5); ctx.lineTo(13, -29.5); ctx.closePath(); };
  for (const x of [-22, 18]) box(ctx, x, -36, 6, 7, 1.5, "#e2c25f", 1.6);                                                   // clips
  ctx.beginPath(); ctx.roundRect(-18, -46, 38, 26, 5); slots();
  const g = ctx.createLinearGradient(0, -46, 0, -20); g.addColorStop(0, hot ? "#ffb27a" : "#c4ced6"); g.addColorStop(1, hot ? "#b5431c" : "#69767f");
  ctx.fillStyle = g; ctx.fill("evenodd"); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.stroke();
  for (let x = -14; x <= 16; x += 5) { ctx.fillStyle = INK; ctx.fillRect(x - 0.4, -27, 2.4, 6.4); ctx.fillStyle = hot ? "#ffd9a0" : "#eef4f7"; ctx.fillRect(x + 2, -27, 0.9, 6); }   // cooling fins over his mouth
  ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
  const crack = (...p) => { ctx.beginPath(); p.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y))); ctx.stroke(); };
  if (cracks > 0) crack([7, -46], [4, -42], [8, -40], [5.5, -37]);
  if (cracks > 1) { crack([-18, -27], [-13, -28], [-10, -24], [-6, -26], [-5, -20]); crack([20, -30], [16, -28], [17, -24]); }
  if (cracks > 2) crack([1, -46], [-1, -41], [2, -37], [0, -31], [3, -26], [1, -20]);
}

// The big moment: a shield dome grows from Bane over the whole district and the junk bounces off it
export function drawShield(ctx, b, sx, time) {
  if (!b.shield) return;
  const k = Math.min(1, (b.t - BANE.shieldAt) / 0.9), e = 1 - (1 - k) ** 3, r = 30 + e * 470, y = b.y - 40;
  const g = ctx.createRadialGradient(sx, y, r * 0.55, sx, y, r); g.addColorStop(0, "rgba(95,255,210,0)"); g.addColorStop(1, `rgba(95,255,210,${0.34 - 0.2 * e})`);
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(sx, y, r, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = `rgba(200,255,240,${0.95 - 0.5 * e})`; ctx.lineWidth = 3; ctx.stroke();
  // what's left: a calm dome over his place, with junk mail bouncing off the outside
  const R = 104 * e; ctx.strokeStyle = "rgba(120,255,220,0.8)"; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.ellipse(sx, b.y, R * 1.25, R, 0, Math.PI, 0); ctx.stroke(); ctx.fillStyle = "rgba(95,255,210,0.10)"; ctx.fill();
  if (k === 1) for (let i = 0; i < 7; i++) {
    const t = (time * 0.7 + i / 7) % 1, a = Math.PI * (1.08 + 0.84 * rnd(i, 50)), hx = sx + Math.cos(a) * R * 1.25, hy = b.y + Math.sin(a) * R, d = Math.abs(t - 0.5) * 150;
    ctx.globalAlpha = 1 - Math.abs(t - 0.5) * 1.8; const x = hx + Math.cos(a) * d + (t > 0.5 ? 1 : -1) * d * 0.25, my = hy + Math.sin(a) * d;
    if (!drawItem(ctx, "mail", x, my, 18, 14.5, time * 4 + i)) { ctx.fillStyle = "#f4f7fb"; ctx.fillRect(x - 7, my - 5, 14, 10); }
    if (Math.abs(t - 0.5) < 0.06) dot(ctx, hx, hy, 6, "rgba(255,255,255,0.8)"); ctx.globalAlpha = 1;
  }
}

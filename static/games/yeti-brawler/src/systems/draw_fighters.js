// Comic-look fighters and effects, drawn in code (smooth cartoon with a dark ink outline, like the comic pages).
// Hugo: white fluffy fur, glowing cyan horns, blue nose, pink cheeks. Worm grub: dark segments, red glow, USB-plug head.
import { SPRITES, hugoFrame, darkFrame, grubFrame, spambotFrame, glitchFrame, drawSprite, drawItem, drawFrozen } from "./sprites.js";
import { DARK } from "../entities/fighters.js";
import { ATTACKS, attackPhase, isSpecial, FREEZE_TIME, DELETE_TIME } from "./combat.js";
import { shadow, drawBruce } from "./draw.js";

const INK = "#0b1220";
const ICE = "rgba(150,225,255,";

function fluffBall(ctx, x, y, r, n, puff, fill) {
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    ctx.moveTo(x + Math.cos(a) * r + puff, y + Math.sin(a) * r);
    ctx.arc(x + Math.cos(a) * r, y + Math.sin(a) * r, puff, 0, Math.PI * 2);
  }
  ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.lineWidth = 2.2; ctx.strokeStyle = INK; ctx.stroke(); ctx.fill();
}

function horn(ctx, x, y, d, glow) {
  ctx.save();
  ctx.shadowColor = glow; ctx.shadowBlur = 8;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(x + d * 10, y - 4, x + d * 9, y - 16);
  ctx.quadraticCurveTo(x + d * 6, y - 8, x - d * 3, y - 5);
  ctx.closePath();
  ctx.fillStyle = glow; ctx.fill();
  ctx.shadowBlur = 0; ctx.lineWidth = 1.2; ctx.strokeStyle = INK; ctx.stroke();
  ctx.restore();
}

function paw(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.lineWidth = 1.8; ctx.strokeStyle = INK; ctx.stroke(); ctx.fill();
}

// how far the front paw / foot is pushed out by the current attack, 0..1
function reachK(p) {
  if (!p.atk) return 0;
  const a = ATTACKS[p.atk.name], ph = attackPhase(a, p.atk.t);
  if (ph === "startup") return -0.25 * (p.atk.t / a.startup);
  if (ph === "active") return 1;
  if (ph === "recover") return 1 - (p.atk.t - a.startup - a.active) / Math.max(a.recover, 0.001);
  return 0;
}

// whoever is playing: Hugo, Bruce, or Bruce as Dark Night
export function drawFighter(ctx, p, sx, time, pose) {
  if (p.dark > 0 && SPRITES.darknight) return drawDarkNight(ctx, p, sx, time, pose);
  if (p.who === "bruce" && !SPRITES.ready) return drawBruce(ctx, p, sx, time);
  drawHugo(ctx, p, sx, time, pose);
}

function drawDarkNight(ctx, p, sx, time, pose) {
  const name = pose === "cheer" ? "victory" : darkFrame(p, DARK.time), hover = name === "stand" || name === "victory" ? 0 : 5 + Math.sin(time * 5) * 1.5, foot = p.y - p.z - hover;
  shadow(ctx, sx, p.y, p.z + hover, 16);
  const g = ctx.createRadialGradient(sx, foot - 22, 4, sx, foot - 22, 36);               // his red glow; it flickers when time is nearly up
  g.addColorStop(0, `rgba(255,70,50,${p.dark < 2.5 && Math.floor(time * 8) % 2 ? 0.08 : 0.32})`); g.addColorStop(1, "rgba(255,70,50,0)");
  ctx.fillStyle = g; ctx.fillRect(sx - 36, foot - 58, 72, 72);
  if (p.state === "hurt" && Math.floor(p.t * 20) % 2) ctx.globalAlpha = 0.55;
  const dip = name === "fly1" ? 1.2 : name === "fly2" ? -1.2 : 0;                        // each downstroke lifts him
  drawSprite(ctx, SPRITES.darknight, name, sx + (p.atk ? 4 * p.face : 0), foot + dip, p.face);
  ctx.globalAlpha = 1;
  const a = p.atk && ATTACKS[p.atk.name];
  if (a && attackPhase(a, p.atk.t) === "active" && p.atk.name.startsWith("hammer")) {     // the swing: a hot arc from behind to in front (swing 2 rises instead)
    const k = Math.min(1, (p.atk.t - a.startup) / Math.min(a.active, 0.14)), up = p.atk.name === "hammer2", from = up ? 1.1 : -2.7, to = from + (up ? -2.7 : 3.3) * k;
    ctx.save(); ctx.translate(sx, foot - 22); ctx.scale(p.face, 0.8); ctx.lineCap = "round";
    for (const [w, c] of [[9, "rgba(255,70,40,0.35)"], [4.5, "rgba(255,150,70,0.7)"], [1.8, "rgba(255,244,214,0.95)"]]) {
      ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.arc(0, 0, 38, up ? Math.min(from, to + 1.7) : Math.max(from, to - 1.7), to, up); ctx.stroke();
    }
    ctx.restore();
  }
}

export function drawHugo(ctx, p, sx, time, pose) {
  if (p.invulnT > 0 && p.state !== "hurt" && Math.floor(time * 14) % 2) return;     // safe-moment blink
  shadow(ctx, sx, p.y, p.z, 16);
  if (SPRITES.ready) {                       // the painted Hugo from the Nano pose sheets
    let kx = 1, ky = 1 + Math.sin(time * 2.2) * 0.012;                                  // breathing
    if (p.state === "jump") { const s = Math.max(-1, Math.min(1, p.vz / 235)); ky = 1 + 0.08 * s; kx = 1 - 0.05 * s; }
    if (p.landT > 0) { const k = p.landT / 0.12; ky = 1 - 0.14 * k; kx = 1 + 0.1 * k; }
    const lean = p.atk && !isSpecial(p.atk.name) ? 2 * p.face : 0;                        // step into punches
    if (p.state === "hurt" && Math.floor(p.t * 20) % 2) ctx.globalAlpha = 0.55;
    drawSprite(ctx, SPRITES[p.who] || SPRITES.hugo, pose || hugoFrame(p), sx + lean, p.y - p.z, p.face, kx, ky);
    ctx.globalAlpha = 1;
    return;
  }
  let kx = 1, ky = 1;
  if (p.state === "jump") { const s = Math.max(-1, Math.min(1, p.vz / 235)); ky = 1 + 0.15 * s; kx = 1 - 0.1 * s; }
  if (p.landT > 0) { const k = p.landT / 0.12; ky = 1 - 0.2 * k; kx = 1 + 0.15 * k; }
  const bob = p.state === "walk" ? Math.abs(Math.sin(p.t * 12)) * 2 : Math.sin(time * 2.2) * 0.7;
  const foot = p.y - p.z, cy = foot - 20 - bob, f = p.face;
  const fur = p.state === "hurt" ? "#cfe0ff" : "#f2f7fc";
  ctx.save();
  ctx.translate(sx, foot); ctx.scale(kx, ky); ctx.translate(-sx, -foot);
  const kick = p.atk && p.atk.name === "kick" ? reachK(p) : 0;
  // feet
  const step = p.state === "walk" ? Math.sin(p.t * 12) * 3 : 0;
  paw(ctx, sx - 6 * f + step, foot - 3, 5, fur);
  if (kick > 0) paw(ctx, sx + f * (10 + 14 * kick), foot - 10, 6, fur);
  else paw(ctx, sx + 6 * f - step, foot - 3, 5, fur);
  // back paw
  paw(ctx, sx - f * 15, cy + 4, 5, "#dfe9f3");
  // horns behind the head
  horn(ctx, sx - 8, cy - 11, -1, "#5fe6ff");
  horn(ctx, sx + 8, cy - 11, 1, "#5fe6ff");
  // fluffy body/head (yetis in the comic are one round fluff ball)
  fluffBall(ctx, sx, cy, 14, 14, 4.2, fur);
  ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(sx + f * 2, cy + 6, 9, 7, 0, 0, Math.PI * 2); ctx.fill();
  // face
  const fx = sx + f * 3.5, ey = cy - 3;
  for (const d of [-1, 1]) {
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.ellipse(fx + d * 4.6, ey, 3.6, 4.2, 0, 0, Math.PI * 2); ctx.fill();
    ctx.lineWidth = 1; ctx.strokeStyle = INK; ctx.stroke();
    ctx.fillStyle = "#7a4a1e"; ctx.beginPath(); ctx.arc(fx + d * 4.6 + f * 0.9, ey + 0.5, 2.3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(fx + d * 4.6 + f * 1.1, ey + 0.6, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(fx + d * 4.6 + f * 0.3, ey - 0.8, 0.8, 0, Math.PI * 2); ctx.fill();
  }
  ctx.strokeStyle = INK; ctx.lineWidth = 1.1;
  ctx.beginPath(); ctx.arc(fx - 4.6, ey - 3, 5, 1.2 * Math.PI, 1.75 * Math.PI); ctx.stroke();   // friendly arched brows
  ctx.beginPath(); ctx.arc(fx + 4.6, ey - 3, 5, 1.25 * Math.PI, 1.8 * Math.PI); ctx.stroke();
  ctx.fillStyle = "#3d7bff"; ctx.beginPath(); ctx.ellipse(fx, ey + 4.5, 2.2, 1.6, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "rgba(255,140,170,0.6)";
  ctx.beginPath(); ctx.arc(fx - 8, ey + 5, 2.2, 0, Math.PI * 2); ctx.arc(fx + 8, ey + 5, 2.2, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.beginPath();
  if (p.atk && p.atk.name !== "kick") ctx.arc(fx, ey + 8, 2, 0, Math.PI * 2);          // "hup!"
  else ctx.arc(fx, ey + 6.5, 3, 0.2 * Math.PI, 0.8 * Math.PI);                          // smile
  ctx.stroke();
  // front paw: punches out on the active frames; jab3 is a big rising swing
  const r = kick ? 0 : reachK(p);
  const big = p.atk && p.atk.name === "jab3";
  paw(ctx, sx + f * (13 + 15 * r), cy + 4 - (big ? 8 * Math.max(0, r) : 0), big ? 6.5 : 5.5, fur);
  ctx.restore();
}

export function drawGrub(ctx, e, sx, time) {
  if (e.state === "deleted") return drawPixels(ctx, e, sx);
  shadow(ctx, sx, e.y, e.z, 16);
  if (SPRITES.grub) {                        // the painted grub from the Nano sheets
    const base = e.y - e.z;
    if (e.state === "hurt" && Math.floor(e.t * 20) % 2 === 0) ctx.globalAlpha = 0.55;
    const squirm = e.state === "approach" ? 1 + Math.sin(time * 10 + e.id) * 0.03 : 1;
    drawSprite(ctx, SPRITES.grub, grubFrame(e, time), sx, base, e.face, squirm, 2 - squirm);
    ctx.globalAlpha = 1;
    if (e.state === "windup") drawTell(ctx, sx, base - 26, e.wind / 0.45);
    if (e.state === "frozen") drawCube(ctx, sx, base, e);
    return;
  }
  ctx.save(); ctx.translate(sx, e.y - e.z); ctx.scale(1.15, 1.15); ctx.translate(-sx, -(e.y - e.z));
  const wig = e.state === "frozen" ? 0 : Math.sin(time * 9 + e.id) * 2;
  const base = e.y - e.z, flash = e.state === "hurt" && Math.floor(e.t * 20) % 2 === 0;
  const f = e.face;
  for (let i = 3; i >= 0; i--) {
    const x = sx - f * i * 7, y = base - 6 - (i % 2 ? wig : -wig) * 0.6;
    ctx.beginPath(); ctx.arc(x, y, 6 - i * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = flash ? "#ffd2d2" : "#2a1d2e"; ctx.fill();
    ctx.lineWidth = 1.6; ctx.strokeStyle = INK; ctx.stroke();
    ctx.lineWidth = 0.8; ctx.strokeStyle = "rgba(255,70,80,0.55)"; ctx.stroke();      // red rim glow so it reads on the dark floor
    ctx.strokeStyle = "rgba(255,60,70,0.85)"; ctx.lineWidth = 0.9;
    ctx.beginPath(); ctx.arc(x, y, 3.5 - i * 0.4, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  }
  // USB plug head
  const hx = sx + f * 8, hy = base - 9 + wig * 0.5;
  ctx.fillStyle = "#b9c4cf"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.rect(hx - 4 + f * 3, hy - 3.5, 7, 7); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#3a4552"; ctx.fillRect(hx - 2 + f * 3.5, hy - 1.5, 3, 1.2); ctx.fillRect(hx - 2 + f * 3.5, hy + 0.8, 3, 1.2);
  ctx.fillStyle = "#ff3b4a"; ctx.shadowColor = "#ff3b4a"; ctx.shadowBlur = 5;
  ctx.beginPath(); ctx.arc(hx - f * 1.5, hy - 4.5, 1.3, 0, Math.PI * 2); ctx.arc(hx + f * 1.5, hy - 4.5, 1.3, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.restore();
  if (e.state === "windup") drawTell(ctx, sx, base - 26, e.wind / 0.45);
  if (e.state === "frozen") drawCube(ctx, sx, base, e);
}

// beaten = frozen in an ice cube (quarantine), then it pops into pixels. No blood, no death.
export function drawCube(ctx, sx, base, e) {
  const k = Math.min(1, e.t / 0.12), w = 30 * k, h = 26 * k;
  if (drawFrozen(ctx, sx, base + 1, w * 1.1, h * 1.15, e.t > FREEZE_TIME * 0.6 && Math.floor(e.t * 16) % 2)) return;
  ctx.fillStyle = ICE + "0.45)"; ctx.strokeStyle = ICE + "0.95)"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.rect(sx - w / 2, base - h - 1, w, h); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(sx - w / 2 + 3, base - h + 3); ctx.lineTo(sx - w / 2 + 9, base - h + 3); ctx.moveTo(sx - w / 2 + 3, base - h + 3); ctx.lineTo(sx - w / 2 + 3, base - h + 9); ctx.stroke();
  if (e.t > FREEZE_TIME * 0.6 && Math.floor(e.t * 16) % 2) {
    ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(sx - w / 2, base - h - 1, w, h);
  }
}

export function drawPixels(ctx, e, sx) {
  const k = e.t / DELETE_TIME, base = e.y - 12;
  for (let i = 0; i < 18; i++) {
    const a = i * 2.39996 + e.id, sp = 18 + (i % 5) * 9;
    ctx.globalAlpha = Math.max(0, 1 - k);
    ctx.fillStyle = i % 3 ? "#9fe8ff" : "#ffffff";
    const s = 3 - k * 2;
    ctx.fillRect(sx + Math.cos(a) * sp * k - s / 2, base + Math.sin(a) * sp * k - 10 * k * k - s / 2, s, s);
  }
  ctx.globalAlpha = 1;
}

// hit spark: a little star burst (cyan/white, never red)
export function drawSpark(ctx, sp, sx) {
  const k = sp.t / 0.18;
  ctx.strokeStyle = `rgba(220,250,255,${1 - k})`; ctx.lineWidth = 2;
  ctx.beginPath();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2 + sp.seed, r0 = 3 + 6 * k, r1 = 8 + 10 * k;
    ctx.moveTo(sx + Math.cos(a) * r0, sp.y + Math.sin(a) * r0); ctx.lineTo(sx + Math.cos(a) * r1, sp.y + Math.sin(a) * r1);
  }
  ctx.stroke();
}

// "!" above an enemy that is winding up: the tell that an attack is coming
export function drawTell(ctx, sx, topY, k) {
  ctx.fillStyle = "#ffd84a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
  ctx.font = "bold 12px monospace"; ctx.textAlign = "center";
  const y = topY - 4 - 3 * Math.sin(k * Math.PI);
  ctx.strokeText("!", sx, y); ctx.fillText("!", sx, y); ctx.textAlign = "left";
}

// Spam bot: a boxy grey robot with a mail-slot mouth, red visor and a blinking antenna
export function drawSpambot(ctx, e, sx, time) {
  if (e.state === "deleted") return drawPixels(ctx, e, sx);
  shadow(ctx, sx, e.y, e.z, 14);
  if (SPRITES.spambot) {                     // the painted spam bot from the Nano sheets
    const base = e.y - e.z;
    if (e.state === "hurt" && Math.floor(e.t * 20) % 2 === 0) ctx.globalAlpha = 0.55;
    const bob = e.state === "approach" || e.state === "enter" ? Math.abs(Math.sin(time * 8 + e.id)) * 1 : 0;
    drawSprite(ctx, SPRITES.spambot, spambotFrame(e, time), sx, base - bob, e.face);
    ctx.globalAlpha = 1;
    if (e.state === "windup") drawTell(ctx, sx, base - 58, e.wind / 0.6);
    if (e.state === "frozen") drawCube(ctx, sx, base, e);
    return;
  }
  const base = e.y - e.z, f = e.face, flash = e.state === "hurt" && Math.floor(e.t * 20) % 2 === 0;
  const walk = e.state === "approach" || e.state === "enter" ? Math.sin(time * 10 + e.id) * 2 : 0;
  const body = flash ? "#e8eef5" : "#8d98a6";
  ctx.lineWidth = 1.8; ctx.strokeStyle = INK;
  ctx.fillStyle = "#4a5361";
  ctx.fillRect(sx - 7 + walk, base - 7, 5, 7); ctx.strokeRect(sx - 7 + walk, base - 7, 5, 7);
  ctx.fillRect(sx + 2 - walk, base - 7, 5, 7); ctx.strokeRect(sx + 2 - walk, base - 7, 5, 7);
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(sx - 11, base - 30, 22, 24, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1b222c"; ctx.fillRect(sx - 6, base - 18, 12, 3);                       // mail slot
  ctx.fillStyle = "#fff"; ctx.fillRect(sx - 4, base - 20, 8, 2);
  ctx.fillStyle = body; ctx.beginPath(); ctx.roundRect(sx - 9, base - 42, 18, 13, 4); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#ff3b4a"; ctx.shadowColor = "#ff3b4a"; ctx.shadowBlur = 6;
  ctx.fillRect(sx - 6 + f * 1.5, base - 38, 12, 4); ctx.shadowBlur = 0;
  ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(sx, base - 42); ctx.lineTo(sx, base - 49); ctx.stroke();
  ctx.fillStyle = Math.sin(time * 6 + e.id) > 0 ? "#ffd84a" : "#6b5a1a"; ctx.beginPath(); ctx.arc(sx, base - 50, 2, 0, Math.PI * 2); ctx.fill();
  // arm: raised with an envelope while winding up
  const up = e.state === "windup";
  ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sx + f * 10, base - 24);
  ctx.lineTo(sx + f * (up ? 6 : 15), base - (up ? 40 : 14)); ctx.stroke();
  if (up) drawMailIcon(ctx, sx + f * 6, base - 44, 0);
  if (e.state === "windup") drawTell(ctx, sx, base - 56, e.wind / 0.6);
  if (e.state === "frozen") drawCube(ctx, sx, base, Object.assign({}, e, { t: e.t }));
}

function drawMailIcon(ctx, x, y, rot) {
  if (drawItem(ctx, "mail", x, y, 18, 14.5, rot)) return;
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  ctx.fillStyle = "#f4f7fb"; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
  ctx.fillRect(-7, -5, 14, 10); ctx.strokeRect(-7, -5, 14, 10);
  ctx.beginPath(); ctx.moveTo(-7, -5); ctx.lineTo(0, 1); ctx.lineTo(7, -5); ctx.stroke();
  ctx.fillStyle = "#ff3b4a"; ctx.beginPath(); ctx.arc(4, 2, 2, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function drawMail(ctx, m, sx) {
  shadow(ctx, sx, m.y, m.z, 6);
  drawMailIcon(ctx, sx, m.y - m.z - 6, Math.sin(m.t * 12) * 0.3);
}

// Glitch: a flickering purple square creature with colour-split copies around it
export function drawGlitch(ctx, e, sx, time) {
  if (e.state === "deleted") return drawPixels(ctx, e, sx);
  shadow(ctx, sx, e.y, e.z, 12);
  const base = e.y - e.z - 6, jitter = (Math.sin(time * 47 + e.id) > 0.6 ? 2 : 0) + (e.flash > 0 ? 4 : 0);
  const shake = e.state === "windup" ? Math.sin(time * 60) * 1.5 : 0;
  if (SPRITES.glitch) {                      // the painted glitch from the Nano sheet
    const hover = Math.sin(time * 3 + e.id) * 1.5;
    if (e.state === "hurt" && Math.floor(e.t * 20) % 2 === 0) ctx.globalAlpha = 0.55;
    if (jitter) {                            // broken-screen flicker: a pink and a cyan ghost either side
      ctx.globalAlpha *= 0.35;
      drawSprite(ctx, SPRITES.glitch, glitchFrame(e), sx + shake - jitter, base + hover, e.face);
      drawSprite(ctx, SPRITES.glitch, glitchFrame(e), sx + shake + jitter, base + hover, e.face);
      ctx.globalAlpha /= 0.35;
    }
    drawSprite(ctx, SPRITES.glitch, glitchFrame(e), sx + shake, base + hover, e.face);
    ctx.globalAlpha = 1;
    if (e.state === "windup") drawTell(ctx, sx, base - 34, e.wind / 0.5);
    if (e.state === "frozen") drawCube(ctx, sx, e.y - e.z, e);
    return;
  }
  const x = sx + shake, top = base - 22 + Math.sin(time * 3 + e.id) * 1.5;
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = "#ff3bd0"; ctx.fillRect(x - 10 - jitter, top, 20, 20);
  ctx.fillStyle = "#3bf0ff"; ctx.fillRect(x - 10 + jitter, top + 1, 20, 20);
  ctx.globalAlpha = 1;
  ctx.fillStyle = e.state === "hurt" && Math.floor(e.t * 20) % 2 === 0 ? "#f0d8ff" : "#7b2ff7";
  ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.rect(x - 10, top, 20, 20); ctx.fill(); ctx.stroke();
  for (let i = 0; i < 4; i++) { ctx.fillStyle = "rgba(255,255,255,0.18)"; ctx.fillRect(x - 10 + ((i * 7 + Math.floor(time * 9)) % 18), top + 3 + i * 4, 4, 2); }
  const f = e.face;
  ctx.fillStyle = "#fff"; ctx.fillRect(x - 5 + f * 2, top + 6, 4, 5); ctx.fillRect(x + 2 + f * 2, top + 6, 4, 5);
  ctx.fillStyle = INK; ctx.fillRect(x - 4 + f * 3, top + 8, 2, 2); ctx.fillRect(x + 3 + f * 3, top + 8, 2, 2);
  ctx.strokeStyle = "#fff"; ctx.lineWidth = 1; ctx.beginPath();
  ctx.moveTo(x - 5, top + 15); ctx.lineTo(x - 2, top + 13); ctx.lineTo(x + 1, top + 15); ctx.lineTo(x + 4, top + 13); ctx.lineTo(x + 6, top + 15); ctx.stroke();
  if (e.state === "attack") { ctx.strokeStyle = "rgba(160,120,255,0.6)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - f * 12, top + 6); ctx.lineTo(x - f * 30, top + 6); ctx.moveTo(x - f * 12, top + 14); ctx.lineTo(x - f * 26, top + 14); ctx.stroke(); }
  if (e.state === "windup") drawTell(ctx, sx, top - 4, e.wind / 0.5);
  if (e.state === "frozen") drawCube(ctx, sx, e.y - e.z, e);
}

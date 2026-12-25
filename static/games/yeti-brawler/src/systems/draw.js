// Placeholder art, all drawn in code (stage 1 of the art plan). Colours follow the comic:
// Bruce = black fur, glowing cyan horns and nose, pink cheeks. Real sprites replace these in stage 2.
import { FACE } from "./comic.js";
import { VIEW_W, VIEW_H, FLOOR_TOP } from "../config.js";
import { ART, drawLibraryArt, drawLibraryFrontArt } from "./art.js";

export const COLORS = {
  bg: "#060b16", wall: "#0b1426", shelf: "#142039", trim: "#36d8ff", rack: "#0e1830", floor: "#0a1220",
  bruceFur: "#15151c", bruceHorn: "#5fe6ff", cheek: "#ff8fb0", text: "#d6eef7", dim: "#7ea3b5", warn: "#ff5d6c",
};

// cheap repeatable "random" per index, so the scenery never flickers
const rnd = (i, k = 0) => { const s = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return s - Math.floor(s); };

// The Dark Library (the team's NAS HQ), drawn deep like the inside of a machine: far vault of book towers with
// falling data light (parallax 0.2), ceiling coolant pipes that burst mist + hanging cables (0.45), NAS racks with
// cable runs (0.65), a metal grate floor (1.0). drawLibraryFront adds dark cables/pillars in front (1.25).
const INK = "#050911";
export function drawLibrary(ctx, camX, time) {
  if (ART.ready) return drawLibraryArt(ctx, camX, time);       // the painted Dark Library
  const sky = ctx.createLinearGradient(0, 0, 0, FLOOR_TOP);
  sky.addColorStop(0, "#03060d"); sky.addColorStop(0.6, "#071226"); sky.addColorStop(1, "#0b1a33");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, VIEW_W, VIEW_H);

  // far vault: arches + tall book towers fading into the dark
  const fx = camX * 0.2, aw = 120;
  for (let i = Math.floor(fx / aw) - 1; i <= Math.floor((fx + VIEW_W) / aw) + 1; i++) {
    const x = i * aw - fx;
    ctx.strokeStyle = "rgba(54,216,255,0.10)"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(x + aw / 2, 70, aw / 2 - 4, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = "#081226"; ctx.fillRect(x + 8, 40, 22, FLOOR_TOP - 40); ctx.fillRect(x + aw - 30, 40, 22, FLOOR_TOP - 40);
    for (let r = 0; r < 12; r++) for (const bx of [x + 10, x + aw - 28]) {
      const h = rnd(i * 31 + r, bx) * 0.5 + 0.15;
      ctx.fillStyle = `hsla(${[195, 280, 320, 40][Math.floor(rnd(i, r + bx) * 4)]}, 70%, 55%, ${h * 0.35})`;
      ctx.fillRect(bx, 46 + r * 9, 18, 5);
    }
    // falling data light between the towers
    const k = (time * 0.25 + rnd(i, 7)) % 1;
    const g = ctx.createLinearGradient(0, 30, 0, FLOOR_TOP);
    g.addColorStop(0, "rgba(95,230,255,0)"); g.addColorStop(k, "rgba(95,230,255,0.10)"); g.addColorStop(Math.min(1, k + 0.15), "rgba(95,230,255,0)");
    ctx.fillStyle = g; ctx.fillRect(x + 42, 30, aw - 84, FLOOR_TOP - 30);
    ctx.fillStyle = "rgba(95,230,255,0.35)";
    for (let d = 0; d < 4; d++) { const yy = 30 + ((time * 40 + d * 37 + rnd(i, d) * 90) % (FLOOR_TOP - 30)); ctx.fillRect(x + 50 + d * 6, yy, 1.5, 4); }
  }

  // ceiling: big coolant pipes with joints and valves; mist bursts every few seconds
  const px = camX * 0.45, pw = 260;
  ctx.fillStyle = "#0e1a30"; ctx.fillRect(0, 0, VIEW_W, 10);
  for (const [y, h, c] of [[12, 9, "#16243f"], [24, 6, "#122036"]]) {
    ctx.fillStyle = c; ctx.fillRect(0, y, VIEW_W, h);
    ctx.fillStyle = "rgba(95,230,255,0.18)"; ctx.fillRect(0, y + 1, VIEW_W, 1);
    ctx.fillStyle = INK; ctx.fillRect(0, y + h - 1, VIEW_W, 1);
  }
  for (let i = Math.floor(px / pw) - 1; i <= Math.floor((px + VIEW_W) / pw) + 1; i++) {
    const x = i * pw - px;
    for (const jx of [x + 20, x + 150]) { ctx.fillStyle = "#22355a"; ctx.fillRect(jx, 10, 7, 13); ctx.fillStyle = INK; ctx.fillRect(jx + 7, 10, 1, 13); }
    // hanging cables (sagging curves) from the pipes
    ctx.strokeStyle = "#0a1324"; ctx.lineWidth = 3;
    for (let c = 0; c < 3; c++) {
      const a = x + 40 + c * 55, b = a + 40 + rnd(i, c) * 30, sag = 30 + rnd(c, i) * 30 + Math.sin(time * 0.8 + c + i) * 1.5;
      ctx.beginPath(); ctx.moveTo(a, 20); ctx.quadraticCurveTo((a + b) / 2, 20 + sag, b, 20); ctx.stroke();
    }
    // valve + coolant burst (cyan mist jet)
    const vx = x + 210;
    ctx.fillStyle = "#2b4470"; ctx.beginPath(); ctx.arc(vx, 21, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1; ctx.stroke();
    const cyc = (time + rnd(i, 3) * 5) % 5.5;
    if (cyc < 1.3) {
      const k = cyc / 1.3, power = Math.sin(k * Math.PI);
      for (let m = 0; m < 26; m++) {
        const t = (m / 26 + time * 2.2) % 1, spread = (rnd(m, i) - 0.5) * 30 * t;
        ctx.fillStyle = `rgba(170,235,255,${(1 - t) * 0.55 * power})`;
        const r = 1.5 + t * 6;
        ctx.beginPath(); ctx.arc(vx + spread + t * 14, 26 + t * 90 * power, r, 0, Math.PI * 2); ctx.fill();
      }
    } else if (Math.floor(time * 3 + i) % 4 === 0) {           // drip between bursts
      ctx.fillStyle = "rgba(170,235,255,0.7)"; ctx.fillRect(vx, 27 + ((time * 120) % 60), 1.5, 3);
    }
  }

  // NAS racks with blinking drives, cable runs and labels; shelves of books between them
  const rx = camX * 0.65, rw = 180;
  for (let i = Math.floor(rx / rw) - 1; i <= Math.floor((rx + VIEW_W) / rw) + 1; i++) {
    const x = i * rw - rx + 16;
    // book shelf behind/beside
    ctx.fillStyle = "#0c1830"; ctx.fillRect(x + 76, 74, 84, FLOOR_TOP - 76);
    for (let row = 0; row < 4; row++) {
      const y = 80 + row * 18;
      ctx.fillStyle = "#18284a"; ctx.fillRect(x + 78, y + 13, 80, 2);
      for (let b = 0; b < 10; b++) {
        const hue = [190, 200, 280, 320, 40][Math.floor(rnd(i * 50 + row * 9 + b) * 5)];
        ctx.fillStyle = `hsla(${hue}, 75%, 58%, ${0.3 + 0.25 * rnd(i, row * 9 + b)})`;
        ctx.fillRect(x + 81 + b * 7.6, y + 1 + rnd(b, i) * 3, 5, 12 - rnd(b, i) * 3);
      }
    }
    // rack
    ctx.fillStyle = "#0f1b34"; ctx.fillRect(x, 56, 66, FLOOR_TOP - 48);
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.strokeRect(x, 56, 66, FLOOR_TOP - 48);
    ctx.strokeStyle = "rgba(54,216,255,0.45)"; ctx.lineWidth = 1; ctx.strokeRect(x + 2.5, 58.5, 61, FLOOR_TOP - 53);
    for (let bay = 0; bay < 5; bay++) {
      const y = 66 + bay * 17;
      ctx.fillStyle = "#17284a"; ctx.fillRect(x + 6, y, 54, 12);
      ctx.fillStyle = "#0b1426"; for (let v = 0; v < 6; v++) ctx.fillRect(x + 9 + v * 5, y + 3, 3, 6);
      const on = Math.sin(time * (3 + rnd(i, bay) * 6) + rnd(bay, i) * 6) > 0.2;
      ctx.fillStyle = on ? "#5fffb0" : "#1d4a3a"; ctx.fillRect(x + 50, y + 4, 3, 3);
      ctx.fillStyle = Math.sin(time * 9 + bay + i) > 0.7 ? "#ffb347" : "#3a2a14"; ctx.fillRect(x + 54, y + 4, 3, 3);
    }
    // cable run from the rack top into the ceiling
    ctx.strokeStyle = "#0a1324"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(x + 14, 56); ctx.bezierCurveTo(x + 10, 40, x + 30, 34, x + 26, 22); ctx.stroke();
    ctx.strokeStyle = "rgba(255,93,108,0.35)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x + 48, 56); ctx.bezierCurveTo(x + 54, 42, x + 40, 34, x + 46, 22); ctx.stroke();
    ctx.fillStyle = "rgba(54,216,255,0.85)"; ctx.font = "bold 6px monospace";
    ctx.fillText("DARK-LIBRARY", x + 8, 53);
  }

  // floor: metal grate in perspective with glowing circuit traces and light pools
  const g = ctx.createLinearGradient(0, FLOOR_TOP - 10, 0, VIEW_H);
  g.addColorStop(0, "#0f1c36"); g.addColorStop(1, "#04070d");
  ctx.fillStyle = g; ctx.fillRect(0, FLOOR_TOP - 10, VIEW_W, VIEW_H - FLOOR_TOP + 10);
  ctx.fillStyle = "#1a2c50"; ctx.fillRect(0, FLOOR_TOP - 12, VIEW_W, 3);
  ctx.strokeStyle = "rgba(54,216,255,0.9)"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(0, FLOOR_TOP - 9.5); ctx.lineTo(VIEW_W, FLOOR_TOP - 9.5); ctx.stroke();
  for (let k = Math.floor(camX / 90) - 1; k < Math.floor((camX + VIEW_W) / 90) + 2; k++) {     // light pools from the racks
    const x0 = k * 90 - camX * 1.0 + 40;
    const lg = ctx.createRadialGradient(x0, FLOOR_TOP + 6, 2, x0, FLOOR_TOP + 6, 50);
    lg.addColorStop(0, "rgba(54,216,255,0.10)"); lg.addColorStop(1, "rgba(54,216,255,0)");
    ctx.fillStyle = lg; ctx.fillRect(x0 - 50, FLOOR_TOP - 8, 100, 40);
  }
  ctx.strokeStyle = "rgba(54,216,255,0.10)";
  for (let k = Math.floor(camX / 30) - 8; k < Math.floor((camX + VIEW_W) / 30) + 8; k++) {
    const x0 = k * 30 - camX;
    ctx.beginPath(); ctx.moveTo(x0, FLOOR_TOP - 9); ctx.lineTo(x0 + (x0 - VIEW_W / 2) * 0.45, VIEW_H); ctx.stroke();
  }
  for (const y of [178, 190, 204, 220, 238, 258]) { ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(VIEW_W, y + 0.5); ctx.stroke(); }
  for (let k = Math.floor(camX / 170) - 1; k < Math.floor((camX + VIEW_W) / 170) + 2; k++) {
    const x0 = k * 170 - camX + 30, pulse = (time * 0.8 + k * 0.37) % 1;
    ctx.strokeStyle = "rgba(95,230,255,0.28)";
    ctx.beginPath(); ctx.moveTo(x0, 266); ctx.lineTo(x0 + 30, 236); ctx.lineTo(x0 + 90, 236); ctx.stroke();
    ctx.fillStyle = "rgba(95,230,255,0.6)"; ctx.fillRect(x0 + 88, 234, 4, 4);
    const px2 = pulse < 0.33 ? x0 + 30 * (pulse / 0.33) : x0 + 30 + 60 * ((pulse - 0.33) / 0.67);
    const py2 = pulse < 0.33 ? 266 - 30 * (pulse / 0.33) : 236;
    ctx.fillStyle = "rgba(200,250,255,0.9)"; ctx.fillRect(px2 - 1, py2 - 1, 3, 3);
  }
}

// In front of the fighters: thick dark cables hanging from the top edge and the odd pillar with a rim light.
export function drawLibraryFront(ctx, camX, time) {
  if (ART.ready) return drawLibraryFrontArt(ctx, camX, time);
  const fx = camX * 1.25, pw = 640;
  for (let i = Math.floor(fx / pw) - 1; i <= Math.floor((fx + VIEW_W) / pw) + 1; i++) {
    const x = i * pw - fx + 300;
    // pillar
    ctx.globalAlpha = 0.6;                                   // see-through so the fight behind stays readable
    ctx.fillStyle = INK; ctx.fillRect(x, 0, 16, VIEW_H);
    ctx.fillStyle = "#0d1830"; for (let y = 30; y < VIEW_H; y += 46) ctx.fillRect(x + 2, y, 12, 3);
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(54,216,255,0.45)"; ctx.fillRect(x + 15, 0, 1, VIEW_H);
    // cable loops hanging from the top
    ctx.strokeStyle = INK; ctx.lineWidth = 7;
    const sway = Math.sin(time * 0.9 + i) * 2;
    ctx.beginPath(); ctx.moveTo(x - 150, -4); ctx.quadraticCurveTo(x - 110 + sway, 44, x - 60, -4); ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(x + 40, -4); ctx.quadraticCurveTo(x + 90 + sway, 30, x + 150, -4); ctx.stroke();
    ctx.strokeStyle = "rgba(95,230,255,0.25)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x - 150, -2); ctx.quadraticCurveTo(x - 110 + sway, 40, x - 60, -2); ctx.stroke();
  }
}

// a checkpoint terminal (gordon / CHI): placeholder box with a screen
export function drawTerminal(ctx, sx, y, label, lit) {
  ctx.fillStyle = "#101a30"; ctx.fillRect(sx - 12, y - 34, 24, 34);
  ctx.fillStyle = lit ? "#5fffb0" : "#36d8ff"; ctx.globalAlpha = lit ? 0.9 : 0.6;
  ctx.fillRect(sx - 9, y - 31, 18, 12); ctx.globalAlpha = 1;
  ctx.fillStyle = "#04070c"; ctx.font = "bold 6px monospace"; ctx.textAlign = "center";
  ctx.fillText(label, sx, y - 22); ctx.textAlign = "left";
}

export function shadow(ctx, sx, y, z, r) {
  const k = Math.max(0.45, 1 - z / 120);
  ctx.fillStyle = "rgba(0,0,0,0.45)";
  ctx.beginPath(); ctx.ellipse(sx, y, r * k, r * 0.35 * k, 0, 0, Math.PI * 2); ctx.fill();
}

// Bruce placeholder: round black yeti, cyan horns, letter B. Squash and stretch so motion reads clearly.
export function drawBruce(ctx, p, sx, time) {
  shadow(ctx, sx, p.y, p.z, 14);
  let sxk = 1, syk = 1;
  if (p.state === "jump") { const s = Math.max(-1, Math.min(1, p.vz / 235)); syk = 1 + 0.18 * s; sxk = 1 - 0.12 * s; }
  if (p.landT > 0) { const k = p.landT / 0.12; syk = 1 - 0.22 * k; sxk = 1 + 0.18 * k; }
  const bob = p.state === "walk" ? Math.abs(Math.sin(p.t * 12)) * 2 : Math.sin(time * 2) * 0.6;
  const by = p.y - p.z - 16 - bob;
  ctx.save(); ctx.translate(sx, p.y - p.z); ctx.scale(sxk, syk); ctx.translate(-sx, -(p.y - p.z));
  // horns
  ctx.fillStyle = COLORS.bruceHorn; ctx.shadowColor = COLORS.bruceHorn; ctx.shadowBlur = 6;
  for (const d of [-1, 1]) {
    ctx.beginPath(); ctx.moveTo(sx + d * 6, by - 10); ctx.lineTo(sx + d * 14, by - 22); ctx.lineTo(sx + d * 11, by - 8); ctx.fill();
  }
  ctx.shadowBlur = 0;
  // fur body (fluffy edge = ring of small circles)
  ctx.fillStyle = COLORS.bruceFur;
  for (let a = 0; a < 12; a++) { const t = (a / 12) * Math.PI * 2; ctx.beginPath(); ctx.arc(sx + Math.cos(t) * 12, by + Math.sin(t) * 13, 4, 0, Math.PI * 2); ctx.fill(); }
  ctx.beginPath(); ctx.arc(sx, by, 13, 0, Math.PI * 2); ctx.fill();
  // face toward where he's facing
  const fx = sx + p.face * 3;
  ctx.fillStyle = "#f4fbff";
  ctx.beginPath(); ctx.arc(fx - 4, by - 3, 3, 0, Math.PI * 2); ctx.arc(fx + 4, by - 3, 3, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#0b1a24";
  ctx.beginPath(); ctx.arc(fx - 4 + p.face, by - 3, 1.5, 0, Math.PI * 2); ctx.arc(fx + 4 + p.face, by - 3, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = COLORS.bruceHorn; ctx.beginPath(); ctx.arc(fx, by + 1, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = COLORS.cheek; ctx.globalAlpha = 0.6;
  ctx.beginPath(); ctx.arc(fx - 8, by + 2, 2, 0, Math.PI * 2); ctx.arc(fx + 8, by + 2, 2, 0, Math.PI * 2); ctx.fill();
  ctx.globalAlpha = 1;
  // label + feet
  ctx.fillStyle = COLORS.bruceHorn; ctx.font = "bold 7px monospace"; ctx.textAlign = "center";
  ctx.fillText("B", sx, by + 10); ctx.textAlign = "left";
  ctx.fillStyle = COLORS.bruceFur;
  const step = p.state === "walk" ? Math.sin(p.t * 12) * 3 : 0;
  ctx.fillRect(sx - 8 + step, p.y - p.z - 4, 6, 4); ctx.fillRect(sx + 2 - step, p.y - p.z - 4, 6, 4);
  ctx.restore();
}

export function text(ctx, s, x, y, { size = 8, color = COLORS.text, align = "left", bold = true, alpha = 1 } = {}) {
  ctx.globalAlpha = alpha; ctx.fillStyle = color; ctx.textAlign = align;
  ctx.font = `${bold ? "bold " : ""}${size}px ${FACE}`; ctx.fillText(s, x, y);
  ctx.textAlign = "left"; ctx.globalAlpha = 1;
}

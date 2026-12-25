// The Big Worm and the failing hard drive, drawn in code in the comic style (dark ink outlines, glow accents).
import { FLOOR_TOP, VIEW_W } from "../config.js";
import { shadow } from "./draw.js";
import { drawTell } from "./draw_fighters.js";
import { DRIVE } from "./hazards.js";
import { BOSS } from "../entities/boss_worm.js";
import { lettering } from "./comic.js";
import { SPRITES, bigwormFrame, drawSprite, drawFrozen, driveFrame } from "./sprites.js";

const INK = "#0b1220";
const clamp01 = (v) => Math.max(0, Math.min(1, v));

// one body segment: a dark drive platter with a red rim and a silver hub
function segment(ctx, x, y, r, flash, time, i) {
  ctx.fillStyle = flash ? "#ffe0e0" : "#251a2c";
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,70,80,0.6)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r - 1.5, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = "rgba(190,205,225,0.35)"; ctx.beginPath(); ctx.arc(x, y, r * 0.62, time * 3 + i, time * 3 + i + 2.2); ctx.stroke();
  ctx.fillStyle = "#aab6c6"; ctx.beginPath(); ctx.arc(x, y, r * 0.2, 0, Math.PI * 2); ctx.fill();
}

export function drawBigWorm(ctx, b, sx, time) {
  const f = b.face, foot = b.y;
  if (b.state === "deleted") return bigPixels(ctx, b, sx);
  if (b.state === "under") return crack(ctx, b, sx, time);
  // how far out of the floor it is (rising in, sinking out, erupting)
  let rise = 1;
  if (b.state === "intro") rise = clamp01(b.t / (BOSS.intro * 0.7));
  if (b.state === "burrow") rise = 1 - clamp01(b.t / BOSS.burrow);
  if (b.state === "erupt") rise = clamp01(b.t / 0.12);
  shadow(ctx, sx, foot, 0, 34);
  ctx.save();
  ctx.beginPath(); ctx.rect(sx - 200, -500, 400, foot + 500 - 2); ctx.clip();       // below the floor is hidden
  ctx.translate(0, (1 - rise) * 70);
  const flash = b.flash > 0 && Math.floor(b.flash * 40) % 2 === 0;
  if (SPRITES.bigworm) {                     // the painted Big Worm from the Nano sheet
    let lean = 0, kx = 1;
    if (b.state === "windup") lean = -f * 6 * clamp01(b.t / 0.25);              // pulls back before the lunge
    if (b.state === "lunge") { lean = f * 8; kx = 1.12; }
    const breathe = b.state === "approach" ? 1 + Math.sin(time * 4) * 0.02 : 1;
    if (flash) ctx.globalAlpha = 0.55;
    drawSprite(ctx, SPRITES.bigworm, bigwormFrame(b), sx + lean, foot, f, kx, breathe);
    ctx.globalAlpha = 1;
    if (b.state === "lunge") {                                       // speed lines
      ctx.strokeStyle = "rgba(255,120,130,0.6)"; ctx.lineWidth = 2;
      for (const o of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(sx - f * 80, foot - 22 + o); ctx.lineTo(sx - f * 50, foot - 22 + o); ctx.stroke(); }
    }
    ctx.restore();
    if (b.state === "burrow" || b.state === "erupt" || b.state === "intro") dust(ctx, sx, foot, time, b.t);
    if (b.state === "windup") drawTell(ctx, sx + lean, foot - 90, b.t / BOSS.windup);
    if (b.state === "frozen") bigCube(ctx, sx, foot, b);
    return;
  }
  let hx = 0, hy = 0, stretch = 1;                                                    // head offset by state
  if (b.state === "windup") { hx = -f * 10 * clamp01(b.t / 0.25); hy = -6; }
  if (b.state === "lunge") { hx = f * 10; stretch = 1.25; }
  if (b.state === "tired") { hy = 8; }
  // body: segments trail behind the head in a wave
  const n = 6;
  for (let i = n; i >= 1; i--) {
    const x = sx - f * i * 11 * stretch + hx * (1 - i / n);
    const y = foot - 12 - Math.sin(time * 4 - i * 0.8) * 3 - (n - i) * 2 + hy * (1 - i / n);
    segment(ctx, x, y, 14 - i * 0.9, flash, time, i);
  }
  // head: a big USB-A plug snout + eyes
  const x = sx + hx, y = foot - 30 + hy - Math.sin(time * 4) * 2;
  ctx.fillStyle = flash ? "#ffe0e0" : "#2d1f35"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.ellipse(x, y, 19, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,70,80,0.65)"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.ellipse(x, y, 17, 15, 0, 0, Math.PI * 2); ctx.stroke();
  const px = x + f * 16;
  ctx.fillStyle = "#c9d3df"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(px - (f > 0 ? 0 : 16), y - 7, 16, 14, 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = INK; ctx.fillRect(px + f * 5 - 2, y - 4, 4, 3); ctx.fillRect(px + f * 5 - 2, y + 1, 4, 3);
  // eyes (angry brows, glowing red), droopy when tired
  ctx.fillStyle = "#ff3b4a"; ctx.shadowColor = "#ff3b4a"; ctx.shadowBlur = 8;
  const ey = y - 7, tired = b.state === "tired";
  for (const d of [-4, 5]) { ctx.beginPath(); ctx.ellipse(x + f * 3 + d, ey, 3, tired ? 1.2 : 3, 0, 0, Math.PI * 2); ctx.fill(); }
  ctx.shadowBlur = 0;
  ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(x + f * 3 - 8, ey - 6 + (tired ? 2 : 0)); ctx.lineTo(x + f * 3 - 1, ey - 3); ctx.moveTo(x + f * 3 + 10, ey - 6 + (tired ? 2 : 0)); ctx.lineTo(x + f * 3 + 2, ey - 3); ctx.stroke();
  // cable "antennae"
  ctx.strokeStyle = "#7d8aa0"; ctx.lineWidth = 1.5;
  for (const d of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + d * 6, y - 15); ctx.quadraticCurveTo(x + d * 12, y - 30, x + d * 4 + Math.sin(time * 3 + d) * 3, y - 34); ctx.stroke(); }
  ctx.fillStyle = "#ff3b4a"; for (const d of [-1, 1]) { ctx.beginPath(); ctx.arc(x + d * 4 + Math.sin(time * 3 + d) * 3, y - 34, 1.8, 0, Math.PI * 2); ctx.fill(); }
  if (b.state === "lunge") {                                         // speed lines
    ctx.strokeStyle = "rgba(255,120,130,0.6)"; ctx.lineWidth = 2;
    for (const o of [-10, 0, 10]) { ctx.beginPath(); ctx.moveTo(sx - f * 80, foot - 22 + o); ctx.lineTo(sx - f * 50, foot - 22 + o); ctx.stroke(); }
  }
  if (tired) {                                                       // dizzy stars: the window to hit back
    ctx.fillStyle = "#ffd84a";
    for (let i = 0; i < 3; i++) { const a = time * 5 + i * 2.1; ctx.fillRect(x + Math.cos(a) * 14 - 1.5, y - 26 + Math.sin(a) * 4 - 1.5, 3, 3); }
  }
  ctx.restore();
  if (b.state === "burrow" || b.state === "erupt" || b.state === "intro") dust(ctx, sx, foot, time, b.t);
  if (b.state === "windup") drawTell(ctx, sx + hx, foot - 70, b.t / BOSS.windup);
  if (b.state === "frozen") bigCube(ctx, sx, foot, b);
}

function dust(ctx, sx, foot, time, t) {
  ctx.fillStyle = "rgba(120,140,170,0.7)";
  for (let i = 0; i < 10; i++) {
    const a = i * 0.7 + 0.2, r = 10 + ((t * 60 + i * 7) % 30);
    ctx.fillRect(sx + Math.cos(a + Math.PI) * r * (i % 2 ? 1 : -1), foot - Math.abs(Math.sin(a)) * r * 0.6, 2.5, 2.5);
  }
}

// underground: a crack in the floor following Hugo; when it stops it shakes and glows (step away!)
function crack(ctx, b, sx, time) {
  const shake = b.locked ? Math.sin(time * 70) * 1.5 : 0, y = b.y;
  ctx.strokeStyle = b.locked ? "rgba(255,80,90,0.95)" : "rgba(160,175,200,0.8)"; ctx.lineWidth = b.locked ? 2.2 : 1.5;
  ctx.beginPath();
  for (let i = -4; i <= 4; i++) ctx.lineTo(sx + shake + i * 5, y - 2 + ((i * 37) % 5) - 2);
  ctx.stroke();
  ctx.fillStyle = "rgba(120,140,170,0.7)";
  for (let i = 0; i < 5; i++) ctx.fillRect(sx + shake + Math.sin(time * 20 + i) * 14, y - 4 - Math.abs(Math.cos(time * 15 + i)) * 6, 2, 2);
  if (b.locked) { ctx.strokeStyle = "rgba(255,80,90,0.35)"; ctx.beginPath(); ctx.ellipse(sx, y, 20, 6, 0, 0, Math.PI * 2); ctx.stroke(); drawTell(ctx, sx, y - 18, b.t); }
}

function bigCube(ctx, sx, foot, b) {
  const k = clamp01(b.t / 0.2), w = 76 * k, h = 62 * k;
  if (drawFrozen(ctx, sx, foot + 2, w * 1.08, h * 1.1, b.t > 1.0 && Math.floor(b.t * 16) % 2)) return;
  ctx.fillStyle = "rgba(150,225,255,0.45)"; ctx.strokeStyle = "rgba(170,235,255,0.95)"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.rect(sx - w / 2, foot - h, w, h); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(sx - w / 2 + 4, foot - h + 4); ctx.lineTo(sx - w / 2 + 16, foot - h + 4); ctx.moveTo(sx - w / 2 + 4, foot - h + 4); ctx.lineTo(sx - w / 2 + 4, foot - h + 16); ctx.stroke();
  if (b.t > 1.0 && Math.floor(b.t * 16) % 2) { ctx.fillStyle = "rgba(255,255,255,0.35)"; ctx.fillRect(sx - w / 2, foot - h, w, h); }
}

function bigPixels(ctx, b, sx) {
  const k = b.t / 0.9;
  ctx.globalAlpha = Math.max(0, 1 - k);
  for (let i = 0; i < 50; i++) {
    const a = i * 2.39996, sp = 20 + (i % 7) * 10;
    ctx.fillStyle = i % 3 ? "#9fe8ff" : "#ffffff";
    ctx.fillRect(sx + Math.cos(a) * sp * k - 1.5, b.y - 30 + Math.sin(a) * sp * k - 20 * k * k - 1.5, 3, 3);
  }
  ctx.globalAlpha = 1;
}

// the failing hard drive: a big open drive standing at the back wall, platter spinning, read arm twitching
// painted drive: three lined-up pictures, plus light sweeping round the platter so it looks like it is spinning
function drawPaintedDrive(ctx, h, sx, time) {
  const foot = FLOOR_TOP - 6, name = driveFrame(h, DRIVE.click), cy = foot - 58.3, r = 26;
  const x = sx + (h.phase === "click" && name === "clicking" ? Math.sin(time * 90) * 0.7 : 0);
  ctx.fillStyle = "rgba(0,0,0,0.4)"; ctx.beginPath(); ctx.ellipse(sx, foot, 36, 4, 0, 0, Math.PI * 2); ctx.fill();
  drawSprite(ctx, SPRITES.drive, name, x, foot, 1);
  const tip = name === "healthy" ? [-16, 44] : [-11, 47.5];              // keep the light off the arm
  ctx.save();
  ctx.beginPath(); ctx.arc(x, cy, r, 0, Math.PI * 2);
  ctx.moveTo(x + tip[0], foot - tip[1]); ctx.lineTo(x + 4, foot - 18); ctx.lineTo(x + 15, foot - 27); ctx.closePath();
  ctx.clip("evenodd");
  const a = time * (h.phase === "spin" ? 7 : h.phase === "click" ? 1.5 : 10);
  ctx.fillStyle = "rgba(255,255,255,0.2)";
  for (let i = 0; i < 3; i++) { const b = a + i * 2.094; ctx.beginPath(); ctx.arc(x, cy, r, b, b + 0.5); ctx.arc(x, cy, 10, b + 0.5, b, true); ctx.fill(); }
  ctx.restore();
  if (h.phase === "click" && name === "clicking") lettering(ctx, "CLICK!", sx, foot - 100, { size: 13, fill: "#ffd84a", align: "center" });
}

export function drawDrive(ctx, h, sx, time) {
  if (SPRITES.drive) return drawPaintedDrive(ctx, h, sx, time);
  const x = sx, y = FLOOR_TOP - 8, w = 70, ht = 84;
  ctx.fillStyle = "#1b2436"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.roundRect(x - w / 2, y - ht, w, ht, 5); ctx.fill(); ctx.stroke();
  ctx.strokeStyle = "rgba(54,216,255,0.4)"; ctx.lineWidth = 1; ctx.strokeRect(x - w / 2 + 3, y - ht + 3, w - 6, ht - 6);
  const cx = x, cy = y - ht + 34, r = 25;
  const fast = h.phase === "spin" ? 14 : h.phase === "click" ? 3 : 20;
  ctx.fillStyle = "#9aa7b8"; ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,0.5)"; ctx.lineWidth = 1.2;
  for (let i = 0; i < 3; i++) { const a = time * fast + i * 2.1; ctx.beginPath(); ctx.arc(cx, cy, r * (0.45 + i * 0.17), a, a + 0.9); ctx.stroke(); }
  ctx.fillStyle = "#5c6878"; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
  // read arm: twitches on each click
  const click = h.phase === "click" && (h.t % (DRIVE.click / 3)) < 0.08;
  const ang = -0.9 + (click ? 0.5 : Math.sin(time * 2) * 0.1);
  ctx.save(); ctx.translate(x + w / 2 - 10, y - 18); ctx.rotate(ang);
  ctx.fillStyle = "#c9d3df"; ctx.strokeStyle = INK; ctx.lineWidth = 1.2; ctx.fillRect(-3, -34, 6, 36); ctx.strokeRect(-3, -34, 6, 36);
  ctx.restore();
  ctx.fillStyle = "#c9d3df"; ctx.beginPath(); ctx.arc(x + w / 2 - 10, y - 18, 4, 0, Math.PI * 2); ctx.fill();
  // status LED + label
  const bad = h.phase !== "spin";
  ctx.fillStyle = bad && Math.floor(time * 8) % 2 ? "#ff3b4a" : bad ? "#5a1a20" : "#5fffb0";
  ctx.fillRect(x - w / 2 + 7, y - 10, 5, 4);
  ctx.fillStyle = "rgba(214,238,247,0.85)"; ctx.font = "bold 6px monospace"; ctx.textAlign = "center";
  ctx.fillText(bad ? "S.M.A.R.T. FAIL" : "DISK 3", x + 4, y - 6); ctx.textAlign = "left";
  if (click) { ctx.fillStyle = "#ffd84a"; ctx.font = "bold 9px monospace"; ctx.fillText("CLICK", x - 18, y - ht - 6); }
}

// lane warning stripe + the bad-sector wave (red/white blocks racing along the floor)
export function drawDriveWave(ctx, h, camX, time) {
  if (h.phase === "warn") {
    const a = Math.floor(time * 10) % 2 ? 0.45 : 0.2;
    ctx.fillStyle = `rgba(255,59,74,${a})`; ctx.fillRect(0, h.lane - 7, VIEW_W, 14);
    ctx.strokeStyle = "rgba(255,59,74,0.9)"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(0, h.lane - 7.5); ctx.lineTo(VIEW_W, h.lane - 7.5); ctx.moveTo(0, h.lane + 6.5); ctx.lineTo(VIEW_W, h.lane + 6.5); ctx.stroke();
  } else if (h.phase === "wave") {
    const fx = h.waveX - camX;
    for (let i = 0; i < 16; i++) {
      const x = fx + i * 9, up = Math.abs(Math.sin(time * 30 + i)) * (16 - i);
      ctx.fillStyle = i % 2 ? "rgba(255,59,74,0.85)" : "rgba(255,255,255,0.85)";
      ctx.globalAlpha = 1 - i / 16;
      ctx.fillRect(x - 3, h.lane - 4 - up, 6, 6 + up * 0.4);
    }
    ctx.globalAlpha = 1;
  }
}

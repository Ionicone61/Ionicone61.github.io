// Ice blocks, pickups, Robin and his net, in the comic style (dark ink outlines, glow accents).
import { shadow } from "./draw.js";
import { ICE } from "./ice.js";
import { RAY } from "./ray.js";
import { SPRITES, drawSprite, drawItem, robinFrame } from "./sprites.js";

const INK = "#0b1220";

function frostTrail(ctx, b, sx, w, time) {
  ctx.fillStyle = "rgba(200,245,255,0.6)";
  for (let i = 0; i < 6; i++) { const tx = sx - b.face * (w / 2 + 4 + i * 7), ty = b.y - 3 - Math.abs(Math.sin(time * 20 + i)) * 6; ctx.fillRect(tx, ty, 2, 2); }
}

export function drawIceBlock(ctx, b, sx, time) {
  const melt = Math.max(0, (b.t - (ICE.life - 0.3)) / 0.3), w = b.w * (1 - melt * 0.5), h = b.h * (1 - melt * 0.6);
  shadow(ctx, sx, b.y, 0, w / 2);
  const top = b.y - h;
  if (b.big) { ctx.shadowColor = "#5fe6ff"; ctx.shadowBlur = 10; }
  const painted = drawItem(ctx, "ice", sx, b.y - h / 2 + 1, w * 1.06, h * 1.12);
  ctx.shadowBlur = 0;
  if (painted) return frostTrail(ctx, b, sx, w, time);
  ctx.fillStyle = "rgba(150,225,255,0.75)"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
  ctx.beginPath(); ctx.roundRect(sx - w / 2, top, w, h, 3); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "rgba(220,248,255,0.9)"; ctx.fillRect(sx - w / 2 + 3, top + 3, w * 0.35, 3); ctx.fillRect(sx - w / 2 + 3, top + 3, 3, h * 0.4);
  ctx.strokeStyle = "rgba(95,230,255,0.9)"; ctx.lineWidth = 1; ctx.strokeRect(sx - w / 2 + 2.5, top + 2.5, w - 5, h - 5);
  frostTrail(ctx, b, sx, w, time);
  if (b.big) { ctx.shadowColor = "#5fe6ff"; ctx.shadowBlur = 10; ctx.strokeStyle = "rgba(255,255,255,0.8)"; ctx.strokeRect(sx - w / 2, top, w, h); ctx.shadowBlur = 0; }
}

// the block forming in Hugo's paws during the wind-up
export function drawIceCharge(ctx, p, sx, k) {
  const s = 6 + 10 * k, x = sx + p.face * 18, y = p.y - p.z - 26;
  ctx.fillStyle = `rgba(150,225,255,${0.4 + 0.5 * k})`; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
  if (!drawItem(ctx, "ice", x, y, s * 1.15, s * 1.15)) { ctx.fillRect(x - s / 2, y - s / 2, s, s); ctx.strokeRect(x - s / 2, y - s / 2, s, s); }
  ctx.strokeStyle = "rgba(220,250,255,0.8)";
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + k * 6; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * (s + 4), y + Math.sin(a) * (s + 4)); ctx.lineTo(x + Math.cos(a) * (s + 9), y + Math.sin(a) * (s + 9)); ctx.stroke(); }
}

export function drawPickup(ctx, k, sx, time) {
  const bob = Math.sin(time * 3 + k.id) * 2, y = k.y - 10 + bob;
  shadow(ctx, sx, k.y, 6, 8);
  ctx.shadowColor = k.kind === "patch" ? "#5fffb0" : k.kind === "alert" ? "#ff4a3a" : "#ffb703"; ctx.shadowBlur = 8;
  if (k.kind === "alert") {                         // Dark Night's hammer, glowing red
    if (!drawItem(ctx, "hammer", sx, y - 3, 17, 26, 0.35)) { ctx.fillStyle = "#c9382c"; ctx.fillRect(sx - 7, y, 14, 9); ctx.fillStyle = "#5a4a3a"; ctx.fillRect(sx - 1.5, y - 14, 3, 14); }
    ctx.shadowBlur = 0; return;
  }
  if (SPRITES.items) {
    if (k.kind === "patch") drawItem(ctx, "patch", sx, y, 18, 18.5);
    else drawItem(ctx, "radio", sx, y - 3, 15, 26);
    ctx.shadowBlur = 0;
    if (k.kind === "radio" && Math.floor(time * 3) % 2) {       // calling: little waves off the antenna
      ctx.strokeStyle = "rgba(140,247,255,0.9)"; ctx.lineWidth = 1;
      for (const r of [4, 7]) { ctx.beginPath(); ctx.arc(sx - 3, y - 15, r, Math.PI + 0.1, Math.PI + 1.3); ctx.stroke(); }
    }
    return;
  }
  if (k.kind === "patch") {                         // a glowing floppy: "+UPTIME" patch
    ctx.fillStyle = "#1f8f63"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.rect(sx - 8, y - 8, 16, 16); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.fillStyle = "#cfd8e3"; ctx.fillRect(sx - 4, y - 8, 8, 5);
    ctx.fillStyle = "#e9fff5"; ctx.fillRect(sx - 1, y - 1, 2, 7); ctx.fillRect(sx - 3.5, y + 1.5, 7, 2);
  } else {                                          // Robin's radio
    ctx.fillStyle = "#3a4f74"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(sx - 6, y - 8, 12, 17, 3); ctx.fill(); ctx.stroke(); ctx.shadowBlur = 0;
    ctx.beginPath(); ctx.moveTo(sx + 3, y - 8); ctx.lineTo(sx + 3, y - 15); ctx.stroke();
    ctx.fillStyle = "#ffb703"; ctx.beginPath(); ctx.arc(sx, y - 3, 2.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#8fa3c4"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(sx - 3, y + 3); ctx.lineTo(sx + 3, y + 3); ctx.stroke();
    if (Math.floor(time * 3) % 2) { ctx.strokeStyle = "rgba(140,247,255,0.8)"; ctx.beginPath(); ctx.arc(sx + 3, y - 15, 4, -1.2, 0.2); ctx.stroke(); }
  }
  ctx.shadowBlur = 0;
}

// Robin: a small navy feathered yeti cub with a gold-orange chest, light brows, pink cheeks, little wings and his radio
export function drawRobin(ctx, r, sx, time) {
  shadow(ctx, sx, r.y, r.z, 9);
  if (SPRITES.robin) {                                // painted Robin: each downstroke lifts him a little
    const name = robinFrame(r), lift = name === "down" ? 1.5 : 0;
    drawSprite(ctx, SPRITES.robin, name, sx, r.y - r.z - lift, r.face);
    return;
  }
  const x = sx, y = r.y - r.z - 14, f = r.face;
  const flap = Math.sin(time * 22) * 0.6;
  ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
  for (const d of [-1, 1]) {                         // wings
    ctx.fillStyle = "#24375a";
    ctx.beginPath(); ctx.ellipse(x + d * 11, y - 2, 8, 4, d * (0.5 + flap), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  ctx.fillStyle = "#1b2a44";                         // fluffy feathered body
  for (let a = 0; a < 10; a++) { const t = (a / 10) * Math.PI * 2; ctx.beginPath(); ctx.arc(x + Math.cos(t) * 9, y + Math.sin(t) * 10, 3.5, 0, Math.PI * 2); ctx.fill(); }
  ctx.beginPath(); ctx.arc(x, y, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 3, y - 10); ctx.lineTo(x, y - 16); ctx.lineTo(x + 2, y - 10); ctx.fill();   // head tuft
  ctx.fillStyle = "#e8613c"; ctx.beginPath(); ctx.ellipse(x + f * 1, y + 4, 5.5, 4.5, 0, 0, Math.PI * 2); ctx.fill();   // chest
  ctx.fillStyle = "#ffb703"; ctx.beginPath(); ctx.ellipse(x + f * 1, y + 3, 3, 2, 0, 0, Math.PI * 2); ctx.fill();
  const fx = x + f * 2;
  ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(fx - 3.5, y - 3, 2.8, 0, Math.PI * 2); ctx.arc(fx + 3.5, y - 3, 2.8, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(fx - 3.5 + f, y - 3, 1.5, 0, Math.PI * 2); ctx.arc(fx + 3.5 + f, y - 3, 1.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = "#dbe6f5"; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(fx - 6, y - 7); ctx.lineTo(fx - 2, y - 6.5); ctx.moveTo(fx + 6, y - 7); ctx.lineTo(fx + 2, y - 6.5); ctx.stroke();
  ctx.fillStyle = "#ffb703"; ctx.beginPath(); ctx.moveTo(fx - 1.5, y - 0.5); ctx.lineTo(fx + f * 3, y + 0.8); ctx.lineTo(fx - 1.5, y + 2); ctx.fill();   // little beak-nose
  ctx.fillStyle = "rgba(242,139,155,0.6)"; ctx.beginPath(); ctx.arc(fx - 6.5, y + 1, 1.6, 0, Math.PI * 2); ctx.arc(fx + 6.5, y + 1, 1.6, 0, Math.PI * 2); ctx.fill();
  // radio in his off hand; throwing arm out when he throws
  ctx.fillStyle = "#3a4f74"; ctx.strokeStyle = INK; ctx.lineWidth = 1;
  ctx.fillRect(x - f * 12 - 2.5, y + 2, 5, 8); ctx.strokeRect(x - f * 12 - 2.5, y + 2, 5, 8);
  ctx.fillStyle = "#ffb703"; ctx.fillRect(x - f * 12 - 1, y + 4, 2, 2);
  if (r.throwT > 0) { ctx.strokeStyle = "#1b2a44"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x + f * 8, y + 2); ctx.lineTo(x + f * 16, y - 4); ctx.stroke(); }
}

function mesh(ctx, x, y, r, a) {
  ctx.strokeStyle = `rgba(230,210,160,${a})`; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  for (let i = -2; i <= 2; i++) { const o = (i / 2.5) * r, h = Math.sqrt(Math.max(0, r * r - o * o)); ctx.moveTo(x + o, y - h); ctx.lineTo(x + o, y + h); ctx.moveTo(x - h, y + o); ctx.lineTo(x + h, y + o); }
  ctx.stroke();
}
export function drawNet(ctx, n, sx, time) { mesh(ctx, sx, n.y - n.z, 5 + n.t * 18, 0.95); }
// over a netted enemy
export function drawNetOver(ctx, e, sx, time) {
  const r = Math.max(e.w, e.h) * 0.55, y = e.y - e.h * 0.45 + Math.sin(time * 18) * 0.8;
  mesh(ctx, sx + Math.sin(time * 14) * 1, y, r, 0.9);
  ctx.fillStyle = "rgba(230,210,160,0.9)"; ctx.fillRect(sx - 2, y - r - 3, 4, 4);
}

// one lightning bolt from (x0,y0) to (x1,y1). seed changes its shape; size 1 = normal
export function drawBolt(ctx, x0, y0, x1, y1, wild, seed, size = 1) {
  const n = Math.max(4, Math.round(Math.hypot(x1 - x0, y1 - y0) / 14)), pts = [];
  const nx = -(y1 - y0), ny = x1 - x0, d = Math.hypot(nx, ny) || 1;
  for (let i = 0; i <= n; i++) {
    const k = i / n, r = Math.sin(seed * 12.9898 + i * 78.233) * 43758.5453, j = i === 0 || i === n ? 0 : ((r - Math.floor(r)) * 2 - 1) * wild;
    pts.push([x0 + (x1 - x0) * k + (nx / d) * j, y0 + (y1 - y0) * k + (ny / d) * j]);
  }
  ctx.save(); ctx.lineJoin = "round"; ctx.lineCap = "round";
  for (const [w, c] of [[9, "rgba(110,80,255,0.3)"], [4.5, "rgba(120,190,255,0.75)"], [1.8, "#ffffff"]]) {
    ctx.strokeStyle = c; ctx.lineWidth = w * size; ctx.beginPath(); pts.forEach(([x, y]) => ctx.lineTo(x, y)); ctx.stroke();
  }
  ctx.restore();
}
// Bruce's ray across the lane (world pixels, not fighter-scaled)
export function drawRay(ctx, r, sx, time) {
  const f = r.face, x0 = sx + f * 48, x1 = sx + f * RAY.len, y = r.y - 50, fade = 1 - r.t / RAY.life, seed = Math.floor(time * 24);
  ctx.save(); ctx.globalAlpha = Math.min(1, fade * 2.2);
  const g = ctx.createLinearGradient(0, r.y - 8, 0, r.y + 8);                                  // light on the floor under it
  g.addColorStop(0, "rgba(130,150,255,0)"); g.addColorStop(0.5, "rgba(130,150,255,0.35)"); g.addColorStop(1, "rgba(130,150,255,0)");
  ctx.fillStyle = g; ctx.fillRect(Math.min(x0, x1), r.y - 8, Math.abs(x1 - x0), 16);
  const size = r.big ? 1.7 : 1.1;
  drawBolt(ctx, x0, y, x1, y + 8, r.big ? 15 : 9, seed, size);
  drawBolt(ctx, x0, y, x1 - f * 40, y + 20, r.big ? 20 : 13, seed + 7, size * 0.45);
  if (r.big) drawBolt(ctx, x0, y, x1 - f * 20, y - 14, 20, seed + 13, 0.6);
  for (const [x, rad] of [[x0, 15], [x1, 11]]) {
    const h = ctx.createRadialGradient(x, y, 1, x, y, rad * size); h.addColorStop(0, "rgba(255,255,255,0.95)"); h.addColorStop(0.4, "rgba(140,190,255,0.6)"); h.addColorStop(1, "rgba(110,80,255,0)");
    ctx.fillStyle = h; ctx.fillRect(x - 30, y - 30, 60, 60);
  }
  ctx.restore();
}
// sparks gathering in his raised fist during the wind-up
export function drawRayCharge(ctx, p, sx, k, time) {
  const x = sx - p.face * 13, y = p.y - p.z - 44, s = Math.floor(time * 24);
  const h = ctx.createRadialGradient(x, y, 1, x, y, 6 + 10 * k); h.addColorStop(0, "rgba(255,255,255,0.95)"); h.addColorStop(1, "rgba(110,80,255,0)");
  ctx.fillStyle = h; ctx.fillRect(x - 18, y - 18, 36, 36);
  for (let i = 0; i < 4; i++) { const a = i * 1.57 + s, r = 8 + 9 * k; drawBolt(ctx, x, y, x + Math.cos(a) * r, y + Math.sin(a) * r, 3, s + i, 0.35); }
}
// dizzy stars over a stunned enemy
export function drawStun(ctx, e, sx, time) {
  const y = e.y - e.z - ({ grub: 19, glitch: 36, spambot: 50 }[e.kind] || 40);      // just over each one's head
  ctx.fillStyle = "#ffd84a"; ctx.strokeStyle = INK; ctx.lineWidth = 0.8;
  for (let i = 0; i < 3; i++) {
    const a = time * 6 + i * 2.09, x = sx + Math.cos(a) * 11, yy = y + Math.sin(a) * 3.5; ctx.beginPath();
    for (let j = 0; j < 10; j++) { const r = j % 2 ? 1.3 : 3, b = j * 0.628 - 1.57; ctx.lineTo(x + Math.cos(b) * r, yy + Math.sin(b) * r); }
    ctx.closePath(); ctx.stroke(); ctx.fill();
  }
}

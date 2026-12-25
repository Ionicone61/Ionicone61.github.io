// The comic's look for words and panels: heavy slanted lettering with an ink edge, yellow caption tags, slanted
// bars, dark panels with a glowing blue edge. Uses fonts the device already has, so nothing extra loads.
export const FACE = '"Trebuchet MS", "Segoe UI", Roboto, "Noto Sans", system-ui, sans-serif';
export const INK = "#04070c", YELLOW = "#ffd21f", ICE = "#36d8ff";
const FILLS = { ice: ["#ffffff", "#8fe9ff", "#2fb4ff"], white: ["#ffffff", "#e3f6ff", "#b9dcf2"], gold: ["#fff6c2", "#ffd84a", "#ffa51f"], red: ["#ffd9d9", "#ff6b76", "#e0263c"] };

export function fitSize(size, width, max) { return width > max ? size * max / width : size; }

// slanted lettering with an ink outline; fill = a FILLS name or a color; max = widest it may be
export function lettering(ctx, s, x, y, { size = 12, fill = "white", align = "left", alpha = 1, ink = 0.24, max = 460 } = {}) {
  ctx.save();
  const font = (n) => { ctx.font = `italic 900 ${n}px ${FACE}`; };
  font(size); size = fitSize(size, ctx.measureText(s).width, max); font(size);
  ctx.globalAlpha *= alpha; ctx.textAlign = align; ctx.lineJoin = "round";
  if (ink) { ctx.strokeStyle = INK; ctx.lineWidth = size * ink; ctx.strokeText(s, x, y); }
  const f = FILLS[fill];
  if (f) { const g = ctx.createLinearGradient(0, y - size * 0.75, 0, y); f.forEach((c, i) => g.addColorStop(i / 2, c)); ctx.fillStyle = g; }
  else ctx.fillStyle = fill;
  ctx.fillText(s, x, y);
  ctx.restore();
}

// a slanted box: x, y = top left of its un-slanted box
export function slant(ctx, x, y, w, h, lean = h * 0.35) {
  ctx.beginPath(); ctx.moveTo(x + lean, y); ctx.lineTo(x + w + lean, y); ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath();
}

// yellow caption tag with dark lettering, like the panel titles in the comic; returns its width
export function tag(ctx, s, x, y, { size = 8, align = "left", color = YELLOW, ink = INK, alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha;
  ctx.font = `italic 900 ${size}px ${FACE}`;
  const w = ctx.measureText(s).width + size * 1.1, h = size * 1.4;
  if (align === "center") x -= w / 2; else if (align === "right") x -= w;
  slant(ctx, x, y, w, h); ctx.lineJoin = "round"; ctx.strokeStyle = INK; ctx.lineWidth = size * 0.3; ctx.stroke(); ctx.fillStyle = color; ctx.fill();
  ctx.restore();
  lettering(ctx, s, x + w / 2 + h * 0.17, y + h * 0.79, { size, fill: ink, ink: 0, align: "center", alpha });
  return w;
}

// slanted meter with an ink edge, a shine along the top and an optional label inside
export function meter(ctx, x, y, w, h, frac, colors, label) {
  frac = Math.max(0, Math.min(1, frac));
  ctx.save(); ctx.lineJoin = "round";
  slant(ctx, x, y, w, h); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke(); ctx.fillStyle = "#0b1a2e"; ctx.fill();
  if (frac > 0) {
    slant(ctx, x, y, w, h); ctx.save(); ctx.clip();
    slant(ctx, x, y, w * frac, h);
    const g = ctx.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, colors[0]); g.addColorStop(1, colors[1]);
    ctx.fillStyle = g; ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.4)"; ctx.fillRect(x, y + h * 0.14, w * frac + h * 0.2, h * 0.2);
    ctx.restore();
  }
  slant(ctx, x, y, w, h); ctx.strokeStyle = "rgba(191,244,255,0.75)"; ctx.lineWidth = 0.7; ctx.stroke();
  ctx.restore();
  if (label) lettering(ctx, label, x + w - 3, y + h * 0.82, { size: h * 0.86, ink: 0.4, align: "right" });      // far end: never hides the last of a low bar
}

// dark panel with the comic's glowing blue edge (layered lines, no blur: cheap on phones)
export function panel(ctx, x, y, w, h, { color = ICE, fill = "rgba(7,17,33,0.93)", r = 7 } = {}) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(x, y, w, h, r); ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = color;
  for (const [lw, a] of [[7, 0.12], [4, 0.25], [1.4, 1]]) { ctx.globalAlpha = a; ctx.lineWidth = lw; ctx.stroke(); }
  ctx.restore();
}

// words on a panel: the same face, upright and lighter, for reading
export function plain(ctx, s, x, y, { size = 8, color = "#d6eef7", align = "left", weight = 600, alpha = 1 } = {}) {
  ctx.save(); ctx.globalAlpha *= alpha; ctx.fillStyle = color; ctx.textAlign = align;
  ctx.font = `${weight} ${size}px ${FACE}`; ctx.fillText(s, x, y); ctx.restore();
}

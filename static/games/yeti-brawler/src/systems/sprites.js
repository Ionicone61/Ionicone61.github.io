// Painted fighter sprites (Nano pose sheets cut by tools/make_sprites.py). Hugo first; the code-drawn
// fighters stay as the fallback until the pictures load.
import { ATTACKS } from "./combat.js";
import HUGO from "../../assets/sprites/hugo_data.js";
import GRUB from "../../assets/sprites/grub_data.js";
import SPAMBOT from "../../assets/sprites/spambot_data.js";
import GLITCH from "../../assets/sprites/glitch_data.js";
import BIGWORM from "../../assets/sprites/bigworm_data.js";
import BRUCE from "../../assets/sprites/bruce_data.js";
import DARKNIGHT from "../../assets/sprites/darknight_data.js";
import BANE_ART from "../../assets/sprites/bane_data.js";
import PHISH from "../../assets/sprites/phish_data.js";
import ROBIN from "../../assets/sprites/robin_data.js";
import ITEMS from "../../assets/sprites/items_data.js";
import DRIVE_ART from "../../assets/sprites/drive_data.js";

export const SPRITES = { ready: false, hugo: null, bruce: null, darknight: null, grub: null, spambot: null, glitch: null, bigworm: null, robin: null, items: null, drive: null, bane: null, phish: null };
const SHEETS = { hugo: HUGO, bruce: BRUCE, darknight: DARKNIGHT, grub: GRUB, spambot: SPAMBOT, glitch: GLITCH, bigworm: BIGWORM, robin: ROBIN, items: ITEMS, drive: DRIVE_ART, bane: BANE_ART, phish: PHISH };

export function loadSprites(base = new URL("../../assets/sprites/", import.meta.url).href) {
  return Promise.all(Object.entries(SHEETS).map(([name, data]) => new Promise((ok, bad) => {
    const im = new Image();
    im.onload = () => { SPRITES[name] = { img: im, data }; ok(); };
    im.onerror = () => bad(new Error("sprites " + name + ".webp"));
    im.src = base + name + ".webp";
  }))).then(() => { SPRITES.ready = true; return SPRITES; });
}

// a painted object (mail, patch, radio, ice) in a w x h box centred on x, y. False until the picture has loaded.
export function drawItem(ctx, name, x, y, w, h, rot = 0) {
  const s = SPRITES.items; if (!s) return false;
  const f = s.data.frames[name];
  ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot);
  ctx.drawImage(s.img, f.x, f.y, f.w, f.h, -w / 2, -h / 2, w, h);
  ctx.restore(); return true;
}
// the see-through ice around a frozen enemy; it flickers just before it breaks
export function drawFrozen(ctx, x, foot, w, h, thawing) {
  if (!SPRITES.items) return false;
  const a = ctx.globalAlpha; ctx.globalAlpha = a * (thawing ? 0.6 : 0.4);
  drawItem(ctx, "ice", x, foot - h / 2, w, h); ctx.globalAlpha = a; return true;
}

// which picture the failing drive shows: the arm swings in and back on each click, then it crashes
export function driveFrame(h, clickTime) {
  if (h.phase === "spin") return "healthy";
  if (h.phase === "click") return h.t % (clickTime / 3) < clickTime / 6 ? "clicking" : "healthy";
  return "crashing";
}

// which painted pose a worm grub shows (time keeps grubs crawling out of step with each other)
export function grubFrame(e, time) {
  if (e.state === "windup") return "rear";
  if (e.state === "attack") return "bite";
  if (e.state === "hurt" || e.state === "netted" || e.state === "frozen") return "low";
  return Math.floor((time + e.id * 0.37) * 5) % 2 ? "crawl2" : "crawl1";
}

const WALK = ["walk1", "stance", "walk2", "stance"];

// which painted pose the Big Worm shows
export function bigwormFrame(b) {
  if (b.state === "intro" || b.state === "windup" || b.state === "erupt") return "roar";
  if (b.state === "lunge") return "strike";
  if (b.state === "tired" || b.state === "frozen") return "dizzy";
  return "slither";
}

// which painted pose a glitch shows
export function glitchFrame(e) {
  if (e.state === "windup") return "jitter";
  if (e.state === "attack") return "dash";
  if (e.state === "hurt" || e.state === "netted" || e.state === "frozen") return "dizzy";
  return "float";
}

// which painted pose a spam bot shows
export function spambotFrame(e, time) {
  if (e.state === "windup") return "raise";
  if (e.state === "attack" || e.state === "recover") return "throw";
  if (e.state === "hurt") return "hit";
  if (e.state === "netted" || e.state === "frozen") return "zap";
  return Math.floor((time + e.id * 0.29) * 4) % 2 ? "walk2" : "walk1";
}

// which painted pose Robin shows: wings up / down as he flaps, a throw with each net, a thumbs-up when he arrives and leaves
export function robinFrame(r) {
  if (r.throwT > 0) return "throw";
  if (r.state === "out" ? r.t < 0.7 : r.state === "help" && r.t < 0.5) return "thumbs";
  return Math.floor(r.t * 8) % 2 ? "down" : "up";
}

// Dark Night: lands with his hammer, hovers, flaps when he moves. Swing 1 comes from behind and through,
// swing 2 carries on up from there, and in the air he slams down.
// Bane: his mask is on until he gives in. The orange poses are only for round 3, when he overheats.
export function baneFrame(b, unmasked) {
  if (unmasked) return "fixed";
  if (b.state === "fixed") return "dizzy";
  if (b.state === "working") return b.round === 2 ? "slide" : "fold";
  if (b.state === "slide" || b.state === "rev") return "slide";
  if (b.state === "dizzy") return "dizzy";
  if (b.state === "ports" || b.state === "spew") return "ports";
  if (b.state === "hop" || b.state === "flop") return b.state;
  return ["intro", "nap", "tired"].includes(b.state) ? "nap" : "cross";
}
export function phishFrame(e) {
  if (e.state === "hurt" || e.state === "netted" || e.state === "frozen") return "bumped";
  return e.state === "attack" ? "bite" : e.state === "lure" || e.state === "windup" ? "lure" : "swim";
}
export function darkFrame(p, total) {
  if (p.state === "hurt") return "bump";
  if (p.atk && p.atk.name.startsWith("hammer")) {
    const wind = p.atk.t < ATTACKS[p.atk.name].startup;
    return p.atk.name === "hammerAir" ? "slam" : p.atk.name === "hammer2" ? (wind ? "strike" : "uppercut") : wind ? "backswing" : "strike";
  }
  if (p.state === "walk" || p.state === "jump") return Math.floor(p.t * 9) % 2 ? "fly2" : "fly1";
  return p.dark > total - 0.7 ? "stand" : "hover";
}

// which painted pose Hugo or Bruce shows right now (their sheets use the same names)
export function hugoFrame(p) {
  if (p.state === "halted") return "sit";
  if (p.state === "hurt") return "crouch";
  if (p.atk) {
    if (p.atk.name === "ice" || p.atk.name === "ray") return p.atk.thrown ? "jab2" : "windup";
    if (HUGO.frames[p.atk.name]) return p.atk.name;
  }
  if (p.state === "jump" || p.z > 0) return "jump";
  if (p.state === "walk") return WALK[Math.floor(p.t * 7.7) % 4];
  return "stance";
}

// draw one frame with its feet at (sx, foot), facing +1 right / -1 left, squash kx/ky around the feet
export function drawSprite(ctx, sheet, name, sx, foot, face = 1, kx = 1, ky = 1) {
  const f = sheet.data.frames[name], u = sheet.data.unit;
  if (!f) return false;
  const was = ctx.imageSmoothingEnabled;
  ctx.save(); ctx.imageSmoothingEnabled = true;
  ctx.translate(sx, foot); ctx.scale(face * kx, ky);
  ctx.drawImage(sheet.img, f.x, f.y, f.w, f.h, -f.ax / u, -(f.ay ?? f.h) / u, f.w / u, f.h / u);
  ctx.restore(); ctx.imageSmoothingEnabled = was;
  return true;
}

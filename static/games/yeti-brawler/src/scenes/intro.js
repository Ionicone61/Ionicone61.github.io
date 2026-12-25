// Intro cutscene before the title: five animated shots made with Nano from the comic art (tools/make_intro.py packs
// each GIF into a frame sheet). Captions are game text. Any tap or game key skips; M still just mutes.
import { VIEW_W, VIEW_H } from "../config.js";
import { text, COLORS } from "../systems/draw.js";
import DATA from "../../assets/intro/intro_data.js";

export const SHOTS = [
  { caption: "Midnight in the Dark Library. Every server humming." },
  { caption: "Then someone plugged in a thumb drive..." },
  { caption: "...and the USB worms got in." },
  { caption: "Then the Big Worm broke loose!" },
  { caption: "Time for the Yeti Team." },
];
const CLIP = DATA.frames * DATA.ms / 1000, HOLD = 0.7, FADE_IN = 0.35, FADE_OUT = 0.3;
export const SHOT_LEN = CLIP + HOLD;

// shared loader state: sheets load one after another, shot 1 first, while the intro is already running
export const INTRO = { ready: SHOTS.map(() => false), failed: false, sheets: [] };

export function loadIntro(state = INTRO, base = new URL("../../assets/intro/", import.meta.url).href) {
  let chain = Promise.resolve();
  DATA.shots.forEach((file, i) => {
    chain = chain.then(() => new Promise((ok, bad) => {
      const im = new Image();
      im.onload = () => { state.sheets[i] = im; state.ready[i] = true; ok(); };
      im.onerror = () => bad(new Error("intro " + file));
      im.src = base + file;
    }));
  });
  return chain.catch((e) => { state.failed = true; console.warn("intro not loaded, going to the title:", e.message); });
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));

// where the intro is at time t: which shot and frame, how dark (fades through black between shots), caption alpha
export function introAt(t) {
  const shot = Math.floor(t / SHOT_LEN + 1e-9), local = t - shot * SHOT_LEN;
  const frame = Math.min(DATA.frames - 1, Math.floor(local * 1000 / DATA.ms + 1e-6));
  const black = local < FADE_IN ? 1 - local / FADE_IN : local > SHOT_LEN - FADE_OUT ? clamp01((local - (SHOT_LEN - FADE_OUT)) / FADE_OUT) : 0;
  return { shot, frame, black, caption: Math.min(clamp01((local - 0.6) / 0.4), 1 - black), done: shot >= SHOTS.length };
}

export function introScene(game, state = INTRO) {
  let t = 0, gone = false;
  const leave = () => { gone = true; game.go("title"); };
  const skip = (input) => input.tapped() || ["pause", "attack", "jump", "special"].some((a) => input.pressed(a));
  return {
    name: "intro",
    at: () => introAt(t),
    update(dt, input) {
      if (gone) return;
      game.music?.("title");
      if (state.failed || skip(input)) return leave();
      const next = introAt(t + dt);
      if (next.done) return leave();
      if (!state.ready[next.shot]) { t = Math.min(t + dt, next.shot * SHOT_LEN); return; }   // wait for that sheet
      t += dt;
    },
    draw(ctx) {
      const a = introAt(t);
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      const sheet = state.sheets[a.shot];
      if (sheet && state.ready[a.shot]) {
        const sx = (a.frame % DATA.cols) * DATA.w, sy = Math.floor(a.frame / DATA.cols) * DATA.h;
        const was = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = true;      // painted frames, not pixel art
        ctx.drawImage(sheet, sx, sy, DATA.w, DATA.h, 0, 0, VIEW_W, VIEW_H);
        ctx.imageSmoothingEnabled = was;
        // soft dark band for the caption (also hides the hard edge Nano painted from the layout guide)
        const g = ctx.createLinearGradient(0, 196, 0, VIEW_H);
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.45, "rgba(0,0,0,0.72)"); g.addColorStop(1, "rgba(0,0,0,0.85)");
        ctx.fillStyle = g; ctx.fillRect(0, 196, VIEW_W, VIEW_H - 196);
        if (a.black > 0) { ctx.fillStyle = `rgba(0,0,0,${a.black})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H); }
        if (a.caption > 0) text(ctx, SHOTS[a.shot].caption, VIEW_W / 2, 248, { size: 10, align: "center", alpha: a.caption });
      } else {
        text(ctx, "LOADING...", VIEW_W / 2, VIEW_H / 2, { size: 8, align: "center", color: COLORS.dim, bold: false });
      }
      text(ctx, "TAP OR ENTER TO SKIP", VIEW_W - 8, 12, { size: 6, align: "right", color: COLORS.dim, bold: false, alpha: 0.8 });
    },
  };
}

// Intro cutscene before the title: one silent video of five shots (tools/make_intro.py). The video's own clock drives
// everything; captions and fades are drawn here. Any tap or game key skips; M still just mutes the music.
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
const FADE_IN = 0.35, FADE_OUT = 0.3;
export const SHOT_LEN = DATA.shot, GIVE_UP = 12;          // GIVE_UP: seconds without a new picture before the title comes anyway

export const INTRO = { ready: false, failed: false, video: null };

export function loadIntro(state = INTRO, base = new URL("../../assets/intro/", import.meta.url).href, make = () => document.createElement("video")) {
  const v = make();
  const fail = (e) => { state.failed = true; console.warn("intro not playing, going to the title:", e?.message || "video error"); };
  v.muted = true; v.playsInline = true; v.preload = "auto";                         // phones only start a video by themselves when it's silent and inline
  v.setAttribute?.("muted", ""); v.setAttribute?.("playsinline", "");
  v.addEventListener("loadeddata", () => { state.ready = true; });
  v.addEventListener("error", () => fail(v.error));
  state.video = v; v.src = base + DATA.file;
  v.play()?.catch?.((e) => { if (e.name !== "AbortError") fail(e); });               // battery saver can refuse: straight to the title
  return v;
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));

// where the intro is at time t: which shot and frame, how dark (fades through black between shots), caption alpha
export function introAt(t) {
  const shot = Math.floor(t / SHOT_LEN + 1e-9), local = t - shot * SHOT_LEN, frame = Math.floor(local * DATA.fps + 1e-6);
  const black = local < FADE_IN ? 1 - local / FADE_IN : local > SHOT_LEN - FADE_OUT ? clamp01((local - (SHOT_LEN - FADE_OUT)) / FADE_OUT) : 0;
  return { shot, frame, black, caption: Math.min(clamp01((local - 0.6) / 0.4), 1 - black), done: shot >= SHOTS.length };
}

export function introScene(game, state = INTRO) {
  let t = 0, stuck = 0, gone = false;
  const leave = () => { gone = true; state.video?.pause?.(); game.go("title"); };
  const skip = (input) => input.tapped() || ["pause", "attack", "jump", "special"].some((a) => input.pressed(a));
  return {
    name: "intro",
    at: () => introAt(t),
    update(dt, input) {
      if (gone) return;
      game.music?.("title");
      if (state.failed || skip(input)) return leave();
      const v = state.video, now = state.ready && v ? v.currentTime : 0;
      stuck = now > t ? 0 : stuck + dt; t = Math.max(t, now);
      if (v?.ended || introAt(t).done || stuck > GIVE_UP) leave();
    },
    draw(ctx) {
      const a = introAt(t), v = state.video;
      ctx.fillStyle = "#000"; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      if (state.ready && v && v.readyState >= 2 && !a.done) {
        const was = ctx.imageSmoothingEnabled; ctx.imageSmoothingEnabled = true; ctx.imageSmoothingQuality = "high";
        ctx.drawImage(v, 0, 0, VIEW_W, VIEW_H);
        ctx.imageSmoothingEnabled = was;
        const g = ctx.createLinearGradient(0, 206, 0, VIEW_H);                        // a soft dark band so the caption reads well
        g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(0.6, "rgba(0,0,0,0.6)"); g.addColorStop(1, "rgba(0,0,0,0.75)");
        ctx.fillStyle = g; ctx.fillRect(0, 206, VIEW_W, VIEW_H - 206);
        if (a.black > 0) { ctx.fillStyle = `rgba(0,0,0,${a.black})`; ctx.fillRect(0, 0, VIEW_W, VIEW_H); }
        if (a.caption > 0) text(ctx, SHOTS[a.shot].caption, VIEW_W / 2, 250, { size: 10, align: "center", alpha: a.caption });
      } else if (!a.done) {
        text(ctx, "LOADING...", VIEW_W / 2, VIEW_H / 2, { size: 8, align: "center", color: COLORS.dim, bold: false });
      }
      text(ctx, "TAP OR ENTER TO SKIP", VIEW_W - 8, 12, { size: 6, align: "right", color: COLORS.dim, bold: false, alpha: 0.8 });
    },
  };
}

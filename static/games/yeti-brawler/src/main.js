// Boot: scale the 480x270 game to the window, run a fixed 60 Hz update with a variable-rate draw.
import { VIEW_W, VIEW_H, STEP } from "./config.js";
import { advance, fitScale } from "./systems/loop.js";
import { Input } from "./input.js";
import { setupTouch } from "./touch.js";
import { Sound } from "./audio.js";
import { loadArt, ART } from "./systems/art.js";
import { loadSprites, SPRITES } from "./systems/sprites.js";
import { titleScene } from "./scenes/title.js";
import { introScene, loadIntro, INTRO } from "./scenes/intro.js";
import { selectScene } from "./scenes/select.js";
import { FIGHTERS } from "./entities/fighters.js";
import { levelScene } from "./scenes/level.js";
import { LEVEL1 } from "./levels/level1-usb-invasion.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const input = new Input(window, document);     // any tap counts (the touch controls sit over the canvas)
const touch = setupTouch(document, input);

let storage = null; try { storage = window.localStorage; } catch { /* private mode: mute isn't remembered */ }
const audio = new Sound(storage, () => new (window.AudioContext || window.webkitAudioContext)());
for (const ev of ["keydown", "pointerdown"]) window.addEventListener(ev, () => audio.unlock(), { capture: true });

const game = {
  scene: null,
  who: "hugo",                  // who you play as (scenes/select.js)
  point(p) { const r = canvas.getBoundingClientRect(); return { x: (p.x - r.left) * VIEW_W / r.width, y: (p.y - r.top) * VIEW_H / r.height }; },
  audio,
  sound: (n) => audio.play(n),
  music: (t) => audio.music(t),
  muted: () => audio.muted,
  art: ART,
  sprites: SPRITES,
  intro: INTRO,
  go(name) {
    document.body.dataset.scene = name;                                      // style.css hides the touch buttons on the select screen
    touch.querySelector(".special").textContent = FIGHTERS[game.who].button;
    game.scene = name === "select" ? selectScene(game) : name === "level" ? levelScene(game, LEVEL1) : name === "intro" ? introScene(game) : titleScene(game);
  },
};
window.__yeti = game;          // handle for tests/smoke.html and for poking at things in devtools
// the intro plays first on every visit (any tap or key skips it); ?nointro goes straight to the title (screenshots)
if (new URLSearchParams(location.search).has("nointro")) game.go("title");
else { loadIntro(); game.go("intro"); }

// Draw at the screen's real resolution (crisp text and shapes); the game still thinks in 480x270.
let k = 1, seen = "";
function resize() {
  seen = `${window.innerWidth}x${window.innerHeight}x${window.devicePixelRatio}`;
  if (!window.innerWidth || !window.innerHeight) return;      // not laid out yet; the frame loop retries
  const f = fitScale(window.innerWidth, window.innerHeight, VIEW_W, VIEW_H);
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  Object.assign(canvas.style, { width: f.width + "px", height: f.height + "px", left: f.left + "px", top: f.top + "px" });
  canvas.width = Math.round(f.width * dpr); canvas.height = Math.round(f.height * dpr);
  k = canvas.width / VIEW_W;
  ctx.imageSmoothingEnabled = false;        // pixel-art sprites (stage 2) stay crisp
}
window.addEventListener("resize", resize);
resize();

// ?timer drives the loop with timers instead of animation frames: headless test browsers don't run
// animation frames under virtual time (tests/smoke.html uses it). Real play always uses animation frames.
const nextFrame = new URLSearchParams(location.search).has("timer")
  ? (fn) => setTimeout(() => fn(performance.now()), 1000 / 60)
  : (fn) => requestAnimationFrame(fn);

let acc = 0, last = performance.now();
function frame(now) {
  // also catch size changes that fire no resize event (first layout, some phone rotations)
  if (seen !== `${window.innerWidth}x${window.innerHeight}x${window.devicePixelRatio}`) resize();
  const r = advance(acc, (now - last) / 1000);
  acc = r.acc; last = now;
  for (let i = 0; i < r.steps; i++) {
    if (input.pressed("mute")) audio.toggleMute();
    game.scene.update(STEP, input); input.endStep();
  }
  ctx.setTransform(k, 0, 0, k, 0, 0);
  game.scene.draw(ctx);
  nextFrame(frame);
}
// painted backgrounds load first (a few hundred KB); if they fail, the code-drawn library is used instead
Promise.all([
  loadArt().catch((e) => console.warn("backgrounds not loaded, using drawn ones:", e.message)),
  loadSprites().catch((e) => console.warn("sprites not loaded, using drawn fighters:", e.message)),
]).finally(() => nextFrame(frame));

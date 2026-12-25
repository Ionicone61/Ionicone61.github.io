import { STEP } from "../config.js";

// Fixed-step accumulator: real frame time in, whole update steps out, so game speed is the same
// on a 60 Hz laptop and a 120 Hz phone. A long stall (tab in background) is capped, not replayed.
export function advance(acc, dt, maxSteps = 5) {
  acc += Math.min(Math.max(dt, 0), 0.25);
  let steps = 0;
  while (acc >= STEP && steps < maxSteps) { acc -= STEP; steps++; }
  if (steps === maxSteps && acc >= STEP) acc = 0;      // drop the backlog instead of spiralling
  return { acc, steps };
}

// Scale the 480x270 canvas to the window. Whole-number scales keep pixels crisp; when the best whole
// number would leave the game much smaller than the window (e.g. 2x on a 1366x768 laptop = 70%),
// use the exact fit instead (still drawn with pixelated scaling).
export function fitScale(vw, vh, w, h, minUse = 0.85) {
  const exact = Math.min(vw / w, vh / h);
  const whole = Math.floor(exact);
  const scale = whole >= 1 && whole / exact >= minUse ? whole : exact;
  const cw = Math.round(w * scale), ch = Math.round(h * scale);
  return { scale, width: cw, height: ch, left: Math.floor((vw - cw) / 2), top: Math.floor((vh - ch) / 2) };
}

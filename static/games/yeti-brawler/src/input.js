// One input module: keyboard and the on-screen touch controls (src/touch.js) become the same actions:
// left right up down attack jump special pause. pressed() is true for one update step.
const KEYS = {
  ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right",
  ArrowUp: "up", KeyW: "up", ArrowDown: "down", KeyS: "down",
  KeyJ: "attack", KeyK: "jump", Space: "jump", KeyL: "special",
  Enter: "pause", Escape: "pause", KeyM: "mute",
};

export class Input {
  constructor(win, surface) {
    this.keys = new Set();          // held on the keyboard
    this.touch = new Set();         // held on the touch controls
    this.edge = new Set();
    this.tap = false; this.tapAt = null;      // where the tap was, in page pixels
    win.addEventListener("keydown", (e) => {
      const a = KEYS[e.code];
      if (!a) return;
      e.preventDefault();
      if (!this.down(a) && !e.repeat) this.edge.add(a);
      this.keys.add(a);
    });
    win.addEventListener("keyup", (e) => { const a = KEYS[e.code]; if (a) { e.preventDefault(); this.keys.delete(a); } });
    win.addEventListener("blur", () => { this.keys.clear(); this.touch.clear(); });
    surface.addEventListener("pointerdown", (e) => { e.preventDefault && e.preventDefault(); this.tap = true; this.tapAt = { x: e.clientX, y: e.clientY }; });
  }
  // touch controls call this: on = finger down on the action, off = lifted
  virtual(a, on) {
    if (on) { if (!this.down(a)) this.edge.add(a); this.touch.add(a); }
    else this.touch.delete(a);
  }
  down(a) { return this.keys.has(a) || this.touch.has(a); }
  pressed(a) { return this.edge.has(a); }
  tapped() { return this.tap; }
  endStep() { this.edge.clear(); this.tap = false; this.tapAt = null; }
}

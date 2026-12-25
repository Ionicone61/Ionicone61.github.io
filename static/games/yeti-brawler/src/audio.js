// Sound and music, all made in code with Web Audio (no audio files, nothing downloaded).
// Original tunes: short step-sequencer loops in a chiptune style. Mute (M key / SND button) is remembered
// on this device only (localStorage). Audio starts on the first key press or tap, as browsers require.

const NAMES = { C: 0, "C#": 1, D: 2, "D#": 3, E: 4, F: 5, "F#": 6, G: 7, "G#": 8, A: 9, "A#": 10, B: 11 };
export function noteFreq(n) {
  const m = /^([A-G]#?)(-?\d)$/.exec(n);
  const midi = (+m[2] + 1) * 12 + NAMES[m[1]];
  return 440 * Math.pow(2, (midi - 69) / 12);
}
// "C4 . E4 -": a note per 16th step, "." rest, "-" holds the previous note one more step
export function parsePattern(str) {
  const out = [];
  str.trim().split(/\s+/).forEach((tok, i) => {
    if (tok === ".") return;
    if (tok === "-") { if (out.length) out[out.length - 1].len++; return; }
    out.push({ step: i, note: tok, len: 1 });
  });
  return out;
}
export const patternLength = (str) => str.trim().split(/\s+/).length;
export function stepTimes(bpm, n, start = 0) { const d = 60 / bpm / 4; return Array.from({ length: n }, (_, i) => start + i * d); }

// ---- sound effects: tiny synth recipes
let noiseBuf = null;
function noise(ctx) {
  if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s;
}
function env(ctx, out, t, vol, dur, attack = 0.005) {
  const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + attack); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  g.connect(out); return g;
}
function tone(ctx, out, t, { type = "square", f0, f1 = f0, dur = 0.1, vol = 0.3 }) {
  const o = ctx.createOscillator(); o.type = type;
  o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
  o.connect(env(ctx, out, t, vol, dur)); o.start(t); o.stop(t + dur + 0.02);
}
function hiss(ctx, out, t, { dur = 0.1, vol = 0.3, type = "lowpass", f0 = 1000, f1 = f0, q = 1 }) {
  const s = noise(ctx), f = ctx.createBiquadFilter(); f.type = type; f.Q.value = q;
  f.frequency.setValueAtTime(f0, t); if (f1 !== f0) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
  s.connect(f); f.connect(env(ctx, out, t, vol, dur, 0.002)); s.start(t); s.stop(t + dur + 0.02);
}
const arp = (ctx, out, t, notes, gap, opts) => notes.forEach((n, i) => tone(ctx, out, t + i * gap, { f0: noteFreq(n), ...opts }));

export const SFX = {
  punch: (c, o, t) => { hiss(c, o, t, { dur: 0.06, vol: 0.25, f0: 900 }); tone(c, o, t, { type: "sine", f0: 140, f1: 60, dur: 0.08, vol: 0.35 }); },
  hit: (c, o, t) => { tone(c, o, t, { f0: 240, f1: 110, dur: 0.09, vol: 0.18 }); hiss(c, o, t, { dur: 0.08, vol: 0.3, f0: 2500, f1: 600 }); },
  freeze: (c, o, t) => arp(c, o, t, ["E6", "G6", "B6", "E7"], 0.04, { type: "triangle", dur: 0.25, vol: 0.14 }),
  pop: (c, o, t) => arp(c, o, t, ["C6", "G5", "E5", "C5"], 0.03, { dur: 0.04, vol: 0.08 }),
  hurt: (c, o, t) => tone(c, o, t, { type: "sawtooth", f0: 330, f1: 140, dur: 0.18, vol: 0.18 }),
  jump: (c, o, t) => tone(c, o, t, { f0: 260, f1: 520, dur: 0.1, vol: 0.08 }),
  mail: (c, o, t) => hiss(c, o, t, { dur: 0.22, vol: 0.5, type: "bandpass", f0: 600, f1: 3000, q: 3 }),
  click: (c, o, t) => { hiss(c, o, t, { dur: 0.02, vol: 0.5, type: "highpass", f0: 3000 }); tone(c, o, t, { f0: 1600, dur: 0.015, vol: 0.12 }); },
  wave: (c, o, t) => { tone(c, o, t, { type: "sawtooth", f0: 70, f1: 40, dur: 0.7, vol: 0.2 }); hiss(c, o, t, { dur: 0.6, vol: 0.2, f0: 400, f1: 150 }); },
  roar: (c, o, t) => { tone(c, o, t, { type: "sawtooth", f0: 110, f1: 55, dur: 0.9, vol: 0.25 }); tone(c, o, t + 0.05, { type: "square", f0: 82, f1: 46, dur: 0.8, vol: 0.12 }); hiss(c, o, t, { dur: 0.8, vol: 0.18, f0: 700, f1: 200 }); },
  ice: (c, o, t) => { hiss(c, o, t, { dur: 0.25, vol: 0.2, type: "bandpass", f0: 4000, f1: 900, q: 2 }); arp(c, o, t + 0.05, ["B5", "E6", "B6"], 0.05, { type: "triangle", dur: 0.3, vol: 0.12 }); },
  pickup: (c, o, t) => arp(c, o, t, ["C5", "E5", "G5", "C6"], 0.06, { dur: 0.09, vol: 0.1 }),
  robin: (c, o, t) => { tone(c, o, t, { type: "sine", f0: 1700, f1: 2600, dur: 0.08, vol: 0.15 }); tone(c, o, t + 0.11, { type: "sine", f0: 1900, f1: 2900, dur: 0.08, vol: 0.15 }); },
  ray: (c, o, t) => { tone(c, o, t, { type: "sawtooth", f0: 1900, f1: 160, dur: 0.32, vol: 0.13 }); tone(c, o, t + 0.03, { type: "square", f0: 95, f1: 60, dur: 0.3, vol: 0.12 }); hiss(c, o, t, { dur: 0.3, vol: 0.25, type: "highpass", f0: 2500, f1: 5000 }); },
  alert: (c, o, t) => { arp(c, o, t, ["D4", "A4", "D4", "A4"], 0.09, { type: "sawtooth", dur: 0.1, vol: 0.1 }); tone(c, o, t + 0.36, { type: "sine", f0: 120, f1: 40, dur: 0.5, vol: 0.4 }); },
  hammer: (c, o, t) => { hiss(c, o, t, { dur: 0.12, vol: 0.3, type: "bandpass", f0: 500, f1: 1400, q: 1.5 }); tone(c, o, t + 0.1, { type: "sine", f0: 110, f1: 45, dur: 0.16, vol: 0.4 }); tone(c, o, t + 0.1, { type: "triangle", f0: 620, f1: 540, dur: 0.12, vol: 0.08 }); },
  net: (c, o, t) => hiss(c, o, t, { dur: 0.18, vol: 0.4, type: "bandpass", f0: 1200, f1: 500, q: 2 }),
  halt: (c, o, t) => arp(c, o, t, ["E4", "C4", "A3", "E3"], 0.16, { type: "triangle", dur: 0.3, vol: 0.18 }),
  clear: (c, o, t) => { arp(c, o, t, ["C5", "E5", "G5", "C6", "G5", "C6"], 0.1, { dur: 0.16, vol: 0.12 }); arp(c, o, t, ["C3", "G3", "C4"], 0.2, { type: "triangle", dur: 0.3, vol: 0.2 }); },
  tell: (c, o, t) => tone(c, o, t, { f0: 1320, dur: 0.05, vol: 0.05 }),
  snore: (c, o, t) => { tone(c, o, t, { type: "sawtooth", f0: 62, f1: 92, dur: 0.6, vol: 0.12 }); tone(c, o, t + 0.75, { type: "sine", f0: 520, f1: 300, dur: 0.4, vol: 0.08 }); },
  flop: (c, o, t) => { tone(c, o, t, { type: "sine", f0: 130, f1: 38, dur: 0.3, vol: 0.45 }); hiss(c, o, t, { dur: 0.2, vol: 0.3, f0: 900, f1: 200 }); },
  sizzle: (c, o, t) => hiss(c, o, t, { dur: 0.5, vol: 0.16, type: "highpass", f0: 5200, f1: 2600 }),
  lure: (c, o, t) => arp(c, o, t, ["E6", "C6", "E6", "C6"], 0.08, { type: "triangle", dur: 0.09, vol: 0.1 }),
  clang: (c, o, t) => { for (const [f, d] of [[1240, 0], [1870, 0], [930, 0.42], [1410, 0.42], [1100, 0.6]]) tone(c, o, t + d, { type: "triangle", f0: f, f1: f * 0.97, dur: 0.28, vol: d ? 0.09 : 0.13 }); hiss(c, o, t, { dur: 0.1, vol: 0.25, type: "highpass", f0: 3000 }); },
  part: (c, o, t) => arp(c, o, t, ["G4", "C5", "E5", "G5"], 0.08, { dur: 0.14, vol: 0.12 }),
  shield: (c, o, t) => { tone(c, o, t, { type: "sine", f0: 160, f1: 640, dur: 0.8, vol: 0.25 }); arp(c, o, t + 0.2, ["C5", "G5", "C6", "E6"], 0.1, { type: "triangle", dur: 0.35, vol: 0.12 }); },
  start: (c, o, t) => arp(c, o, t, ["A4", "E5", "A5"], 0.07, { dur: 0.12, vol: 0.12 }),
};

// ---- music: loops of 16th-note steps. Drum parts use K (kick) S (snare) H (hat).
const r = (s, n) => Array(n).fill(s).join(" ");
export const TRACKS = {
  title: { bpm: 96, parts: [
    { wave: "triangle", vol: 0.10, pattern: "A3 C4 E4 A4 E4 C4 A3 C4 F3 A3 C4 F4 C4 A3 F3 A3 G3 B3 D4 G4 D4 B3 G3 B3 E3 G3 B3 E4 B3 G3 E3 G3" },
    { wave: "sine", vol: 0.16, pattern: `A1 ${r("-", 7)} F1 ${r("-", 7)} G1 ${r("-", 7)} E1 ${r("-", 7)}` },
  ] },
  level: { bpm: 132, parts: [
    { wave: "square", vol: 0.05, pattern: "E4 - . A4 . C5 . B4 - . G4 . A4 - - . E4 - . A4 . C5 . D5 - . C5 B4 G4 - . . C5 - . B4 . A4 . G4 - . E4 . F4 - - . E4 - . G4 . A4 . B4 - . A4 G4 E4 - . ." },
    { wave: "triangle", vol: 0.18, pattern: "A1 . A2 . A1 . A2 . A1 . A2 . G1 . G2 . F1 . F2 . F1 . F2 . E1 . E2 . E1 . G2 ." },
    { wave: "drum", vol: 0.22, pattern: "K . H . S . H . K . H K S . H H" },
  ] },
  city: { bpm: 118, parts: [
    { wave: "square", vol: 0.045, pattern: "D5 . A4 . F4 . A4 . C5 - . A4 G4 - . . D5 . A4 . F4 . G4 . A4 - - . C5 . D5 . F5 . D5 . A4 . D5 . E5 - . C5 G4 - . . A#4 . D5 . C5 . A4 . D5 - - - . . . ." },
    { wave: "triangle", vol: 0.18, pattern: "D2 . . D2 . . F2 . C2 . . C2 . . E2 . A#1 . . A#1 . . D2 . C2 . . C2 . . C#2 ." },
    { wave: "drum", vol: 0.2, pattern: "K . H H S . H . K . H K S . H H" },
  ] },
  boss: { bpm: 150, parts: [
    { wave: "sawtooth", vol: 0.035, pattern: "D4 . D4 F4 . D4 G4 . D4 . A4 G4 F4 . E4 . D4 . D4 F4 . D4 A4 . A#4 . A4 G4 F4 . E4 ." },
    { wave: "square", vol: 0.07, pattern: "D2 D2 . D2 F2 . D2 . C2 C2 . C2 E2 . C2 . A#1 A#1 . A#1 D2 . A#1 . A1 A1 . A1 C#2 . E2 ." },
    { wave: "drum", vol: 0.25, pattern: "K . H K S . H . K K H . S . H S" },
  ] },
};
const PARSED = {};
for (const [k, t] of Object.entries(TRACKS)) PARSED[k] = t.parts.map((p) => ({ ...p, notes: parsePattern(p.pattern), len: patternLength(p.pattern) }));

function playStep(ctx, out, part, ev, t, stepDur) {
  if (part.wave === "drum") {
    if (ev.note === "K") tone(ctx, out, t, { type: "sine", f0: 150, f1: 45, dur: 0.12, vol: part.vol * 2.2 });
    if (ev.note === "S") hiss(ctx, out, t, { dur: 0.1, vol: part.vol, type: "bandpass", f0: 1800, q: 0.8 });
    if (ev.note === "H") hiss(ctx, out, t, { dur: 0.03, vol: part.vol * 0.5, type: "highpass", f0: 7000 });
    return;
  }
  tone(ctx, out, t, { type: part.wave, f0: noteFreq(ev.note), dur: ev.len * stepDur * 0.92, vol: part.vol });
}

// queue a track's notes from step `step` at time `next` until time `until`; returns where it stopped
export function queueSteps(ctx, out, name, step, next, until, muted = false) {
  const t = TRACKS[name], parts = PARSED[name], d = 60 / t.bpm / 4;
  while (next < until) {
    if (!muted) for (const p of parts) {
      const at = step % p.len;
      for (const ev of p.notes) if (ev.step === at) playStep(ctx, out, p, ev, next, d);
    }
    step++; next += d;
  }
  return { step, next };
}

const KEY = "yeti-night-patrol-muted";
export const MUSIC_GAIN = 0.5, SFX_GAIN = 0.9;   // music sits under the hits
export class Sound {
  // storage: localStorage-like; ctxFactory: () => AudioContext, or null (tests: log only)
  constructor(storage, ctxFactory) {
    this.storage = storage; this.factory = ctxFactory; this.ctx = null;
    this.muted = storage?.getItem(KEY) === "1";
    this.log = []; this.track = null; this.step = 0; this.next = 0; this.timer = null;
  }
  unlock() {
    if (this.ctx || !this.factory) { this.ctx?.resume?.(); return; }
    try { this.ctx = this.factory(); } catch { this.factory = null; return; }
    const c = this.ctx;
    this.master = c.createGain(); this.master.gain.value = this.muted ? 0 : 1; this.master.connect(c.destination);
    this.sfxOut = c.createGain(); this.sfxOut.gain.value = SFX_GAIN; this.sfxOut.connect(this.master);
    this.musicOut = c.createGain(); this.musicOut.gain.value = MUSIC_GAIN; this.musicOut.connect(this.master);
    this.next = c.currentTime + 0.05;
    this.timer = setInterval(() => this.schedule(), 25);
  }
  play(name) {
    if (!SFX[name]) return;
    this.log.push(name); if (this.log.length > 400) this.log.shift();
    if (this.ctx && !this.muted) SFX[name](this.ctx, this.sfxOut, this.ctx.currentTime + 0.005);
  }
  music(name) {
    if (name === this.track) return;
    this.track = name; this.step = 0;
    if (this.ctx) this.next = this.ctx.currentTime + 0.08;
  }
  toggleMute() {
    this.muted = !this.muted;
    this.storage?.setItem(KEY, this.muted ? "1" : "0");
    if (this.master) this.master.gain.value = this.muted ? 0 : 1;
  }
  schedule() {
    const c = this.ctx; if (!c || !this.track) return;
    if (this.next < c.currentTime - 0.2) this.next = c.currentTime + 0.05;     // tab was asleep: don't burst-catch-up
    const r = queueSteps(c, this.musicOut, this.track, this.step, this.next, c.currentTime + 0.12, this.muted);
    this.step = r.step; this.next = r.next;
  }
}

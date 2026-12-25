// How far this player has got: a single number kept on this device only. Works without storage too (it just isn't remembered).
export const LAST_LEVEL = 2;
const KEY = "yeti-night-patrol-level";
export function readLevel(storage) {
  try { const n = parseInt(storage?.getItem(KEY), 10); return n >= 1 ? Math.min(n, LAST_LEVEL) : 1; } catch { return 1; }
}
export function saveLevel(storage, n) {
  try { if (n > readLevel(storage)) storage?.setItem(KEY, String(n)); } catch { /* full or blocked: fine */ }
}

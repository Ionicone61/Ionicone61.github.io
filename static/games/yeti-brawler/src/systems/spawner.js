// Waves per screen: the next wave comes in when the last one is gone; when the last wave is cleared the screen is done.
export function newSpawner() { return { wave: -1, done: false }; }

export function stepSpawner(s, screen, alive) {
  const waves = screen.waves || [];
  if (s.done || alive > 0) return [];
  if (s.wave < waves.length - 1) { s.wave++; return waves[s.wave]; }
  s.done = true;
  return [];
}

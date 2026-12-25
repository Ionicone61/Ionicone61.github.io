// The painted Pi District (level 2). Until it has loaded, draw_city.js draws a simple one in code.
import DATA from "../../assets/level2/city_data.js";
export const CITY = { ready: false, data: DATA };
export function loadCity(base = new URL("../../assets/level2/", import.meta.url).href) {
  const one = (f) => new Promise((ok, bad) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => bad(new Error("art " + f)); im.src = base + f; });
  return Promise.all(["city.webp", "floor.webp"].map(one)).then(([city, floor]) => Object.assign(CITY, { city, floor, ready: true }));
}
// how fast the city slides by: the stretch and its mirror image just cover the level (camera 0 to 1920)
export const CITY_PARALLAX = (DATA.city.w * 2 - 480) / 1920;
// the blank neon frames in the painting, in its own game pixels: x, y (centre), size, and what they flash. v = letters stacked
export const SIGNS = [
  { x: 233, y: 127, w: 29, h: 8, s: "FREE!" }, { x: 570.5, y: 121, w: 30, h: 9, s: "CLICK" },
  { x: 40.5, y: 108, w: 9, h: 27, s: "WIN", v: true }, { x: 349.5, y: 59.5, w: 9, h: 25, s: "AD", v: true }, { x: 537.5, y: 82.5, w: 9, h: 33, s: "DEAL", v: true },
];

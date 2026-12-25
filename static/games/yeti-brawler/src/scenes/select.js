// Choose your yeti: two cards. Left/right + Enter or J, or just tap a card.
import { VIEW_W, VIEW_H } from "../config.js";
import { FIGHTERS, ORDER } from "../entities/fighters.js";
import { newPlayer } from "../entities/player.js";
import { drawLibrary } from "../systems/draw.js";
import { drawFighter } from "../systems/draw_fighters.js";
import { drawRobin, drawBolt } from "../systems/draw_extras.js";
import { SPRITES, drawItem, drawSprite } from "../systems/sprites.js";
import { lettering, tag, panel, plain } from "../systems/comic.js";

export const CARDS = { hugo: { x: 18, y: 50, w: 216, h: 188 }, bruce: { x: 246, y: 50, w: 216, h: 188 } };
const GO = 0.8;       // seconds of cheering before the level starts

export function selectScene(game) {
  let i = Math.max(0, ORDER.indexOf(game.who)), t = 0, go = 0;
  const who = ORDER.map((k) => newPlayer(0, 0, k));
  const choose = (n) => { if (n !== i) { i = n; game.sound?.("tell"); } };
  const confirm = () => { go = 0.001; game.who = ORDER[i]; game.sound?.("start"); };
  return {
    name: "select",
    pick: () => ORDER[i],
    update(dt, input) {
      t += dt; game.music?.("title");
      if (go) { go += dt; if (go >= GO) game.go("level"); return; }
      if (input.pressed("left")) choose(0);
      if (input.pressed("right")) choose(1);
      if (input.pressed("pause") || input.pressed("attack")) return confirm();
      if (input.tapped() && input.tapAt) {
        const p = game.point(input.tapAt);
        const n = ORDER.findIndex((k) => { const c = CARDS[k]; return p.x >= c.x && p.x <= c.x + c.w && p.y >= c.y && p.y <= c.y + c.h; });
        if (n >= 0) { choose(n); confirm(); }
      }
    },
    draw(ctx) {
      drawLibrary(ctx, 1300 + Math.sin(t * 0.04 - 1.57) * 1300, t);
      ctx.fillStyle = "rgba(4,7,12,0.66)"; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      lettering(ctx, "CHOOSE YOUR YETI", VIEW_W / 2, 36, { size: 27, fill: "ice", align: "center" });
      ORDER.forEach((k, n) => card(ctx, k, n === i, who[n]));
      const touch = globalThis.document?.body.classList.contains("touching");
      lettering(ctx, touch ? "TAP YOUR YETI TO START" : "\u25C0 \u25B6 TO CHOOSE     ENTER TO START", VIEW_W / 2, 258,
        { size: 13, fill: "gold", align: "center", alpha: go ? 0.3 : Math.sin(t * 4) > -0.3 ? 1 : 0.4 });
    },
  };

  function card(ctx, k, on, p) {
    const c = CARDS[k], F = FIGHTERS[k];
    ctx.save();
    if (!on) ctx.globalAlpha = 0.55;
    panel(ctx, c.x, c.y, c.w, c.h, on ? { color: "#ffd21f" } : {});
    // the fighter, big, standing on the card's floor line
    const x = c.x + 62, foot = c.y + 132;
    p.t = t; p.x = x; p.y = foot;
    const hop = on && go ? Math.abs(Math.sin(go * 8)) * 6 : 0;
    ctx.save(); ctx.translate(x, foot - hop); ctx.scale(1.95, 1.95); ctx.translate(-x, -foot);
    drawFighter(ctx, p, x, on ? t : 0, on ? (go ? "cheer" : "wave") : "stance");
    ctx.restore();
    tag(ctx, F.name.toUpperCase(), c.x + 10, c.y - 7, { size: 14, color: on ? undefined : "#8fa3b8" });
    // his helper, top right
    const hx = c.x + 162, hf = c.y + 84;
    ctx.save(); ctx.translate(hx, hf); ctx.scale(1.35, 1.35); ctx.translate(-hx, -hf);
    if (k === "hugo") drawRobin(ctx, { y: hf, z: 3 + Math.sin(t * 3) * 2, face: -1, state: "help", t: on ? t + 1 : 1, throwT: 0 }, hx, t);
    else if (SPRITES.darknight) drawSprite(ctx, SPRITES.darknight, on && go ? "victory" : "hover", hx, hf - 3 - Math.sin(t * 3) * 2, 1);
    ctx.restore();
    lettering(ctx, F.helper, hx, c.y + 103, { size: 10, align: "center", fill: k === "hugo" ? "#ffb703" : "#ff6a5e" });
    plain(ctx, F.helperLine, hx, c.y + 114, { size: 6.8, align: "center" });
    // power move, along the bottom
    const px = c.x + 24, py = c.y + 160;
    if (k === "hugo") drawItem(ctx, "ice", px, py, 24, 24);
    else drawBolt(ctx, px - 13, py + 9, px + 13, py - 9, 2.4, Math.floor(t * 12), 1);
    lettering(ctx, F.power, c.x + 44, py - 1, { size: 12, fill: k === "hugo" ? "ice" : "#cdbcff" });
    plain(ctx, F.powerLine, c.x + 44, py + 11, { size: 8 });
    ctx.restore();
  }
}

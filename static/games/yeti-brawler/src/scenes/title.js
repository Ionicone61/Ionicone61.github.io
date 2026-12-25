import { VIEW_W, VIEW_H } from "../config.js";
import { drawLibrary } from "../systems/draw.js";
import { lettering, tag, panel, plain } from "../systems/comic.js";
import { drawHugo } from "../systems/draw_fighters.js";
import { newPlayer } from "../entities/player.js";

// Title: name, how to start, short controls card. Tap/click or Enter starts (the first press also unlocks audio).
export function titleScene(game) {
  const hugo = newPlayer(240, 258);
  let t = 0;
  const flip = () => { game.level = game.level % game.best + 1; game.sound?.("tell"); };      // only when there's more than one to pick
  const onTag = (p) => p.x > 196 && p.x < 458 && p.y > 116 && p.y < 146;
  return {
    name: "title",
    update(dt, input) {
      t += dt;
      game.music?.("title");
      if (game.best > 1 && (input.pressed("left") || input.pressed("right"))) return flip();
      if (game.best > 1 && input.tapped() && input.tapAt && onTag(game.point(input.tapAt))) return flip();
      if (input.tapped() || input.pressed("pause") || input.pressed("attack")) { game.sound?.("start"); game.go("select"); }
    },
    draw(ctx) {
      drawLibrary(ctx, 1300 + Math.sin(t * 0.04 - 1.57) * 1300, t);     // slow drift along the library and back
      const g = ctx.createLinearGradient(0, 0, 0, VIEW_H);
      g.addColorStop(0, "rgba(4,7,12,0.72)"); g.addColorStop(0.45, "rgba(4,7,12,0.35)"); g.addColorStop(1, "rgba(4,7,12,0.6)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      lettering(ctx, "YETI TEAM", VIEW_W / 2, 68, { size: 58, fill: "ice", align: "center", ink: 0.2, max: 400 });
      tag(ctx, "NIGHT PATROL", VIEW_W / 2, 78, { size: 20, align: "center" });
      // Hugo, big, waving
      hugo.t = t; hugo.state = "idle";
      ctx.save(); ctx.translate(100, 256); ctx.scale(2.7, 2.7); ctx.translate(-100, -hugo.y);
      drawHugo(ctx, hugo, 100, t, "wave"); ctx.restore();
      // controls card
      const touch = globalThis.document?.body.classList.contains("touching");
      const rows = touch
        ? [["MOVE", "Thumb stick (left side)"], ["ATTACK", "HIT"], ["JUMP", "JUMP"], ["POWER", "ICE or RAY when the bar is full"], ["PAUSE", "II (top right)"]]
        : [["MOVE", "Arrows or WASD"], ["ATTACK", "J"], ["JUMP", "K or Space"], ["POWER", "L when the bar under UPTIME is full"], ["PAUSE", "Esc or Enter"]];
      panel(ctx, 196, 134, 262, 78);
      const L = game.levels[game.level - 1], name = `LEVEL ${L.n}: ${L.name.toUpperCase()}`;
      tag(ctx, game.best > 1 ? `\u25C0  ${name}  \u25B6` : name, 208, 127, { size: 8.5 });
      rows.forEach(([k, v], i) => {
        lettering(ctx, k, 212, 155 + i * 12, { size: 9, fill: "#5fe6ff", ink: 0 });
        plain(ctx, v, 284, 155 + i * 12, { size: 9 });
      });
      lettering(ctx, touch ? "TAP TO START" : "TAP OR PRESS ENTER TO START", 327, 238, { size: 16, fill: "gold", align: "center", max: 262, alpha: Math.sin(t * 4) > -0.3 ? 1 : 0.35 });
      plain(ctx, `Sound ${game.muted?.() ? "off" : "on"} (${touch ? "SND" : "M"} to ${game.muted?.() ? "turn on" : "mute"})`, VIEW_W - 8, 263, { size: 7, align: "right", color: "#8fc3d8" });
    },
  };
}

import { VIEW_W, VIEW_H, FLOOR_TOP, FLOOR_BOTTOM, EDGE_PAD, FIGHTER_SCALE } from "../config.js";
import { newPlayer, stepPlayer } from "../entities/player.js";
import { newEnemy, stepEnemy } from "../entities/enemy.js";
import { newCamera, updateCamera, spans } from "../systems/camera.js";
import { newSpawner, stepSpawner } from "../systems/spawner.js";
import { drawPlan } from "../systems/render.js";
import { lettering, tag, meter, panel, plain, slant, INK, ICE } from "../systems/comic.js";
import { SPRITES } from "../systems/sprites.js";
import { ATTACKS, DEPTH_BAND, canHit, applyHit, hurtPlayer, continuePlayer, isSpecial, stepMail, mailHits, attackPhase } from "../systems/combat.js";
import { newTile, stepTile, tileHits, BURN } from "../systems/tiles.js";
import { newBane, stepBane, hitBane, PARTS } from "../entities/boss_bane.js";
import { drawCity, drawCityFront, drawTile, drawPhish, drawBane, drawLanding, drawShield } from "../systems/draw_city.js";
import { newDrive, stepDrive, driveHits, SECTOR } from "../systems/hazards.js";
import { newBigWorm, stepBoss, hitBoss } from "../entities/boss_worm.js";
import { drawLibrary, drawLibraryFront, drawTerminal, COLORS } from "../systems/draw.js";
import { drawFighter, drawGrub, drawSpambot, drawGlitch, drawMail, drawSpark } from "../systems/draw_fighters.js";
import { drawBigWorm, drawDrive, drawDriveWave } from "../systems/draw_boss.js";
import { newIceBlock, stepIce, iceHits } from "../systems/ice.js";
import { newRay, stepRay, rayHits } from "../systems/ray.js";
import { FIGHTERS, DARK } from "../entities/fighters.js";
import { newPickup, pickupTouch, applyPickup } from "../systems/pickups.js";
import { stepRobin, stepNet } from "../entities/robin.js";
import { drawIceBlock, drawIceCharge, drawPickup, drawRobin, drawNet, drawNetOver, drawRay, drawRayCharge, drawStun } from "../systems/draw_extras.js";

// A playable level: screens lock, waves walk in from the edges, the screen clears when its last wave is gone.
const HIT_STOP = 0.06;     // a tiny pause on every hit so blows feel solid
const DRAW = { grub: drawGrub, spambot: drawSpambot, glitch: drawGlitch, bigworm: drawBigWorm, phish: drawPhish, bane: drawBane };
// what a level file can ask for by name
const BACKDROPS = { library: [drawLibrary, drawLibraryFront], city: [drawCity, drawCityFront] };
const BOSSES = {
  bigworm: { make: newBigWorm, step: stepBoss, hit: hitBoss, enter: "roar" },
  bane: { make: newBane, step: stepBane, hit: hitBane, enter: "snore" },
};
const HAZARDS = {
  drive: { make: (hz, x0) => newDrive(x0 + hz.x, hz.lanes), step: stepDrive, hits: driveHits, hurt: SECTOR, draw: (ctx, d, cx, t) => { drawDrive(ctx, d, d.x - cx, t); drawDriveWave(ctx, d, cx, t); } },
  tile: { make: (hz, x0) => newTile(x0 + hz.x, hz.y, hz), step: stepTile, hits: tileHits, hurt: BURN, draw: (ctx, d, cx, t) => drawTile(ctx, d, d.x - cx, t) },
};
const CONTINUE_SECS = 10;
const touching = () => !!globalThis.document?.body.classList.contains("touching");

export function levelScene(game, level) {
  const F = FIGHTERS[game.who] || FIGHTERS.hugo;
  const [drawBack, drawFront] = BACKDROPS[level.backdrop];
  const hitTheBoss = (e, a) => BOSSES[e.kind].hit(e, a);
  const s = {
    name: "level", level, player: newPlayer(level.start.x, level.start.y, game.who || "hugo"), cam: newCamera(),
    cleared: new Set(), spawners: {}, enemies: [], mail: [], sparks: [],
    goT: 0, stopT: 0, paused: false, t: 0, bannerT: 2.6, sawWindup: false,
    hazards: [], boss: null, bossDone: false, clearT: 0, haltT: 0, shake: 0,
    ice: [], pickups: [], pickedScreens: new Set(), robin: null, nets: [], pops: [], bossRadio: false, iceThrown: 0, robinCalls: 0,
    rays: [], raysFired: 0, darkCalls: 0,
  };
  s.player.tough = level.tough;
  const sp = spans(level);
  const spark = (x, y) => s.sparks.push({ x, y, t: 0, seed: Math.random() * 6 });
  const pop = (x, y, msg, color) => s.pops.push({ x, y, msg, color, t: 0 });
  const snd = (n) => game.sound?.(n);
  let mailCount = 0, lastAtk = null, wasZ = 0, clicks = 0;
  // sounds that follow state changes (enemy froze, boss rose, drive clicked...), checked once per step
  function sounds(p) {
    if (p.atk && p.atk !== lastAtk && !isSpecial(p.atk.name)) snd(p.atk.name.startsWith("hammer") ? "hammer" : "punch");
    lastAtk = p.atk;
    if (p.z > 0 && wasZ === 0 && p.state === "jump") snd("jump");
    wasZ = p.z;
    if (p._ps !== p.state) { if (p.state === "hurt") snd("hurt"); if (p.state === "halted") snd("halt"); p._ps = p.state; }
    if (p.rebootT > 1.15) snd("hurt");
    for (const e of s.enemies) {
      if (e._ps !== e.state) {
        const st = e.state;
        if (st === "frozen") snd("freeze"); else if (st === "deleted") snd("pop"); else if (st === "windup") snd("tell");
        else if (st === "netted") snd("net"); else if ((st === "intro" && e.boss)) snd(BOSSES[e.kind].enter); else if (st === "erupt") snd("roar");
        else if (st === "nap") snd("snore"); else if (st === "flop") snd("flop"); else if (st === "slide") snd("ray"); else if (st === "lure") snd("lure");
        else if (["wake", "ports", "rev"].includes(st)) snd("tell"); else if (st === "working") snd("part"); else if (st === "fixed") snd("clang");
        e._ps = st;
      }
    }
    if (s.mail.length > mailCount) snd("mail");
    mailCount = s.mail.length;
    for (const h of s.hazards) {
      const d = h.d, n = d.phase === "click" ? Math.floor(d.t / (1.0 / 3)) + 1 : 0;
      if (n > clicks) snd("click");
      clicks = n;
      if (d._ps !== d.phase) { if (d.phase === "wave") snd("wave"); if (d.phase === "hot") snd("sizzle"); d._ps = d.phase; }
    }
  }

  function spawn(list) {
    let r = 0, l = 0;
    for (const g of list) {
      const x = g.side === "l" ? s.cam.x - 30 - 40 * l++ : s.cam.x + VIEW_W + 30 + 40 * r++;
      s.enemies.push(newEnemy(g.kind, x, g.y, true, level.tough));
    }
  }

  s.update = (dt, input) => {
    const p0 = s.player;
    game.music?.(s.bossDone ? null : s.boss?.state === "fixed" ? null : s.boss ? "boss" : level.music);
    if (s.bossDone) {                              // level clear card
      s.clearT += dt; s.t += dt;
      if (s.clearT > 1.5 && (input.pressed("pause") || input.pressed("attack"))) { if (level.clear.next) game.level = level.clear.next; game.go(level.clear.next ? "level" : "title"); }
      return;
    }
    if (p0.state === "halted") {                   // CONTINUE? countdown
      if (p0._ps !== "halted") { snd("halt"); p0._ps = "halted"; }
      s.haltT += dt; s.t += dt;
      if (input.pressed("pause") || input.pressed("attack")) { continuePlayer(p0); s.haltT = 0; }
      else if (s.haltT >= CONTINUE_SECS) game.go("title");
      return;
    }
    if (input.pressed("pause")) s.paused = !s.paused;
    if (s.paused) return;
    if (s.stopT > 0) { s.stopT -= dt; return; }
    s.t += dt; s.bannerT = Math.max(0, s.bannerT - dt); s.goT = Math.max(0, s.goT - dt);
    const b = updateCamera(s.cam, s.player.x, level, s.cleared);
    const p = s.player;
    stepPlayer(p, {
      left: input.down("left"), right: input.down("right"), up: input.down("up"), down: input.down("down"),
      jumpPressed: input.pressed("jump"), attackPressed: input.pressed("attack"), specialPressed: input.pressed("special"),
    }, dt, { minX: b.minX, maxX: b.maxX, minY: FLOOR_TOP, maxY: FLOOR_BOTTOM });

    if (p.throwIce) {
      s.ice.push(newIceBlock(p.x + p.face * 22, p.y, p.throwIce.face, p.throwIce.big));
      s.iceThrown++; s.shake = 0.15; p.throwIce = null; snd("ice");
      if (s.ice[s.ice.length - 1].big) pop(p.x, p.y - 100, "COMBO FREEZE!", "#bff4ff");
    }
    if (p.fireRay) {
      s.rays.push(newRay(p.x, p.y, p.fireRay.face, p.fireRay.big));
      s.raysFired++; s.shake = 0.2; snd("ray");
      if (p.fireRay.big) pop(p.x, p.y - 100, "COMBO STRIKE!", "#d9ccff");
      p.fireRay = null;
    }
    // the player's blows: enemies, and junk mail punched out of the air
    for (const e of [...s.enemies, ...s.mail]) {
      if (!canHit(p, e)) continue;
      const a = ATTACKS[p.atk.name];
      p.atk.hit.add(e.id);
      if (e.kind === "mail") { e.gone = true; spark(e.x, e.y - e.z - 6); continue; }
      const gain = p.dark > 0 ? 0 : a.dmg;              // the hammer doesn't charge the bar
      if (e.boss) { if (hitTheBoss(e, a.boss ? { ...a, dmg: a.boss } : a)) { snd("hit"); p.meter = Math.min(100, p.meter + gain); s.stopT = HIT_STOP; spark(e.x - p.face * 20, e.y - 40); } continue; }
      applyHit(e, a, p.face); snd("hit");
      if (p.atk.name === "jab3") p.comboHitT = 0;
      p.meter = Math.min(100, p.meter + gain);
      s.stopT = HIT_STOP;
      spark(e.x - p.face * 6, e.y - e.z - 22);
    }

    // enemies think and attack
    const world = { enemies: s.enemies, mail: s.mail, rand: Math.random, view: { minX: b.minX, maxX: b.maxX }, tug: 0 };
    for (const e of s.enemies) {
      if (e.boss) {
        const bw = { spawn: [], mail: s.mail, tiles: [], shake: 0, rand: Math.random, view: world.view };
        BOSSES[e.kind].step(e, p, dt, bw);
        if (bw.shake) s.shake = bw.shake;
        for (const q of bw.tiles) s.hazards.push({ screen: s.cam.locked, kind: "tile", d: newTile(q.x, q.y, { wait: 0, once: true, warn: 0.4 }) });
        if (e.parts > (e._parts || 0)) { e._parts = e.parts; pop(e.x, e.y - 120, PARTS[e.parts - 1], "#5fffb0"); s.shake = 0.2; }
        if (e.shield && !s.shielded) {                 // he does his job: one shield, and all the junk is blocked
          s.shielded = true; s.shake = 0.4; snd("shield"); s.mail.length = 0; s.hazards.length = 0; p.vx = 0;
          for (const o of s.enemies) if (!o.boss && !["frozen", "deleted"].includes(o.state)) { o.state = "frozen"; o.t = 0; o.hp = 0; o.atk = null; o.vx = 0; }
        }
        for (const g of bw.spawn) { const n = newEnemy(g.kind, g.x, g.y, false, level.tough); n.flash = 0.3; s.enemies.push(n); }
        if (e.state === "windup" || (e.state === "under" && e.locked)) s.sawWindup = true;
        if (e.state === "erupt" && e.t < 0.05) s.shake = 0.35;
        if (e.atk && ATTACKS[e.atk.name].around && attackPhase(ATTACKS[e.atk.name], e.atk.t) === "active" && !e.atk.hit.has(p.id) &&
            Math.abs(p.x - e.x) < ATTACKS[e.atk.name].around && Math.abs(p.y - e.y) < DEPTH_BAND + 8 && p.z < 30) {
          e.atk.hit.add(p.id);
          if (hurtPlayer(p, ATTACKS[e.atk.name], Math.sign(p.x - e.x) || 1)) { s.stopT = HIT_STOP; spark(p.x, p.y - 40); }
        } else if (e.atk && !ATTACKS[e.atk.name].around && canHit(e, p)) {
          e.atk.hit.add(p.id);
          if (hurtPlayer(p, ATTACKS[e.atk.name], e.face)) { s.stopT = HIT_STOP; s.shake = 0.2; spark(p.x, p.y - 40); }
        }
        continue;
      }
      stepEnemy(e, p, dt, world);
      if (e.state === "windup") s.sawWindup = true;
      if (e.atk && canHit(e, p)) {
        e.atk.hit.add(p.id);
        if (hurtPlayer(p, ATTACKS[e.atk.name], e.face)) { s.stopT = HIT_STOP; spark(p.x, p.y - p.z - 30); }
      }
    }
    if (world.tug) p.x = Math.min(Math.max(p.x + world.tug * dt, b.minX), b.maxX);      // a phish's bait is pulling
    for (const m of s.mail) {
      stepMail(m, dt);
      if (mailHits(m, p) && hurtPlayer(p, ATTACKS.mail, Math.sign(m.vx))) { m.gone = true; spark(p.x, p.y - 30); }
    }
    // ice blocks: slide along their lane, hit each enemy once (mail shatters)
    for (const b of s.ice) {
      stepIce(b, dt);
      for (const e of [...s.enemies, ...s.mail]) {
        if (["frozen", "deleted", "enter"].includes(e.state) || !iceHits(b, e)) continue;
        b.hit.add(e.id);
        if (e.kind === "mail") { e.gone = true; continue; }
        const a = b.big ? ATTACKS.iceBig : ATTACKS.ice_hit;
        if (e.boss) hitTheBoss(e, a); else applyHit(e, a, b.face);
        s.stopT = HIT_STOP * 1.5; spark(e.x, e.y - 24);
      }
    }
    s.ice = s.ice.filter((b) => !b.gone);
    // lightning rays: the whole lane at once
    for (const r of s.rays) {
      for (const e of [...s.enemies, ...s.mail]) {
        if (["frozen", "deleted", "enter"].includes(e.state) || !rayHits(r, e)) continue;
        r.hit.add(e.id);
        if (e.kind === "mail") { e.gone = true; continue; }
        const a = r.big ? ATTACKS.rayBig : ATTACKS.ray_hit;
        if (e.boss) hitTheBoss(e, a); else applyHit(e, a, r.face);
        spark(e.x, e.y - 30);
      }
      stepRay(r, dt);
    }
    s.rays = s.rays.filter((r) => !r.gone);
    // pickups + Robin
    for (const k of s.pickups) if (pickupTouch(k, p)) {
      applyPickup(k, p, s);
      snd(k.kind === "radio" ? "robin" : k.kind === "alert" ? "alert" : "pickup");
      if (k.kind === "alert") { s.darkCalls++; s.shake = 0.35; pop(p.x, p.y - 100, "DARK NIGHT!", "#ff6a5e"); continue; }
      if (k.kind === "radio") { s.robinCalls++; pop(p.x, p.y - 100, "ROBIN!", "#ffb703"); } else pop(p.x, p.y - 100, "+UPTIME", "#5fffb0");
    }
    s.pickups = s.pickups.filter((k) => !k.gone);
    if (s.robin) { stepRobin(s.robin, p, dt, { enemies: s.enemies, nets: s.nets }); if (s.robin.gone) s.robin = null; }
    for (const n of s.nets) stepNet(n, dt);
    s.nets = s.nets.filter((n) => !n.gone);
    for (const q of s.pops) q.t += dt;
    s.pops = s.pops.filter((q) => q.t < 1.2);
    // hardware hazards (the failing drive, hot tiles): only while their screen is locked
    for (const h of s.hazards) {
      const H = HAZARDS[h.kind];
      H.step(h.d, dt);
      for (const b of [p, ...s.enemies]) {
        if (b.boss || b.state === "frozen" || b.state === "deleted" || b.state === "enter" || h.d.hitIds.has(b.id) || !H.hits(h.d, b)) continue;
        h.d.hitIds.add(b.id);
        if (b === p) { if (hurtPlayer(p, H.hurt, h.kind === "tile" ? Math.sign(p.x - h.d.x) || -1 : -1)) spark(p.x, p.y - 30); }
        else { applyHit(b, H.hurt, h.kind === "tile" ? Math.sign(b.x - h.d.x) || 1 : -1); spark(b.x, b.y - 20); }
      }
    }
    s.enemies = s.enemies.filter((e) => !e.gone);
    s.mail = s.mail.filter((m) => !m.gone && m.x > s.cam.x - 60 && m.x < s.cam.x + VIEW_W + 60);
    for (const k of s.sparks) k.t += dt;
    s.sparks = s.sparks.filter((k) => k.t < 0.18);

    // screen locks: waves, then clear
    const L = s.cam.locked;
    s.hazards = s.hazards.filter((h) => h.screen === L && !h.d.gone);
    if (L !== -1 && !s.hazards.length && level.screens[L].hazards)
      for (const hz of level.screens[L].hazards) s.hazards.push({ screen: L, kind: hz.kind, d: HAZARDS[hz.kind].make(hz, sp[L].start) });
    if (L !== -1 && !s.pickedScreens.has(L)) {
      s.pickedScreens.add(L);
      for (const k of level.screens[L].pickups || []) s.pickups.push(newPickup(k.kind === "radio" ? F.pickup : k.kind, sp[L].start + k.x, k.y));
    }
    if (s.boss && s.boss.called && !s.bossRadio) { s.bossRadio = true; s.pickups.push(newPickup(F.pickup, s.cam.x + 120, 236)); }
    if (L !== -1 && !level.screens[L].boss) {
      const spn = s.spawners[L] || (s.spawners[L] = newSpawner());
      spawn(stepSpawner(spn, level.screens[L], s.enemies.length));
      if (spn.done && s.enemies.length === 0) { s.cleared.add(L); s.goT = 2.5; }
    }
    if (L !== -1 && level.screens[L].boss && !s.boss) {
      s.boss = BOSSES[level.screens[L].boss].make(s.cam.x + VIEW_W - 110, 214); s.enemies.push(s.boss); s.shake = 0.6;
    }
    if (s.boss && (s.boss.gone || s.boss.done) && !s.bossDone) { s.bossDone = true; s.cleared.add(L); s.clearT = 0; snd("clear"); game.reached?.(level.clear.next || level.n); }
    sounds(p);
    s.shake = Math.max(0, s.shake - dt);
  };

  const big = (ctx, sx, foot, fn) => {
    ctx.save(); ctx.translate(sx, foot); ctx.scale(FIGHTER_SCALE, FIGHTER_SCALE); ctx.translate(-sx, -foot); fn(); ctx.restore();
  };

  s.draw = (ctx) => {
    const cx = s.cam.x;
    ctx.save();
    if (s.shake > 0) ctx.translate(Math.round(Math.sin(s.t * 90) * 3 * s.shake / 0.35), 0);
    drawBack(ctx, cx, s.t, !!s.shielded);
    for (const h of s.hazards) HAZARDS[h.kind].draw(ctx, h.d, cx, s.t);
    if (s.boss?.kind === "bane") drawLanding(ctx, s.boss, cx);
    level.screens.forEach((scr, i) => {
      if (scr.checkpoint != null) drawTerminal(ctx, sp[i].start + scr.checkpoint - cx, FLOOR_TOP - 10, level.terminal, s.player.x > sp[i].start + scr.checkpoint);
    });
    const plan = drawPlan([s.player, ...s.enemies, ...s.mail, ...s.ice, ...s.pickups], s.player, s.boss);
    for (const e of plan.order) {
      const sx = e.x - cx;
      if (e === s.player) big(ctx, sx, e.y, () => {
        drawFighter(ctx, e, sx, s.t, s.bossDone ? "cheer" : undefined);            // he won: celebrate
        if (e.atk && isSpecial(e.atk.name) && !e.atk.thrown) {
          const k = e.atk.t / ATTACKS[e.atk.name].startup;
          if (e.atk.name === "ice") drawIceCharge(ctx, e, sx, k); else drawRayCharge(ctx, e, sx, k, s.t);
        }
      });
      else if (e.kind === "ice") big(ctx, sx, e.y, () => drawIceBlock(ctx, e, sx, s.t));
      else if (e.kind === "patch" || e.kind === "radio" || e.kind === "alert") big(ctx, sx, e.y, () => drawPickup(ctx, e, sx, s.t));
      else if (e.kind === "mail") big(ctx, sx, e.y, () => drawMail(ctx, e, sx));
      else big(ctx, sx, e.y, () => { DRAW[e.kind](ctx, e, sx, s.t); if (e.state === "netted") drawNetOver(ctx, e, sx, s.t); if (e.state === "hurt" && e.stun > 0.3 && e.t > 0.25) drawStun(ctx, e, sx, s.t); });
    }
    if (plan.ghost) {                                   // Hugo is behind the boss: let him show through
      ctx.save(); ctx.globalAlpha = 0.5;
      big(ctx, s.player.x - cx, s.player.y, () => drawFighter(ctx, s.player, s.player.x - cx, s.t));
      ctx.restore();
    }
    if (s.boss?.shield) drawShield(ctx, s.boss, s.boss.x - cx, s.t);
    for (const r of s.rays) drawRay(ctx, r, r.x - cx, s.t);
    for (const n of s.nets) big(ctx, n.x - cx, n.y, () => drawNet(ctx, n, n.x - cx, s.t));
    if (s.robin) big(ctx, s.robin.x - cx, s.robin.y, () => drawRobin(ctx, s.robin, s.robin.x - cx, s.t));
    for (const q of s.pops) lettering(ctx, q.msg, q.x - cx, q.y - q.t * 20, { size: 13, align: "center", fill: q.color, alpha: Math.min(1, 2 * (1.2 - q.t)) });
    for (const k of s.sparks) drawSpark(ctx, k, k.x - cx);
    drawFront(ctx, cx, s.t);
    ctx.restore();
    if (s.player.rebootT > 0) lettering(ctx, "REBOOTING\u2026", s.player.x - cx, s.player.y - 100, { size: 11, align: "center", fill: "ice" });
    hud(ctx);
    if (s.player.state === "halted") overlay(ctx, "SYSTEM HALTED", `CONTINUE?  ${Math.max(0, Math.ceil(CONTINUE_SECS - s.haltT))}`, touching() ? `Tap HIT to reboot ${F.name}` : `Press Enter or J to reboot ${F.name}`, COLORS.warn, 84);
    if (s.bossDone && s.clearT > 0.4) {
      overlay(ctx, `LEVEL ${level.n} CLEAR`, level.clear.line, s.clearT > 1.5 ? `${touching() ? "Tap HIT" : "Press Enter"} for ${level.clear.next ? "level " + level.clear.next : "the title. More levels to come!"}` : "", COLORS.trim);
      const m = Math.floor(s.t / 60), sec = String(Math.floor(s.t % 60)).padStart(2, "0");
      plain(ctx, `TIME ${m}:${sec}     CONTINUES ${s.player.continues}`, VIEW_W / 2, 176, { size: 8, align: "center", color: "#8fc3d8" });
    }
    if (s.paused) {
      ctx.fillStyle = "rgba(4,7,12,0.7)"; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
      panel(ctx, 140, 98, 200, 66);
      lettering(ctx, "PAUSED", VIEW_W / 2, 133, { size: 26, fill: "ice", align: "center" });
      plain(ctx, touching() ? "Tap II to carry on" : "Esc or Enter to carry on", VIEW_W / 2, 152, { size: 9, align: "center" });
    }
  };

  function overlay(ctx, big1, line2, line3, color, h = 98) {
    ctx.fillStyle = "rgba(4,7,12,0.66)"; ctx.fillRect(0, 0, VIEW_W, VIEW_H);
    panel(ctx, 76, 88, VIEW_W - 152, h, { color });
    lettering(ctx, big1, VIEW_W / 2, 122, { size: 28, fill: color === COLORS.warn ? "red" : "ice", align: "center", max: 300 });
    lettering(ctx, line2, VIEW_W / 2, 143, { size: 13, align: "center", max: 300 });
    if (line3) plain(ctx, line3, VIEW_W / 2, 160, { size: 8, align: "center" });
  }

  // the player's face in a ring (from his painted standing pose)
  const FACE = { hugo: ["stance", 0.06, 0, 0.84], bruce: ["stance", 0.06, 0, 0.84], darknight: ["stand", 0.235, 0, 0.56] };
  function portrait(ctx, x, y, r, alpha = 1) {
    ctx.save(); ctx.globalAlpha *= alpha; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.strokeStyle = INK; ctx.lineWidth = Math.min(5, r * 0.6); ctx.stroke();
    const g = ctx.createRadialGradient(x, y - r * 0.4, 1, x, y, r); g.addColorStop(0, "#2a6fa8"); g.addColorStop(1, "#0a1c33");
    ctx.fillStyle = g; ctx.fill();
    const key = s.player.dark > 0 ? "darknight" : s.player.who, h = SPRITES[key];
    if (h) {
      const [pose, ox, oy, sz] = FACE[key], f = h.data.frames[pose], side = f.w * sz;
      ctx.save(); ctx.clip(); ctx.imageSmoothingEnabled = true;
      ctx.drawImage(h.img, f.x + f.w * ox, f.y + f.h * oy, side, side, x - r, y - r * 0.92, r * 2, r * 2);
      ctx.restore();
    }
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.strokeStyle = ICE; ctx.lineWidth = Math.min(1.6, r * 0.16); ctx.stroke();
    ctx.restore();
  }

  function hud(ctx) {
    const p = s.player, touch = touching();
    portrait(ctx, 23, 23, 17);
    const w = tag(ctx, F.name.toUpperCase(), 43, 4, { size: 8 });
    for (let i = 0; i < 3; i++) portrait(ctx, 43 + w + 13 + i * 14, 10, 5, i < p.lives ? 1 : 0.22);     // lives
    const low = p.hp < 30;
    meter(ctx, 42, 19, 104, 8.5, p.hp / p.maxHp, low ? ["#ff9aa2", "#e0263c"] : ["#a6ffd0", "#1fc77c"], "UPTIME");
    const full = p.meter >= 100;
    meter(ctx, 40, 31, 84, 7, p.meter / 100, full ? ["#ffffff", F.bar[0]] : F.bar, full && !p.dark ? null : F.meter);
    if (full && !p.dark && Math.sin(s.t * 8) > -0.3) lettering(ctx, `${F.ready} ${touch ? "TAP " + F.button : "PRESS L"}`, 45, 37.2, { size: 6.8, ink: 0.45, fill: "gold" });
    if (s.robin) {
      const rw = tag(ctx, "ROBIN", 8, 45, { size: 7, color: "#ff9d2e" });
      const left = s.robin.state === "help" ? 1 - s.robin.t / 12 : s.robin.state === "in" ? 1 : 0;
      meter(ctx, 8 + rw + 7, 47.5, 60, 5.5, left, ["#ffe08a", "#ffb703"]);
    }
    if (p.dark > 0) {
      const rw = tag(ctx, "DARK NIGHT", 8, 45, { size: 7, color: "#ff4d3e", ink: "#ffffff" });
      meter(ctx, 8 + rw + 7, 47.5, 60, 5.5, p.dark / DARK.time, ["#ffb09a", "#e0301e"]);
    }
    // level name + screens, clear of the pause and sound buttons when they're showing
    const R = VIEW_W - (touch ? 70 : 9);
    tag(ctx, level.name.toUpperCase(), R, 4, { size: 8, align: "right" });
    level.screens.forEach((scr, i) => {
      const x = R - (level.screens.length - i) * 15 + 1;
      slant(ctx, x, 19, 11, 6); ctx.lineJoin = "round"; ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = s.cleared.has(i) ? ICE : s.cam.locked === i ? COLORS.warn : "#14283e"; ctx.fill();
    });
    if (game.muted?.()) lettering(ctx, "MUTED", R, 36, { size: 7, align: "right", fill: "#8fc3d8" });
    if (s.bannerT > 0) {
      const a = Math.min(1, s.bannerT / 0.6), slide = Math.max(0, s.bannerT - 2.3) * 900;       // slides in from the left
      ctx.save(); ctx.globalAlpha = a; ctx.translate(-slide, 0);
      ctx.fillStyle = "rgba(4,7,12,0.72)"; slant(ctx, 60, 58, 345, 44, 18); ctx.fill();
      lettering(ctx, level.place.toUpperCase(), VIEW_W / 2, 86, { size: 27, fill: "ice", align: "center", max: 330 });
      tag(ctx, level.name.toUpperCase(), VIEW_W / 2, 95, { size: 9, align: "center" });
      ctx.restore();
    }
    if (s.goT > 0 && Math.sin(s.t * 10) > -0.2) lettering(ctx, "GO!  \u25B6", VIEW_W - 14 + Math.sin(s.t * 10) * 3, 130, { size: 24, fill: "gold", align: "right" });
    const b = s.boss;
    if (b && !b.gone && b.state !== "intro" && b.hp > 0) {
      meter(ctx, 138, 256, 204, 8, b.hp / b.maxHp, ["#ff9aa2", "#d81f36"]);
      tag(ctx, level.boss.name, VIEW_W / 2, 242, { size: 8, align: "center", color: "#ff4d5e", ink: "#ffffff" });
    } else if (b && b.state === "intro") {
      ctx.fillStyle = "rgba(4,7,12,0.66)"; slant(ctx, 70, 56, 325, 34, 14); ctx.fill();
      lettering(ctx, level.boss.intro, VIEW_W / 2, 81, { size: 22, align: "center", fill: "red", max: 310, alpha: Math.sin(s.t * 12) > 0 ? 1 : 0.45 });
    }
  }
  return s;
}

// On-screen controls for phones and tablets: a floating thumb stick on the left half, ATTACK / JUMP / ICE
// buttons on the right, a pause button at the top. They appear on the first touch (or on touch-first devices)
// and feed the same actions as the keyboard through input.virtual().

// Stick offset (dx, dy) within radius r -> which directions are held. 8 slices of 45 degrees, small dead zone.
export function stickToActions(dx, dy, r) {
  const out = { left: false, right: false, up: false, down: false };
  if (Math.hypot(dx, dy) < r * 0.3) return out;
  const slice = Math.round(Math.atan2(dy, dx) / (Math.PI / 4));      // -4..4, 0 = right, 2 = down
  const s = (slice + 8) % 8;
  out.right = s === 7 || s === 0 || s === 1;
  out.down = s === 1 || s === 2 || s === 3;
  out.left = s === 3 || s === 4 || s === 5;
  out.up = s === 5 || s === 6 || s === 7;
  return out;
}

// pointer capture keeps a finger's events coming to its control if it slides off; it can throw, never let it block input
const capture = (el, id) => { try { el.setPointerCapture(id); } catch { /* not capturable: fine */ } };

export function setupTouch(doc, input) {
  const root = doc.createElement("div"); root.id = "touch"; root.hidden = true;
  const stickZone = doc.createElement("div"); stickZone.className = "stick-zone";
  const base = doc.createElement("div"); base.className = "stick-base"; base.hidden = true;
  const knob = doc.createElement("div"); knob.className = "stick-knob"; base.appendChild(knob);
  stickZone.appendChild(base);
  root.appendChild(stickZone);
  const btn = (cls, label, action) => {
    const b = doc.createElement("div"); b.className = "tbtn " + cls; b.textContent = label;
    b.addEventListener("pointerdown", (e) => { e.preventDefault(); b.classList.add("on"); input.virtual(action, true); capture(b, e.pointerId); });
    const up = (e) => { e.preventDefault(); b.classList.remove("on"); input.virtual(action, false); };
    b.addEventListener("pointerup", up); b.addEventListener("pointercancel", up); b.addEventListener("lostpointercapture", up);
    root.appendChild(b);
  };
  btn("attack", "HIT", "attack");
  btn("jump", "JUMP", "jump");
  btn("special", "ICE", "special");
  btn("pause", "II", "pause");
  btn("mute", "SND", "mute");
  doc.body.appendChild(root);

  // floating stick: it appears where the thumb lands on the left half
  let id = null, ox = 0, oy = 0, held = {};
  const R = () => base.offsetWidth / 2 || 40;
  const set = (o) => { for (const k of ["left", "right", "up", "down"]) if (!!o[k] !== !!held[k]) input.virtual(k, !!o[k]); held = o; };
  stickZone.addEventListener("pointerdown", (e) => {
    if (id !== null) return;
    e.preventDefault(); id = e.pointerId; capture(stickZone, id);
    ox = e.clientX; oy = e.clientY; base.hidden = false;
    base.style.left = ox + "px"; base.style.top = oy + "px"; knob.style.transform = "translate(-50%, -50%)";
  });
  stickZone.addEventListener("pointermove", (e) => {
    if (e.pointerId !== id) return;
    const r = R(); let dx = e.clientX - ox, dy = e.clientY - oy; const d = Math.hypot(dx, dy);
    if (d > r) { dx *= r / d; dy *= r / d; }
    knob.style.transform = `translate(calc(-50% + ${dx}px), calc(-50% + ${dy}px))`;
    set(stickToActions(dx, dy, r));
  });
  const end = (e) => { if (e.pointerId !== id) return; id = null; base.hidden = true; set({}); };
  stickZone.addEventListener("pointerup", end); stickZone.addEventListener("pointercancel", end);

  const show = () => { root.hidden = false; doc.body.classList.add("touching"); };
  if (globalThis.matchMedia?.("(pointer: coarse)").matches || new URLSearchParams(globalThis.location?.search).has("touch")) show();
  doc.addEventListener("pointerdown", (e) => { if (e.pointerType === "touch") show(); }, { capture: true });
  return root;
}

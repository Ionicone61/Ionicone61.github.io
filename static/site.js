// Ionicone61's Lab: menu toggle, copy buttons, and the cyan digital rain (same idea as the Homepage dashboard).
(() => {
  const btn = document.querySelector(".menu"), nav = document.getElementById("nav");
  if (btn) btn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
  document.querySelectorAll(".code .copy").forEach((b) => b.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(b.parentElement.querySelector("code").innerText); b.textContent = "copied"; }
    catch { b.textContent = "select + copy"; }
    setTimeout(() => (b.textContent = "copy"), 1600);
  }));

  const c = document.getElementById("rain");
  if (!c || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const x = c.getContext("2d");
  const glyphs = "01アイウエオカキクケコサシスセソ<>/{}[]#$%".split("");
  let cols, drops, size = 16;
  const resize = () => {
    c.width = innerWidth; c.height = innerHeight;
    cols = Math.ceil(c.width / size);
    drops = Array.from({ length: cols }, () => Math.random() * -60);
  };
  resize(); addEventListener("resize", resize);
  let last = 0;
  const tick = (t) => {
    requestAnimationFrame(tick);
    if (t - last < 70 || document.hidden) return;
    last = t;
    x.fillStyle = "rgba(2, 12, 18, 0.16)";
    x.fillRect(0, 0, c.width, c.height);
    x.font = size + "px monospace";
    for (let i = 0; i < cols; i++) {
      if (Math.random() > 0.55) continue;        // sparse: it's a backdrop, not the show
      const y = drops[i] * size;
      x.fillStyle = Math.random() > 0.96 ? "#ffffff" : "rgba(0, 216, 255, 0.55)";
      x.fillText(glyphs[(Math.random() * glyphs.length) | 0], i * size, y);
      drops[i] = y > c.height && Math.random() > 0.975 ? 0 : drops[i] + 1;
    }
  };
  requestAnimationFrame(tick);
})();

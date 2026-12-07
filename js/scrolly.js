import { qs, qsa } from "./dom.js";
import { onFrame, clamp, reduced } from "./engine.js";

/* Paralaks ringan di hero lewat properti CSS "translate" (terpisah dari "transform" milik reveal). */
export function initParallax() {
  if (reduced()) return;
  const items = qsa("[data-parallax]").map((el) => ({ el, speed: parseFloat(el.dataset.parallax) || 0 }));
  onFrame((y, vh) => {
    if (y > vh * 1.3) return;
    for (const it of items) it.el.style.setProperty("--py", (y * it.speed).toFixed(1) + "px");
  });
}

/* Linimasa studi kasus: garis terisi dan titik menyala saat halaman terlihat. */
export function initTimeline() {
  const tl = qs("[data-timeline]");
  if (!tl) return;
  const items = [...tl.children];
  if (reduced()) { tl.style.setProperty("--tp", "1"); items.forEach((i) => i.classList.add("is-reached")); return; }
  onFrame((y, vh) => {
    const r = tl.getBoundingClientRect();
    if (r.bottom < -100 || r.top > vh + 100) return;
    const line = vh * 0.78;
    tl.style.setProperty("--tp", clamp((line - r.top) / r.height).toFixed(3));
    items.forEach((it) => it.classList.toggle("is-reached", it.getBoundingClientRect().top < line));
  });
}

/* Tabel manfaat, tantangan, solusi: baris menyala bergantian saat halaman terlihat. */
export function initTrio() {
  const root = qs("[data-trio]");
  if (!root || reduced()) return;
  const rows = [0, 1, 2].map((i) => qsa(`[data-row="${i}"]`, root));
  let timer = 0, k = 0;
  const tick = () => { rows.forEach((r, i) => r.forEach((c) => c.classList.toggle("is-hot", i === k))); k = (k + 1) % rows.length; };
  new IntersectionObserver(([e]) => {
    clearInterval(timer);
    if (e.isIntersecting) { tick(); timer = setInterval(tick, 2600); }
    else rows.flat().forEach((c) => c.classList.remove("is-hot"));
  }, { threshold: 0.5 }).observe(root);
}

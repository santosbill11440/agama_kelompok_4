import { qsa } from "./dom.js";
import { reduced, clamp } from "./engine.js";

// Medan bintang emas di canvas. Hanya beranimasi saat terlihat, dan digambar statis bila gerak dikurangi.
const PALETTE = ["#E5C673", "#F4F1EE", "#E9C9C5", "#C99A2E"];

export function initStarfields() {
  qsa("[data-starfield]").forEach((canvas) => {
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let w = 0, h = 0, stars = [], raf = 0;

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (const s of stars) {
        const twinkle = reduced() ? 1 : 0.62 + 0.38 * Math.sin((t / 1000) * s.speed + s.phase);
        ctx.globalAlpha = s.alpha * twinkle;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };
    const loop = (t) => { draw(t); raf = requestAnimationFrame(loop); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width; h = r.height;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = clamp(Math.round((w * h) / 9000), 50, 280);
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w, y: Math.random() * h * 0.88,
        r: Math.random() * 1.3 + 0.3, alpha: Math.random() * 0.55 + 0.35,
        phase: Math.random() * Math.PI * 2, speed: Math.random() * 1.6 + 0.4,
        color: PALETTE[(Math.random() * PALETTE.length) | 0],
      }));
      draw(0);
    };

    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(canvas); else resize();
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !reduced() && !document.hidden) { if (!raf) raf = requestAnimationFrame(loop); }
        else stop();
      }, { threshold: 0 }).observe(canvas);
    }
    document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
  });
}

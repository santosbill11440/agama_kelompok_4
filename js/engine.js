// Satu pendengar scroll untuk semua animasi yang terikat posisi gulir.
// Setiap tugas dipanggil sekali per frame lewat requestAnimationFrame.
const tasks = new Set();
let queued = false;

const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
export const reduced = () => motionQuery.matches;
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

function run() {
  queued = false;
  const y = window.scrollY;
  const vh = window.innerHeight;
  tasks.forEach((fn) => fn(y, vh));
}
export function requestFrame() {
  if (!queued) { queued = true; requestAnimationFrame(run); }
}
export function onFrame(fn) {
  tasks.add(fn);
  requestFrame();
  return () => tasks.delete(fn);
}
window.addEventListener("scroll", requestFrame, { passive: true });
window.addEventListener("resize", requestFrame);

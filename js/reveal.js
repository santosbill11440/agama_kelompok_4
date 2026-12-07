import { qsa } from "./dom.js";
import { reduced } from "./engine.js";

// Elemen [data-reveal] masuk saat terlihat. Jeda antaritem diatur lewat --i (dari data-i).
export function initReveal() {
  const items = qsa("[data-reveal]");
  items.forEach((el) => { if (el.dataset.i) el.style.setProperty("--i", el.dataset.i); });

  if (reduced() || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in", "is-done"));
    return;
  }
  const finish = (el) => {
    let done = false;
    const mark = () => { if (!done) { done = true; el.classList.add("is-done"); } };
    el.addEventListener("transitionend", (e) => { if (e.propertyName === "opacity") mark(); }, { once: true });
    setTimeout(mark, 2000);
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add("is-in");
      finish(e.target);
      io.unobserve(e.target);
    }
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  items.forEach((el) => io.observe(el));
}

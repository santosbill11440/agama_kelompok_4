import { qsa } from "./dom.js";

/* Transliterasi ayat: dibuka dan ditutup dengan tinggi beranimasi */
export function initTranslit() {
  qsa(".translit").forEach((root) => {
    const btn = root.querySelector(".translit__btn");
    btn.addEventListener("click", () => {
      const open = !root.hasAttribute("data-open");
      root.toggleAttribute("data-open", open);
      btn.setAttribute("aria-expanded", String(open));
    });
  });
}

import { qs, qsa } from "./dom.js";

// Menu ponsel dan penanda bagian aktif. Bagian aktif mengikuti halaman yang sedang tampil (event "pagechange" dari pager.js).
export function initNav() {
  const menu = qs("[data-menu]");
  const toggle = qs("[data-menu-toggle]");
  const label = toggle?.querySelector(".sr-only");
  const links = qsa("[data-group-link]");

  const setOpen = (open) => {
    if (!menu || !toggle) return;
    menu.toggleAttribute("data-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    if (label) label.textContent = open ? "Tutup menu" : "Buka menu";
  };
  toggle?.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  menu?.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle?.getAttribute("aria-expanded") === "true") { setOpen(false); toggle.focus(); }
  });

  document.addEventListener("pagechange", (e) => {
    const group = e.detail.group;
    links.forEach((a) => {
      if (a.dataset.groupLink === group) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
  });
}

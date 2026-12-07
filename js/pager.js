import { qs, qsa } from "./dom.js";
import { reduced, onFrame } from "./engine.js";

/*
  Navigasi halaman lewat keyboard, tanpa tombol di layar:
    Panah bawah / Page Down  -> halaman berikutnya
    Panah atas  / Page Up    -> halaman sebelumnya
    Home / End               -> halaman pertama / terakhir
    F                        -> masuk atau keluar layar penuh
  Halaman yang lebih tinggi dari layar digulir per layar dulu, baru pindah halaman.
  Tombol diabaikan saat mengetik di kolom isian atau bila ada tombol pengubah (Ctrl, Alt, Cmd).
*/
export function initPager() {
  const pages = qsa("[data-page]");
  if (!pages.length) return;
  const count = qs("[data-pager-count]");
  const bar = qs(".pager__bar span");
  const title = qs("[data-pager-title]");
  const hint = qs("[data-hint]");
  const root = document.documentElement;
  const pad = (n) => String(n).padStart(2, "0");
  let current = -1;
  let locked = false;

  const topOf = (p) => p.getBoundingClientRect().top + window.scrollY;
  const indexAt = () => {
    const probe = window.scrollY + window.innerHeight * 0.35;
    let idx = 0;
    for (let i = 0; i < pages.length; i++) if (topOf(pages[i]) <= probe) idx = i;
    return idx;
  };

  function update() {
    const i = indexAt();
    if (i === current) return;
    current = i;
    const page = pages[i];
    if (count) count.textContent = `${pad(i + 1)} / ${pad(pages.length)}`;
    if (bar) bar.parentElement.style.setProperty("--pp", String((i + 1) / pages.length));
    if (title) title.textContent = page.dataset.title || "";
    document.dispatchEvent(new CustomEvent("pagechange", { detail: { index: i, group: page.dataset.group, page } }));
  }
  onFrame(update);

  function scrollToY(y) {
    locked = true;
    window.scrollTo({ top: Math.max(0, Math.round(y)), behavior: reduced() ? "auto" : "smooth" });
    setTimeout(() => { locked = false; }, reduced() ? 60 : 750);
  }

  function go(dir) {
    if (locked) return;
    const vh = window.innerHeight;
    const i = indexAt();
    const r = pages[i].getBoundingClientRect();
    if (dir > 0) {
      const below = r.bottom - vh;
      if (below > 40) { scrollToY(window.scrollY + Math.min(vh * 0.85, below)); return; }
      if (i < pages.length - 1) scrollToY(topOf(pages[i + 1]));
    } else {
      const above = -r.top;
      if (above > 40) { scrollToY(window.scrollY - Math.min(vh * 0.85, above)); return; }
      if (i > 0) {
        const prev = pages[i - 1];
        const tall = prev.offsetHeight > vh * 1.05;
        scrollToY(tall ? topOf(prev) + prev.offsetHeight - vh : topOf(prev));
      }
    }
  }

  function toggleFullscreen() {
    const active = document.fullscreenElement || document.webkitFullscreenElement;
    if (active) { (document.exitFullscreen || document.webkitExitFullscreen)?.call(document); return; }
    const request = root.requestFullscreen || root.webkitRequestFullscreen;
    const result = request?.call(root);
    result?.catch?.(() => {});
  }
  document.addEventListener("fullscreenchange", () => root.classList.toggle("is-fullscreen", !!document.fullscreenElement));

  const typing = (t) => t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  document.addEventListener("keydown", (e) => {
    if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || typing(e.target)) return;
    const k = e.key;
    if (k === "f" || k === "F") {
      if (e.repeat) return;
      e.preventDefault(); hideHint(); toggleFullscreen(); return;
    }
    if (k === "Home") { e.preventDefault(); hideHint(); if (!locked) scrollToY(0); return; }
    if (k === "End") { e.preventDefault(); hideHint(); if (!locked) scrollToY(topOf(pages[pages.length - 1])); return; }
    const dir = k === "ArrowDown" || k === "PageDown" ? 1 : k === "ArrowUp" || k === "PageUp" ? -1 : 0;
    if (!dir) return;
    e.preventDefault();
    hideHint();
    go(dir);
  });

  // Petunjuk singkat di awal. Ini bukan tombol, hanya keterangan yang hilang sendiri.
  let hintTimer = 0;
  function hideHint() {
    if (!hint || hint.hidden) return;
    clearTimeout(hintTimer);
    hint.classList.add("is-leaving");
    setTimeout(() => { hint.hidden = true; }, 700);
  }
  if (hint && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    setTimeout(() => { hint.hidden = false; hintTimer = setTimeout(hideHint, 7000); }, 900);
  }
}

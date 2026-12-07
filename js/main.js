import { initReveal } from "./reveal.js";
import { initPager } from "./pager.js";
import { initNav } from "./nav.js";
import { initStarfields } from "./starfield.js";
import { initParallax, initTimeline, initTrio } from "./scrolly.js";
import { initTranslit } from "./widgets.js";

// Setiap modul berdiri sendiri: bila satu gagal, yang lain tetap jalan.
const modules = [initReveal, initPager, initNav, initStarfields, initParallax, initTimeline, initTrio, initTranslit];
for (const init of modules) {
  try { init(); } catch (err) { console.error(`[${init.name}]`, err); }
}

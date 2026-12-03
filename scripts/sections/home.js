// Home and services sections: the hover list, the statement, table rows.
import { gsap, SplitText } from "../core/gsap.js";
import { $, fine, reduced } from "../core/env.js";
import { batchReveal } from "../core/reveal.js";
import { gl } from "../core/gl.js";

// the signature interaction: hovering a service name gathers the ink into its shape beside the cursor
export function serviceHover(scope) {
  const rows = $("[data-shape]", scope);
  if (!rows.length) return;
  batchReveal(rows.map((r) => r.querySelector(".svc-name")), { y: 80, stagger: 0.08 });
  // touch screens have no hover: each row summons its shape while it crosses the middle of the screen
  if (!fine) {
    rows.forEach((row) => {
      row.dataset.gl = row.dataset.shape;
      row.dataset.glDim = "0.8";
    });
    return;
  }
  const off = [];
  let leaveTimer = 0;
  rows.forEach((row) => {
    const enter = () => {
      clearTimeout(leaveTimer);
      gl.focus(row.dataset.shape);
    };
    // a short grace period lets the pointer travel between rows without dropping the shape
    const leave = () => {
      leaveTimer = setTimeout(() => gl.blur(), 160);
    };
    row.addEventListener("pointerenter", enter);
    row.addEventListener("pointerleave", leave);
    row.addEventListener("focus", enter);
    row.addEventListener("blur", leave);
    off.push(() => {
      row.removeEventListener("pointerenter", enter);
      row.removeEventListener("pointerleave", leave);
      row.removeEventListener("focus", enter);
      row.removeEventListener("blur", leave);
    });
  });
  return () => {
    clearTimeout(leaveTimer);
    gl.blur();
    off.forEach((fn) => fn());
  };
}

// the statement is readable at once (its words used to start at half opacity and ink in on scroll);
// only the smaller blocks below it slide in as they arrive
export function statement(scope) {
  batchReveal($(".statement-copy p, .link-list li, .pillars li", scope), { y: 30, stagger: 0.08 });
}

// table rows (process, FAQ, posts, service blocks) slide up one after another
export function rows(scope) {
  batchReveal($(".row, .faq-list details, .post-row, .svc-block > *", scope), { y: 40, stagger: 0.06, start: "top 92%" });
}

// hero carousel: a swipeable row of founder photos. Auto-advances, pauses on hover/focus and when off screen or the tab is hidden
export function heroReel(scope) {
  const root = scope.querySelector(".hero-reel");
  if (!root) return;
  const slides = $(".reel-slide", root);
  const dots = $(".reel-dots i", root);
  const tag = root.querySelector(".reel-tag");
  const line = root.querySelector(".reel-line");
  let cur = 0;
  let timer = 0;
  let paused = false;
  let visible = true;

  let busy = 0;
  const track = root.querySelector(".reel-stage");
  const at = (n) => slides[n].offsetLeft - slides[0].offsetLeft;
  const paint = (n) => {
    cur = n;
    dots.forEach((d, k) => (d.dataset.on = k === n ? "true" : "false"));
    tag.textContent = slides[n].dataset.tag;
    line.textContent = slides[n].dataset.line;
  };
  const show = (n) => {
    const next = (n + slides.length) % slides.length;
    busy = Date.now() + 900; // the scroll listener leaves the caption alone while we animate
    track.scrollTo({ left: at(next), behavior: reduced ? "auto" : "smooth" });
    paint(next);
    // the photo after it is fetched ahead of its turn
    slides[(next + 1) % slides.length].querySelector("img")?.setAttribute("loading", "eager");
  };
  // swiping or dragging the row moves the caption too
  let settle = 0;
  const onScroll = () => {
    clearTimeout(settle);
    if (Date.now() < busy) return;
    settle = setTimeout(() => {
      const n = slides.reduce((best, _s, k) => (Math.abs(at(k) - track.scrollLeft) < Math.abs(at(best) - track.scrollLeft) ? k : best), 0);
      if (n !== cur) paint(n);
    }, 120);
  };
  track.addEventListener("scroll", onScroll, { passive: true });
  const stop = () => clearInterval(timer);
  const play = () => {
    stop();
    if (!reduced && !paused && visible && !document.hidden) timer = setInterval(() => show(cur + 1), 5500);
  };
  const onClick = (e) => {
    const b = e.target.closest("[data-reel]");
    if (!b) return;
    show(cur + (b.dataset.reel === "next" ? 1 : -1));
    play();
  };
  const hold = () => ((paused = true), stop());
  const release = () => ((paused = false), play());
  const onVis = () => play();
  root.addEventListener("click", onClick);
  root.addEventListener("pointerenter", hold);
  root.addEventListener("pointerleave", release);
  root.addEventListener("focusin", hold);
  root.addEventListener("focusout", release);
  document.addEventListener("visibilitychange", onVis);
  const io = new IntersectionObserver(([en]) => ((visible = en.isIntersecting), play()));
  io.observe(root);
  play();
  return () => {
    stop();
    io.disconnect();
    clearTimeout(settle);
    track.removeEventListener("scroll", onScroll);
    root.removeEventListener("click", onClick);
    root.removeEventListener("pointerenter", hold);
    root.removeEventListener("pointerleave", release);
    root.removeEventListener("focusin", hold);
    root.removeEventListener("focusout", release);
    document.removeEventListener("visibilitychange", onVis);
  };
}

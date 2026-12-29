/* Scroll reveal with Intersection Observer. CSS does the movement. */
(() => {
  "use strict";
  const items = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) {
    items.forEach(el => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("in");
    io.unobserve(entry.target);
  }), { threshold: 0.12 });
  items.forEach(el => io.observe(el));
})();

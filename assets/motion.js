/* A single restrained entrance per section; no timers, loops or tracking. */
(() => {
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const items = document.querySelectorAll('.project-heading, .product-card, .post-row, .about');
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting || entry.intersectionRatio < 0.35) continue;
      entry.target.classList.add('motion-revealed');
      observer.unobserve(entry.target);
    }
  }, { threshold: 0.35 });
  items.forEach(item => observer.observe(item));
})();

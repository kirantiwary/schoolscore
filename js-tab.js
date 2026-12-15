document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('.ss-embed-wrapper');
  if (!root) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const countUp = (el) => {
    if (reduce) return;
    const to = parseFloat(el.dataset.to), t0 = performance.now();
    (function tick(now) {
      const p = Math.min((now - t0) / 1100, 1);
      el.textContent = (to * (1 - Math.pow(1 - p, 3))).toFixed(1);
      if (p < 1) requestAnimationFrame(tick);
    })(t0);
  };
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add('is-visible');
    e.target.querySelectorAll('.ss-count').forEach(countUp);
    io.unobserve(e.target);
  }), { threshold: 0.1 });
  root.querySelectorAll('.ss-fade').forEach((el) => io.observe(el));
  const top = root.querySelector('#ss-top');
  if (top) top.addEventListener('click', () => scrollTo({ top: root.offsetTop, behavior: reduce ? 'auto' : 'smooth' }));
});

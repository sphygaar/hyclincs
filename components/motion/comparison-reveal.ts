/** Reveal each row as it reaches the viewport, with no scroll interception. */
export function attachComparisonReveal(root: Element, options: { waitForScroll?: boolean } = {}) {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const steps = Array.from(root.querySelectorAll('[data-comparison-step]'));
  if (motion.matches || !steps.length || !('IntersectionObserver' in window)) {
    return () => {};
  }

  let observer: IntersectionObserver | undefined;
  const start = () => {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute('data-visible', '');
        observer?.unobserve(entry.target);
      }
    }, { rootMargin: '0px 0px -4% 0px' });
    steps.forEach((step) => observer?.observe(step));
  };
  const stop = () => {
    window.removeEventListener('scroll', start);
    observer?.disconnect();
    root.removeAttribute('data-motion');
    steps.forEach((step) => step.removeAttribute('data-visible'));
  };
  const updateMotion = () => {
    if (motion.matches) stop();
  };

  root.setAttribute('data-motion', '');
  if (options.waitForScroll && window.scrollY === 0) {
    window.addEventListener('scroll', start, { once: true, passive: true });
  } else {
    start();
  }
  motion.addEventListener('change', updateMotion);
  return () => {
    stop();
    motion.removeEventListener('change', updateMotion);
  };
}

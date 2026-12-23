const clamp = (n: number) => Math.min(1, Math.max(0, n));
const smooth = (n: number) => n * n * (3 - 2 * n);

export type WhyScrollState = { photoScale: number; pointer: number; showPointer: boolean };

export function connectWhyScroll(section: HTMLElement, render: (state: WhyScrollState | null) => void) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0;

  function update() {
    frame = 0;
    if (reduced.matches) {
      render(null);
      return;
    }
    const box = section.getBoundingClientRect();
    const viewport = window.innerHeight;
    // Starts from the first step once the section is mostly on screen
    // (top at 30% of the viewport) and finishes after ~70% of a viewport of scrolling.
    const progress = clamp((viewport * .3 - box.top) / (viewport * .7));
    const reveal = smooth(clamp(progress / .5));
    render({
      photoScale: .91 + .09 * reveal,
      pointer: progress,
      showPointer: box.bottom > 0 && box.top < viewport,
    });
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
  observer?.observe(section);
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  reduced.addEventListener('change', schedule);
  update();
  return () => {
    observer?.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', schedule);
    reduced.removeEventListener('change', schedule);
    cancelAnimationFrame(frame);
    render(null);
  };
}

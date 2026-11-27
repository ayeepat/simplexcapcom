/**
 * Single handle on the page scroller. Lenis when motion is on, the native
 * window otherwise — callers never need to know which.
 */
export const scroller = {
  /** @type {import('lenis').default | null} */
  lenis: null,

  to(target, opts = {}) {
    if (this.lenis) {
      this.lenis.scrollTo(target, { duration: 1.6, easing: easeInOutExpo, ...opts });
      return;
    }
    let top = 0;
    if (typeof target === 'number') {
      top = target;
    } else {
      const el = typeof target === 'string' ? document.querySelector(target) : target;
      if (!el) return;
      top = el.getBoundingClientRect().top + window.scrollY + (opts.offset || 0);
    }
    window.scrollTo({ top, behavior: opts.immediate ? 'instant' : 'smooth' });
  },

  /** Jump to the top with no animation (used under the transition curtain). */
  reset() {
    if (this.lenis) this.lenis.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
  },

  stop() {
    if (this.lenis) this.lenis.stop();
    else document.documentElement.style.overflow = 'hidden';
  },

  start() {
    if (this.lenis) this.lenis.start();
    else document.documentElement.style.overflow = '';
  },
};

function easeInOutExpo(t) {
  if (t === 0 || t === 1) return t;
  return t < 0.5 ? Math.pow(2, 20 * t - 10) / 2 : (2 - Math.pow(2, -20 * t + 10)) / 2;
}

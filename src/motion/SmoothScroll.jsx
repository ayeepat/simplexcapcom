import { useEffect } from 'react';
import Lenis from 'lenis';
import { gsap, ScrollTrigger } from './gsap';
import { scroller } from './scroller';
import { prefersReducedMotion } from './env';

/**
 * Smooth scrolling, engineered to stay in lockstep with every animation:
 * Lenis runs inside GSAP's ticker, so scroll position, scroll-linked
 * timelines and WebGL all advance in the same requestAnimationFrame — no
 * second loop, no one-frame drift between the page and what's pinned to it.
 */
export default function SmoothScroll() {
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (prefersReducedMotion()) return undefined;

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.4,
      autoRaf: false,
    });

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    scroller.lenis = lenis;
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      scroller.lenis = null;
    };
  }, []);

  return null;
}

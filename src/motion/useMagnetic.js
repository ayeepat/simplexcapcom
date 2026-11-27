import { useEffect } from 'react';
import { gsap } from './gsap';
import { hasFinePointer, prefersReducedMotion } from './env';

/**
 * Pulls an element a fraction of the way toward the pointer while hovered,
 * and lets an optional inner element travel further for a sense of depth.
 * Mouse/trackpad only — touch devices keep a still, predictable target.
 */
export function useMagnetic(ref, { enabled = true, strength = 0.28, innerRef = null, innerStrength = 0.18 } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!enabled || !el || !hasFinePointer() || prefersReducedMotion()) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.7, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.7, ease: 'power3.out' });
    const inner = innerRef?.current;
    const ixTo = inner ? gsap.quickTo(inner, 'x', { duration: 0.7, ease: 'power3.out' }) : null;
    const iyTo = inner ? gsap.quickTo(inner, 'y', { duration: 0.7, ease: 'power3.out' }) : null;

    const move = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      xTo(dx * strength);
      yTo(dy * strength);
      ixTo?.(dx * innerStrength);
      iyTo?.(dy * innerStrength);
    };
    const leave = () => {
      xTo(0);
      yTo(0);
      ixTo?.(0);
      iyTo?.(0);
    };

    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      gsap.set([el, inner].filter(Boolean), { x: 0, y: 0 });
    };
  }, [ref, innerRef, enabled, strength, innerStrength]);
}

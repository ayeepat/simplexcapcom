import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';

const REELS = 3; // each digit column carries 0–9 three times over

// The last digit spins an extra revolution and lands last, so the number
// settles left to right like a mechanical counter.
const spinsFor = (i, count) => (i === count - 1 ? 2 : 1);

/**
 * Mechanical number display: every digit is a reel that spins up and settles
 * on its value, like a split-flap board on an exchange floor. While spinning
 * each reel is as wide as its widest digit; as it lands it tightens to the
 * natural width of its final digit, so "10x" ends up set like type, not like
 * a spreadsheet. Renders the final value statically for no-JS and reduced
 * motion.
 */
export default function Odometer({ value, prefix = '', suffix = '', className = '', delay = 0, hero = false, start = 'top 88%' }) {
  const ref = useRef(null);
  const { ready, delay: introDelay } = usePageIntro();
  const digits = String(value).split('');
  const total = REELS * 10;

  useGSAP(
    () => {
      const root = ref.current;
      const cols = gsap.utils.toArray(root.querySelectorAll('[data-col]'));

      // Measure each final digit at its natural (proportional) width, and
      // each reel at its spinning (widest-digit) width — in em, so both
      // survive fluid font-size changes.
      const measure = () => {
        const probe = document.createElement('span');
        probe.style.cssText = 'position:absolute;visibility:hidden;white-space:pre;font:inherit;letter-spacing:inherit;';
        root.appendChild(probe);
        const fontSize = parseFloat(getComputedStyle(root).fontSize) || 16;
        const result = cols.map((col) => {
          probe.textContent = col.dataset.col;
          return { final: probe.getBoundingClientRect().width / fontSize, spin: col.getBoundingClientRect().width / fontSize };
        });
        probe.remove();
        return result;
      };

      if (!motionEnabled()) {
        const settle = () => {
          gsap.set(cols, { clearProps: 'width' });
          measure().forEach((w, i) => gsap.set(cols[i], { width: `${w.final}em` }));
        };
        settle();
        document.fonts?.ready.then(settle);
        return;
      }
      if (!ready) return;
      const widths = measure();

      const strips = cols.map((col) => col.querySelector('[data-reel]'));
      const tl = gsap.timeline({
        delay: delay + (hero ? introDelay : 0),
        scrollTrigger: hero ? undefined : { trigger: root, start, once: true },
      });
      strips.forEach((strip, i) => {
        const digit = Number(cols[i].dataset.col);
        const landing = spinsFor(i, strips.length) * 10 + digit;
        const duration = 1.9 + i * 0.22;
        const at = i * 0.07;
        // The static markup parks each reel on its final digit via an inline
        // transform; zero that pixel offset so only yPercent drives the reel.
        tl.fromTo(strip, { y: 0, yPercent: 0 }, { y: 0, yPercent: -(landing / total) * 100, duration, ease: 'reveal' }, at);
        tl.fromTo(
          cols[i],
          { width: `${widths[i].spin}em` },
          { width: `${widths[i].final}em`, duration: 0.9, ease: 'power2.inOut' },
          at + duration * 0.38
        );
      });
      tl.fromTo(
        root.querySelectorAll('[data-affix]'),
        { opacity: 0, y: '0.25em' },
        { opacity: 1, y: 0, duration: 1.2, ease: 'reveal', stagger: 0.1 },
        0.1
      );
    },
    { scope: ref, dependencies: [ready] }
  );

  const cell = 'block h-[1.08em] leading-[1.08em]';

  return (
    <span ref={ref} className={`relative inline-flex items-start ${className}`} aria-label={`${prefix}${value}${suffix}`} role="img">
      {prefix && (
        <span data-affix aria-hidden="true" className={cell}>
          {prefix}
        </span>
      )}
      {digits.map((d, i) => (
        <span key={i} data-col={d} aria-hidden="true" className="relative flex h-[1.08em] items-start justify-center overflow-hidden">
          <span
            data-reel
            className="flex flex-col items-center"
            style={{ transform: `translateY(-${((spinsFor(i, digits.length) * 10 + Number(d)) / total) * 100}%)` }}
          >
            {Array.from({ length: total }, (_, k) => (
              <span key={k} className={cell}>
                {k % 10}
              </span>
            ))}
          </span>
        </span>
      ))}
      {suffix && (
        <span data-affix aria-hidden="true" className={cell}>
          {suffix}
        </span>
      )}
    </span>
  );
}

import React, { forwardRef, useImperativeHandle, useRef } from 'react';
import { gsap } from './gsap';
import { MARK_VIEWBOX, FACE_NAMES, facePath } from '@/brand/mark';

// Curtain silhouettes in a 0–100 box (stretched to the viewport). Every shape
// shares one command structure so GSAP can interpolate the numbers directly;
// the leading edge bows as it travels.
const SHAPES = {
  coverStart: 'M 0 100 V 100 Q 50 100 100 100 V 100 z',
  coverMid: 'M 0 100 V 56 Q 50 4 100 56 V 100 z',
  coverEnd: 'M 0 100 V 0 Q 50 0 100 0 V 100 z',
  revealStart: 'M 0 0 V 100 Q 50 100 100 100 V 0 z',
  revealMid: 'M 0 0 V 44 Q 50 96 100 44 V 0 z',
  revealEnd: 'M 0 0 V 0 Q 50 0 100 0 V 0 z',
};

const TIFFANY = '#81D8D0';
const INK = '#0D1012';

const finished = (tl) => new Promise((resolve) => tl.eventCallback('onComplete', () => resolve()));

/**
 * One quick sweep between pages — a tiffany edge leading an ink wave up the
 * screen and out through the top — plus the first-visit preloader. No
 * captions, no hold: the whole pass takes well under a second.
 */
const Curtain = forwardRef(function Curtain({ preloading }, ref) {
  const root = useRef(null);
  const accent = useRef(null);
  const ink = useRef(null);
  const markBox = useRef(null);
  const strokes = useRef(null);
  const fills = useRef(null);
  const wordmark = useRef(null);
  const active = useRef(null);

  useImperativeHandle(
    ref,
    () => ({
      /** Draw the mark; resolves once drawn and `waitFor` has settled. */
      preload({ waitFor }) {
        document.getElementById('boot')?.remove();
        const paths = strokes.current.querySelectorAll('path');
        const tl = gsap.timeline();
        tl.fromTo(paths, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: 0.85, ease: 'simplex', stagger: 0.08 }, 0.05);
        tl.to(fills.current, { opacity: 1, duration: 0.35, ease: 'drift' }, 0.7);
        tl.to(paths, { opacity: 0, duration: 0.3, ease: 'drift' }, 0.85);
        tl.fromTo(wordmark.current, { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: 'reveal' }, 0.2);
        active.current = tl;
        return Promise.all([finished(tl), waitFor]);
      },

      /** Lift the preloader; the mark flies to `target` if the page offers one. */
      exitPreloader({ target, onReveal }) {
        const tl = gsap.timeline();
        const rect = target?.getRect?.();
        tl.to(wordmark.current, { yPercent: -115, duration: 0.45, ease: 'power3.in' }, 0);
        if (rect && rect.width > 0) {
          const from = markBox.current.getBoundingClientRect();
          tl.to(
            markBox.current,
            {
              x: rect.left + rect.width / 2 - (from.left + from.width / 2),
              y: rect.top + rect.height / 2 - (from.top + from.height / 2),
              scale: rect.width / from.width,
              duration: 0.85,
              ease: 'simplex',
            },
            0.05
          );
          tl.add(() => target.land(), '>-0.02');
          tl.to(markBox.current, { opacity: 0, duration: 0.15, ease: 'none' }, '>');
        } else {
          tl.to(markBox.current, { scale: 0.8, opacity: 0, duration: 0.45, ease: 'power3.in' }, 0.05);
        }
        tl.add(() => onReveal?.(), 0.25);
        tl.set([ink.current, accent.current], { attr: { d: SHAPES.revealStart } }, 0);
        tl.to(ink.current, { attr: { d: SHAPES.revealMid }, duration: 0.3, ease: 'power2.in' }, 0.25).to(
          ink.current,
          { attr: { d: SHAPES.revealEnd }, duration: 0.25, ease: 'power2.out' },
          '>'
        );
        tl.to(accent.current, { attr: { d: SHAPES.revealMid }, duration: 0.3, ease: 'power2.in' }, 0.31).to(
          accent.current,
          { attr: { d: SHAPES.revealEnd }, duration: 0.25, ease: 'power2.out' },
          '>'
        );
        tl.set(root.current, { pointerEvents: 'none' });
        active.current = tl;
        return finished(tl);
      },

      /** Sweep up over the page; resolves the moment the screen is covered. */
      cover() {
        active.current?.kill();
        const tl = gsap.timeline();
        tl.set(root.current, { pointerEvents: 'auto' });
        tl.set([accent.current, ink.current], { attr: { d: SHAPES.coverStart } });
        tl.to(accent.current, { attr: { d: SHAPES.coverMid }, duration: 0.2, ease: 'power2.in' }, 0).to(
          accent.current,
          { attr: { d: SHAPES.coverEnd }, duration: 0.14, ease: 'power1.out' },
          '>'
        );
        tl.to(ink.current, { attr: { d: SHAPES.coverMid }, duration: 0.2, ease: 'power2.in' }, 0.05).to(
          ink.current,
          { attr: { d: SHAPES.coverEnd }, duration: 0.14, ease: 'power1.out' },
          '>'
        );
        active.current = tl;
        return finished(tl);
      },

      /** Continue the sweep out through the top, revealing the new page. */
      uncover() {
        active.current?.kill();
        const tl = gsap.timeline();
        tl.set([accent.current, ink.current], { attr: { d: SHAPES.revealStart } });
        tl.to(ink.current, { attr: { d: SHAPES.revealMid }, duration: 0.24, ease: 'power2.in' }, 0).to(
          ink.current,
          { attr: { d: SHAPES.revealEnd }, duration: 0.2, ease: 'power2.out' },
          '>'
        );
        tl.to(accent.current, { attr: { d: SHAPES.revealMid }, duration: 0.24, ease: 'power2.in' }, 0.05).to(
          accent.current,
          { attr: { d: SHAPES.revealEnd }, duration: 0.2, ease: 'power2.out' },
          '>'
        );
        tl.set(root.current, { pointerEvents: 'none' });
        active.current = tl;
        return finished(tl);
      },

      /** Emergency exit: clear the screen immediately. */
      clear() {
        active.current?.kill();
        gsap.set([accent.current, ink.current], { attr: { d: SHAPES.coverStart } });
        gsap.set(root.current, { pointerEvents: 'none' });
      },
    }),
    []
  );

  const initial = preloading ? SHAPES.revealStart : SHAPES.coverStart;

  return (
    <div
      ref={root}
      data-curtain
      className="fixed inset-0 z-[100]"
      style={{ pointerEvents: preloading ? 'auto' : 'none' }}
      aria-hidden="true"
    >
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path ref={accent} fill={TIFFANY} d={initial} />
        <path ref={ink} fill={INK} d={initial} />
      </svg>

      {preloading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div ref={markBox} className="w-[76px] sm:w-[92px]">
            <svg viewBox={MARK_VIEWBOX} className="block w-full overflow-visible">
              <g ref={strokes} fill="none" stroke={TIFFANY} strokeWidth="1.1" strokeLinejoin="round">
                {FACE_NAMES.map((name) => (
                  <path key={name} d={facePath(name)} />
                ))}
              </g>
              <g ref={fills} fill={TIFFANY} opacity="0">
                {FACE_NAMES.map((name) => (
                  <path key={name} d={facePath(name)} fillRule="evenodd" />
                ))}
              </g>
            </svg>
          </div>
          <div className="mt-8 overflow-hidden pb-[0.1em]">
            <div ref={wordmark} className="font-display text-[1.4rem] font-medium tracking-tight text-paper sm:text-[1.55rem]">
              Simplex Capital
            </div>
          </div>
        </div>
      )}
    </div>
  );
});

export default Curtain;

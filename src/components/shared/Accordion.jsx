import React, { useId, useRef, useState } from 'react';
import { gsap, useGSAP } from '@/motion/gsap';
import { prefersReducedMotion } from '@/motion/env';

/**
 * Single-open accordion. Panels open to their natural height on a measured
 * in-out curve while the copy inside rises a few pixels. Keyboard and
 * screen-reader accessible (button + region pattern).
 */
export default function Accordion({ items, defaultOpen = null }) {
  const [open, setOpen] = useState(defaultOpen);
  const root = useRef(null);
  const baseId = useId();

  useGSAP(
    () => {
      const reduce = prefersReducedMotion();
      root.current.querySelectorAll('[data-acc-panel]').forEach((panel, i) => {
        const isOpen = i === open;
        gsap.to(panel, { height: isOpen ? 'auto' : 0, duration: reduce ? 0 : 0.75, ease: 'simplex', overwrite: 'auto' });
        gsap.to(panel.firstElementChild, {
          y: isOpen ? 0 : 12,
          opacity: isOpen ? 1 : 0,
          duration: reduce ? 0 : isOpen ? 0.8 : 0.3,
          delay: isOpen && !reduce ? 0.12 : 0,
          ease: isOpen ? 'reveal' : 'power2.in',
          overwrite: 'auto',
        });
      });
    },
    { scope: root, dependencies: [open] }
  );

  return (
    <div ref={root} className="border-t border-ink-900/10">
      {items.map((item, i) => {
        const isOpen = i === open;
        const buttonId = `${baseId}-b${i}`;
        const panelId = `${baseId}-p${i}`;
        return (
          <div key={item.title} className="border-b border-ink-900/10">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center gap-6 py-7 text-left sm:py-8"
              >
                <span
                  className={`flex-1 font-display text-xl leading-snug transition-colors duration-500 sm:text-2xl ${
                    isOpen ? 'text-ink-900' : 'text-ink-700 group-hover:text-ink-900'
                  }`}
                >
                  {item.title}
                </span>
                <span
                  aria-hidden="true"
                  className={`relative flex h-10 w-10 flex-shrink-0 items-center justify-center transition-colors duration-500 ${
                    isOpen
                      ? 'bg-ink-900 text-paper'
                      : 'text-ink-900 shadow-[inset_0_0_0_1px_rgba(20,24,27,0.2)] group-hover:bg-ink-900 group-hover:text-paper'
                  }`}
                >
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span
                    className={`absolute h-3.5 w-px bg-current transition-transform duration-500 ease-out-expo ${isOpen ? 'rotate-90 scale-y-0' : ''}`}
                  />
                </span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={buttonId} data-acc-panel className="h-0 overflow-hidden">
              <div className="pb-9 pr-4 opacity-0 sm:pr-20">
                <p className="max-w-2xl text-lg leading-relaxed text-ink-500">{item.desc}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

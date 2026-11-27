import React, { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';
import { scroller } from '@/motion/scroller';

/**
 * Long-form legal reading: a sticky contents rail tracks where you are (and
 * fills with tiffany as you read); each heading jumps there smoothly.
 */
export default function LegalPage({ title, updated, sections }) {
  const root = useRef(null);
  const [active, setActive] = useState(0);
  const { ready } = usePageIntro();

  useGSAP(
    () => {
      if (!ready) return;
      gsap.utils.toArray('[data-legal-section]').forEach((section, i) => {
        ScrollTrigger.create({
          trigger: section,
          start: 'top 40%',
          end: 'bottom 40%',
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      if (!motionEnabled()) return;
      gsap.fromTo(
        '[data-legal-progress]',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '[data-legal-body]', start: 'top 40%', end: 'bottom 40%', scrub: true },
        }
      );
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <div ref={root} className="bg-paper">
      <section className="border-b border-ink-900/10 pb-14 pt-[calc(var(--nav-h)+5rem)] lg:pb-16 lg:pt-[calc(var(--nav-h)+6.5rem)]">
        <div className="container-x">
          <h1 data-split data-hero data-delay="0.05" className="font-display text-display-xl font-medium text-ink-900">
            {title}
          </h1>
          <p data-fade="10" data-hero data-delay="0.3" className="mt-6 text-sm text-ink-400">
            {updated}
          </p>
        </div>
      </section>

      <section className="section-y">
        <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
          <nav aria-label="On this page" className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-[calc(var(--nav-h)+3rem)]">
              <div className="relative pl-6">
                <span aria-hidden="true" className="absolute left-0 top-0 h-full w-px bg-ink-900/10" />
                <span aria-hidden="true" data-legal-progress className="absolute left-0 top-0 h-full w-px origin-top bg-tiffany-700" />
                <ol className="space-y-3">
                  {sections.map((s, i) => (
                    <li key={s.h}>
                      <a
                        href={`#legal-${i}`}
                        onClick={(e) => {
                          e.preventDefault();
                          scroller.to(`#legal-${i}`, { offset: -120 });
                        }}
                        aria-current={active === i ? 'location' : undefined}
                        className={`block text-sm transition-[color,transform] duration-500 ease-out-expo hover:translate-x-1 ${
                          active === i ? 'text-ink-900' : 'text-ink-400 hover:text-ink-700'
                        }`}
                      >
                        {s.h}
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </nav>

          <div data-legal-body className="lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) => (
              <article
                key={s.h}
                id={`legal-${i}`}
                data-legal-section
                className="max-w-2xl border-t border-ink-900/10 py-10 first:border-t-0 first:pt-0"
              >
                <h2 data-split className="font-display text-2xl text-ink-900">
                  {s.h}
                </h2>
                {s.p.map((para, j) => (
                  <p key={j} data-fade data-delay={String(0.08 * (j + 1))} className="mt-4 text-lg leading-relaxed text-ink-500">
                    {para}
                  </p>
                ))}
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

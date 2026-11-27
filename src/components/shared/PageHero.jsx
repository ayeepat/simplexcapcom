import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';

/**
 * Photographic opening for every inner page. Entrance: the photograph
 * settles from a slight zoom while the headline rises. Exit: the photograph
 * sinks slower than the page and the type lifts away. Transform and opacity
 * only — nothing that forces a repaint per frame.
 */
export default function PageHero({ title, description, image, imageAlt = '', compact = false }) {
  const root = useRef(null);
  const { ready } = usePageIntro();

  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return;
      gsap.fromTo('[data-hero-photo]', { scale: 1.08 }, { scale: 1, duration: 2.2, ease: 'reveal' });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      tl.to('[data-hero-media]', { yPercent: 18, ease: 'none' }, 0)
        .to('[data-hero-content]', { yPercent: -16, opacity: 0, ease: 'none' }, 0)
        .to('[data-hero-shade]', { opacity: 0.8, ease: 'none' }, 0);
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <section
      ref={root}
      data-theme="dark"
      className={`relative isolate flex items-end overflow-hidden bg-ink-950 text-paper ${compact ? 'min-h-[58svh]' : 'min-h-[68svh]'}`}
    >
      <div className="absolute inset-0 -z-10">
        <div data-hero-media className="absolute inset-x-0 -top-[6%] h-[112%]">
          <img
            data-hero-photo
            src={image}
            alt={imageAlt}
            className="h-full w-full object-cover"
            // React 18 has no fetchPriority prop; the lowercase attribute passes through.
            // eslint-disable-next-line react/no-unknown-property
            fetchpriority="high"
            decoding="async"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/70 to-ink-950/40" />
        <div data-hero-shade className="absolute inset-0 bg-ink-950 opacity-0" />
      </div>

      <div data-hero-content className="container-x relative pb-14 pt-[calc(var(--nav-h)+5rem)] sm:pb-20">
        <h1 data-split data-hero data-delay="0.08" className="max-w-4xl font-display text-display-xl font-medium text-paper">
          {title}
        </h1>
        {description && (
          <p data-fade data-hero data-delay="0.32" className="mt-6 max-w-2xl text-lg leading-relaxed text-paper/65 sm:text-xl">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}

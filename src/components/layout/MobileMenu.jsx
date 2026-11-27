import React, { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from '@/motion/gsap';
import { scroller } from '@/motion/scroller';
import { prefersReducedMotion } from '@/motion/env';
import TLink from '@/motion/TLink';
import Cta from '@/components/shared/Cta';
import { useLanguage } from '@/lib/LanguageContext';
import { NAV_ITEMS, navLabel } from '@/lib/routes';
import { SITE } from '@/lib/site';

/**
 * Full-screen navigation for small screens. Opens as an ink circle grown
 * from the menu button; links rise in sequence in display type.
 */
export default function MobileMenu({ open, onClose, toggleRef }) {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const root = useRef(null);
  const tl = useRef(null);
  const wasOpen = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return undefined;
    const reduce = prefersReducedMotion();

    if (open) {
      wasOpen.current = true;
      scroller.stop();
      const btn = toggleRef.current?.getBoundingClientRect();
      const cx = btn ? btn.left + btn.width / 2 : window.innerWidth - 32;
      const cy = btn ? btn.top + btn.height / 2 : 32;
      const radius = Math.hypot(Math.max(cx, window.innerWidth - cx), Math.max(cy, window.innerHeight - cy));
      tl.current?.kill();
      tl.current = gsap
        .timeline()
        .set(el, { visibility: 'visible' })
        .fromTo(
          el,
          { clipPath: `circle(0px at ${cx}px ${cy}px)` },
          { clipPath: `circle(${radius}px at ${cx}px ${cy}px)`, duration: reduce ? 0 : 0.9, ease: 'simplex' }
        )
        .fromTo(
          el.querySelectorAll('[data-mm-link]'),
          { yPercent: 115 },
          { yPercent: 0, duration: reduce ? 0 : 1, ease: 'reveal', stagger: 0.045 },
          reduce ? 0 : 0.22
        )
        .fromTo(
          el.querySelectorAll('[data-mm-fade]'),
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.9, ease: 'reveal', stagger: 0.06 },
          reduce ? 0 : 0.45
        );
      requestAnimationFrame(() => el.querySelector('a')?.focus({ preventScroll: true }));
    } else if (wasOpen.current) {
      wasOpen.current = false;
      scroller.start();
      const btn = toggleRef.current?.getBoundingClientRect();
      const cx = btn ? btn.left + btn.width / 2 : window.innerWidth - 32;
      const cy = btn ? btn.top + btn.height / 2 : 32;
      tl.current?.kill();
      tl.current = gsap
        .timeline()
        .to(el, { clipPath: `circle(0px at ${cx}px ${cy}px)`, duration: reduce ? 0 : 0.7, ease: 'simplex' })
        .set(el, { visibility: 'hidden' });
    }
    return undefined;
  }, [open, toggleRef]);

  // Close on route change (the curtain is already covering by then).
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        onClose();
        toggleRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, toggleRef]);

  return (
    <div
      ref={root}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      data-theme="dark"
      className="invisible fixed inset-0 z-40 flex flex-col bg-ink-950 text-paper lg:hidden"
      style={{ clipPath: 'circle(0px at 100% 0%)' }}
    >
      <nav className="container-x relative flex flex-1 flex-col justify-center pt-[var(--nav-h)]" aria-label="Mobile">
        <ul className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const active = pathname === item.path;
            return (
              <li key={item.path} className="overflow-hidden pb-[0.08em]">
                <div data-mm-link>
                  <TLink
                    to={item.path}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className="group flex items-baseline py-1"
                  >
                    <span
                      className={`font-display text-[clamp(2rem,8.5vw,3rem)] font-medium leading-[1.12] tracking-tight transition-colors duration-300 ${
                        active ? 'text-tiffany' : 'text-paper/80 group-hover:text-paper'
                      }`}
                    >
                      {navLabel(item, t)}
                    </span>
                  </TLink>
                </div>
              </li>
            );
          })}
        </ul>
      </nav>
      <div className="container-x relative flex flex-col gap-6 pb-10 sm:flex-row sm:items-end sm:justify-between">
        <div data-mm-fade className="space-y-2">
          <div className="label text-paper/45">{t('nav_contact')}</div>
          <a href={`mailto:${SITE.email}`} className="link-draw text-paper/80">
            {SITE.email}
          </a>
        </div>
        <div data-mm-fade>
          <Cta to="/Contact" variant="inverse" onClick={onClose} magnetic={false} className="w-full sm:w-auto">
            {t('nav_inquire_full')}
          </Cta>
        </div>
      </div>
    </div>
  );
}

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger, useGSAP } from '@/motion/gsap';
import { stage, onStageReveal } from '@/motion/stage';
import TLink from '@/motion/TLink';
import Cta from '@/components/shared/Cta';
import SimplexMark from '@/components/brand/SimplexMark';
import MobileMenu from './MobileMenu';
import { useLanguage } from '@/lib/LanguageContext';
import { NAV_ITEMS, navLabel } from '@/lib/routes';
import { SITE } from '@/lib/site';

/**
 * Reads the section passing underneath the bar so the navigation always has
 * the right contrast — ink on paper, paper on ink — without any page having
 * to tell it. Sections opt in with data-theme="dark".
 */
function themeUnder(header) {
  const y = (header?.offsetHeight || 80) / 2;
  const stack = document.elementsFromPoint(window.innerWidth / 2, y);
  for (const el of stack) {
    if (header?.contains(el) || el.id === 'boot' || el.closest('[data-curtain]')) continue;
    return el.closest('[data-theme]')?.dataset.theme || 'light';
  }
  return 'light';
}

/** EN / RU switch (Russian site only). */
function LangToggle({ dark }) {
  const { lang, setLang } = useLanguage();
  return (
    <div role="group" aria-label="Language" className="flex items-center text-[12px] font-medium uppercase tracking-[0.12em]">
      {['ru', 'en'].map((code, i) => {
        const active = lang === code;
        return (
          <React.Fragment key={code}>
            {i > 0 && <span aria-hidden="true" className={`mx-2.5 h-3 w-px ${dark ? 'bg-paper/25' : 'bg-ink-900/20'}`} />}
            <button
              type="button"
              onClick={() => setLang(code)}
              aria-pressed={active}
              className={`py-2 transition-colors duration-300 ${
                active ? (dark ? 'text-paper' : 'text-ink-900') : dark ? 'text-paper/45 hover:text-paper' : 'text-ink-400 hover:text-ink-900'
              }`}
            >
              {code}
            </button>
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function Navbar() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const header = useRef(null);
  const list = useRef(null);
  const indicator = useRef(null);
  const progress = useRef(null);
  const toggle = useRef(null);
  const [theme, setTheme] = useState('dark');
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  // Scroll state: contrast, background, hide-on-descend / show-on-ascend.
  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 12);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 180);
        lastY = y;
      }
      setTheme(themeUnder(header.current));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    // Re-read the theme the moment a new page mounts under the curtain, so the
    // bar is already the right colour when the curtain lifts.
    const unsubscribeStage = stage.subscribe(() => requestAnimationFrame(update));
    const unsubscribe = onStageReveal(() => {
      lastY = window.scrollY;
      setHidden(false);
      requestAnimationFrame(update);
    });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(frame);
      unsubscribe();
      unsubscribeStage();
    };
  }, []);

  // Reading progress along the bottom edge of the bar.
  useGSAP(() => {
    gsap.fromTo(
      progress.current,
      { scaleX: 0 },
      { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.4 } }
    );
  });

  // The active-page underline glides between links and follows hover.
  const moveIndicator = useCallback((target, instant = false) => {
    const el = indicator.current;
    if (!el) return;
    if (!target) {
      gsap.to(el, { opacity: 0, duration: 0.3, overwrite: 'auto' });
      return;
    }
    const x = target.offsetLeft;
    const w = target.offsetWidth;
    gsap.to(el, {
      x,
      width: w,
      opacity: 1,
      duration: instant ? 0 : 0.6,
      ease: 'reveal',
      overwrite: 'auto',
    });
  }, []);

  const activeLink = () => list.current?.querySelector('[aria-current="page"]');

  useLayoutEffect(() => {
    moveIndicator(activeLink(), true);
  }, [pathname, moveIndicator]);

  useEffect(() => {
    const onResize = () => moveIndicator(activeLink(), true);
    document.fonts?.ready.then(onResize);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [moveIndicator]);

  useEffect(() => {
    ScrollTrigger.refresh();
  }, []);

  const dark = open || theme === 'dark';
  const solid = scrolled && !open;

  return (
    <>
      <header
        ref={header}
        data-nav
        className={`fixed inset-x-0 top-0 z-50 transition-[transform] duration-700 ease-out-expo ${
          hidden && !open ? '-translate-y-full' : 'translate-y-0'
        }`}
      >
        <div
          aria-hidden="true"
          className={`absolute inset-0 transition-[opacity,background-color] duration-500 ${
            solid ? 'opacity-100' : 'opacity-0'
          } ${dark ? 'bg-ink-950/95' : 'bg-paper/95'}`}
        />
        <div
          aria-hidden="true"
          className={`absolute inset-x-0 bottom-0 h-px transition-colors duration-500 ${
            solid ? (dark ? 'bg-paper/10' : 'bg-ink-900/10') : 'bg-transparent'
          }`}
        />
        <div
          ref={progress}
          aria-hidden="true"
          className={`absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 ${dark ? 'bg-tiffany' : 'bg-tiffany-700'}`}
        />

        <div className="container-x relative flex h-[var(--nav-h)] items-center justify-between gap-6">
          <TLink
            to="/Home"
            className={`group flex flex-shrink-0 items-center gap-3 transition-colors duration-500 ${dark ? 'text-paper' : 'text-ink-900'}`}
            aria-label="Simplex Capital — Home"
          >
            <SimplexMark
              decorative
              className={`h-9 w-auto transition-[color,transform] duration-700 ease-out-expo group-hover:rotate-[-8deg] lg:h-10 ${
                dark ? 'text-tiffany' : 'text-tiffany-500'
              }`}
            />
            <span className="font-display text-[1.15rem] leading-none tracking-[-0.01em]">Simplex Capital</span>
          </TLink>

          <nav aria-label="Primary" className="relative hidden lg:block" onMouseLeave={() => moveIndicator(activeLink())}>
            <ul ref={list} className="flex items-center gap-5 xl:gap-8">
              {NAV_ITEMS.map((item) => {
                const label = navLabel(item, t);
                const active = pathname === item.path;
                return (
                  <li key={item.path}>
                    <TLink
                      to={item.path}
                      aria-current={active ? 'page' : undefined}
                      onMouseEnter={(e) => moveIndicator(e.currentTarget)}
                      onFocus={(e) => moveIndicator(e.currentTarget)}
                      className={`group relative block py-2 font-sans text-[12px] font-medium uppercase tracking-[0.12em] transition-colors duration-500 ${
                        dark
                          ? active
                            ? 'text-paper'
                            : 'text-paper/60 hover:text-paper'
                          : active
                            ? 'text-ink-900'
                            : 'text-ink-500 hover:text-ink-900'
                      }`}
                    >
                      <span className="roll">
                        <span data-text={label}>{label}</span>
                      </span>
                    </TLink>
                  </li>
                );
              })}
            </ul>
            <span
              ref={indicator}
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-0 left-0 h-px w-0 opacity-0 transition-colors duration-500 ${
                dark ? 'bg-tiffany' : 'bg-tiffany-700'
              }`}
            />
          </nav>

          <div className="hidden items-center gap-6 whitespace-nowrap lg:flex">
            {SITE.langToggle && <LangToggle dark={dark} />}
            <div className="hidden xl:block">
              <Cta to="/Contact" size="sm" variant={dark ? 'ghost-inverse' : 'ghost'}>
                {t('nav_inquire')}
              </Cta>
            </div>
          </div>

          {SITE.langToggle && (
            <div className="ml-auto mr-1 lg:hidden">
              <LangToggle dark={dark} />
            </div>
          )}
          <button
            ref={toggle}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            className={`relative -mr-2 flex h-11 w-11 items-center justify-center transition-colors duration-500 lg:hidden ${
              dark ? 'text-paper' : 'text-ink-900'
            }`}
          >
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-out-expo ${
                open ? 'rotate-45' : '-translate-y-[4px]'
              }`}
            />
            <span
              className={`absolute h-px w-6 bg-current transition-transform duration-500 ease-out-expo ${
                open ? '-rotate-45' : 'translate-y-[4px]'
              }`}
            />
          </button>
        </div>
      </header>

      <MobileMenu open={open} onClose={() => setOpen(false)} toggleRef={toggle} />
    </>
  );
}

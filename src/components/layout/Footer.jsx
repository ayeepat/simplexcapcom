import React, { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, SplitText } from '@/motion/gsap';
import { onStageReveal } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';
import { scroller } from '@/motion/scroller';
import TLink from '@/motion/TLink';
import Cta from '@/components/shared/Cta';
import SimplexMark from '@/components/brand/SimplexMark';
import { useLanguage } from '@/lib/LanguageContext';
import { SITE } from '@/lib/site';

// Pages that close on their own invitation to invest don't need a second one.
const OWN_CTA = new Set(['/Contact', '/Fund', '/ForInvestors']);

export default function Footer() {
  const { t, lang } = useLanguage();
  const { pathname } = useLocation();
  const root = useRef(null);
  const inner = useRef(null);
  const ctaTitle = useRef(null);
  const showCta = !OWN_CTA.has(pathname);

  const columns = [
    {
      title: lang === 'ru' ? 'Компания' : 'Company',
      links: [
        { label: t('nav_strategy'), path: '/Strategy' },
        { label: t('nav_portfolio'), path: '/Portfolio' },
        ...(SITE.teamPage ? [{ label: t('nav_team'), path: '/Team' }] : []),
      ],
    },
    {
      title: t('footer_investors'),
      links: [
        { label: t('nav_insights'), path: '/MarketInsights' },
        { label: t('nav_investors'), path: '/ForInvestors' },
        { label: t('nav_contact'), path: '/Contact' },
      ],
    },
  ];

  const office = { city: SITE.office.city[lang] || SITE.office.city.en, country: SITE.office.country[lang] || SITE.office.country.en };

  // Re-armed on every page so the footer performs its reveal each time you
  // reach the end of a page, measured against that page's height. A layout
  // effect, so a remount (language switch) tears the old triggers down before
  // the new page measures anything.
  useLayoutEffect(() => {
    let ctx;
    let alive = true;
    const build = () => {
      ctx?.revert();
      // A stage event can arrive in the same commit that unmounts this
      // footer (language switch remounts it); never touch detached DOM.
      if (!alive || !root.current || !motionEnabled()) return;
      ctx = gsap.context(() => {
        gsap.fromTo(
          inner.current,
          { yPercent: -18 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
          }
        );
        if (ctaTitle.current) {
          SplitText.create(ctaTitle.current, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115,
                duration: 1.2,
                ease: 'reveal',
                stagger: 0.1,
                scrollTrigger: { trigger: ctaTitle.current, start: 'top 92%', once: true },
              }),
          });
        }
        gsap.utils.toArray(root.current.querySelectorAll('[data-footer-fade]')).forEach((el, i) => {
          gsap.fromTo(
            el,
            { y: 24, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 1.1,
              ease: 'reveal',
              delay: (i % 4) * 0.06,
              scrollTrigger: { trigger: el, start: 'top 97%', once: true },
            }
          );
        });
      }, root);
    };
    const unsubscribe = onStageReveal(build);
    return () => {
      alive = false;
      unsubscribe();
      ctx?.revert();
    };
  }, []);

  return (
    <footer ref={root} data-theme="dark" className="relative z-0 overflow-hidden bg-ink-950 text-paper">
      <div ref={inner} className="relative">
        {showCta && (
          <section className="container-x relative grid grid-cols-1 items-end gap-10 border-b border-paper/10 pb-20 pt-24 lg:grid-cols-12 lg:pb-24 lg:pt-32">
            <h2 ref={ctaTitle} className="font-display text-display-xl font-medium lg:col-span-7">
              {t('contact_title')}
            </h2>
            <div className="space-y-8 lg:col-span-5 lg:pb-2">
              <p data-footer-fade className="max-w-md text-lg leading-relaxed text-paper/60">
                {t('contact_desc')}
              </p>
              <div data-footer-fade>
                <Cta to="/Contact" variant="inverse">
                  {t('nav_inquire_full')}
                </Cta>
              </div>
            </div>
          </section>
        )}

        <div className="container-x relative grid grid-cols-1 gap-14 py-20 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5" data-footer-fade>
            <div className="mb-6 flex items-center gap-3">
              <SimplexMark decorative className="h-11 w-auto text-tiffany" />
              <span className="font-display text-2xl leading-none tracking-tight">Simplex Capital</span>
            </div>
            <p className="mb-8 max-w-sm leading-relaxed text-paper/50">
              {lang === 'ru'
                ? 'Содействуем технологическому развитию и экономической диверсификации через стратегические инвестиции в быстрорастущие технологические компании.'
                : 'Driving technological development, competitiveness, and economic diversification through strategic investments in high-growth tech companies.'}
            </p>
            <div className="text-sm text-paper/45">
              <span className="text-paper/75">{office.city}</span>, {office.country}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {columns.map((col) => (
              <div key={col.title} data-footer-fade>
                <h3 className="mb-5 text-sm font-medium text-tiffany">{col.title}</h3>
                <ul className="space-y-3.5">
                  {col.links.map((link) => (
                    <li key={link.path}>
                      <TLink to={link.path} className="link-draw text-[15px] text-paper/65 transition-colors hover:text-paper">
                        {link.label}
                      </TLink>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div data-footer-fade>
              <h3 className="mb-5 text-sm font-medium text-tiffany">{lang === 'ru' ? 'Контакт' : 'Contact'}</h3>
              <a href={`mailto:${SITE.email}`} className="link-draw text-[15px] text-paper/65 transition-colors hover:text-paper">
                {SITE.email}
              </a>
            </div>
          </div>
        </div>

        <div className="container-x relative flex flex-col gap-4 border-t border-paper/10 py-7 text-[13px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Simplex Capital. {t('footer_rights')}</p>
          <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
            <TLink to={SITE.legal.privacy} className="link-draw transition-colors hover:text-paper/80">
              {lang === 'ru' ? 'Конфиденциальность' : 'Privacy Policy'}
            </TLink>
            <TLink to={SITE.legal.terms} className="link-draw transition-colors hover:text-paper/80">
              {lang === 'ru' ? 'Условия' : 'Terms of Use'}
            </TLink>
            <button
              type="button"
              onClick={() => scroller.to(0, { duration: 2 })}
              className="group flex items-center gap-1.5 transition-colors hover:text-paper/80"
            >
              {lang === 'ru' ? 'Наверх' : 'Back to top'}
              <span className="inline-block transition-transform duration-500 ease-out-expo group-hover:-translate-y-0.5">↑</span>
            </button>
          </div>
        </div>

        <div className="relative border-t border-paper/10">
          <div className="container-x py-6">
            <p className="text-xs leading-relaxed text-paper/40">
              <span className="text-paper/60">{lang === 'ru' ? 'Важный дисклеймер: ' : 'Important disclosure: '}</span>
              {t('footer_disclaimer')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';
import PageHero from '@/components/shared/PageHero';
import SectionHeader from '@/components/shared/SectionHeader';
import { useLanguage } from '@/lib/LanguageContext';

// Logos: transparent PNGs cut from the brand artwork, trimmed to the mark.
const portfolioCompaniesData = [
  { name: 'VK (Mail.ru Group)', logo: '/images/logos/vk.png', categoryKey: 'portfolio_cat_social', detailKey: 'portfolio_detail_vk' },
  { name: 'OCSiAl', logo: '/images/logos/ocsial.png', categoryKey: 'portfolio_cat_nano', detailKey: 'portfolio_detail_ocsia' },
  { name: 'EPAM Systems', logo: '/images/logos/epam.png', categoryKey: 'portfolio_cat_it', detailKey: 'portfolio_detail_epam' },
  { name: 'Softline', logo: '/images/logos/softline.png', categoryKey: 'portfolio_cat_dist', detailKey: 'portfolio_detail_softline' },
  { name: 'DataArt', logo: '/images/logos/dataart.png', categoryKey: 'portfolio_cat_it', detailKey: 'portfolio_detail_dataart' },
  { name: 'Gett', logo: '/images/logos/gett.png', categoryKey: 'portfolio_cat_mobility', detailKey: 'portfolio_detail_gett' },
  { name: 'MTS', logo: '/images/logos/mts.png', categoryKey: 'portfolio_cat_telecom', detailKey: 'portfolio_detail_mts' },
  { name: 'NMG (National Media Group)', logo: '/images/logos/nmg.png', categoryKey: 'portfolio_cat_media', detailKey: 'portfolio_detail_nmg' },
];

const keyPatternsData = [
  { titleKey: 'portfolio_pattern1_title', descKey: 'portfolio_pattern1_desc' },
  { titleKey: 'portfolio_pattern2_title', descKey: 'portfolio_pattern2_desc' },
  { titleKey: 'portfolio_pattern3_title', descKey: 'portfolio_pattern3_desc' },
];

/**
 * The portfolio as a directory: logo and name down the left; on desktop a
 * sticky card follows whichever company you're on — by hover, keyboard
 * focus, or simply by scrolling it to the middle of the screen.
 */
function Directory({ companies }) {
  const root = useRef(null);
  const card = useRef(null);
  const [active, setActive] = useState(0);
  const shown = useRef(0);
  const { ready } = usePageIntro();

  useGSAP(
    () => {
      if (!ready) return;
      gsap.utils.toArray('[data-company]').forEach((row, i) => {
        ScrollTrigger.create({
          trigger: row,
          start: 'top 55%',
          end: 'bottom 55%',
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
    },
    { scope: root, dependencies: [ready] }
  );

  useEffect(() => {
    if (shown.current === active || !card.current) return;
    const forward = active > shown.current;
    shown.current = active;
    if (!motionEnabled()) return;
    gsap.fromTo(
      card.current.querySelectorAll('[data-card-part]'),
      { y: forward ? 24 : -24, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.7, ease: 'reveal', stagger: 0.04, overwrite: 'auto' }
    );
  }, [active]);

  const current = companies[active];

  return (
    <div ref={root} className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10">
      <ul className="border-t border-ink-900/10 lg:col-span-7">
        {companies.map((company, i) => {
          const isActive = i === active;
          return (
            <li key={company.name} data-company className="border-b border-ink-900/10">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={isActive}
                className="group grid w-full grid-cols-[5.5rem_1fr] items-center gap-x-6 py-6 text-left sm:grid-cols-[7rem_1fr_auto] sm:gap-x-8 lg:cursor-default"
              >
                <span className="flex h-10 items-center sm:h-12">
                  <img
                    src={company.logo}
                    alt={`${company.name} logo`}
                    loading="lazy"
                    decoding="async"
                    className={`max-h-full max-w-full object-contain transition-opacity duration-500 ${
                      isActive ? 'opacity-100' : 'opacity-60 group-hover:opacity-90'
                    }`}
                  />
                </span>
                <span
                  data-split
                  className={`block font-display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-tight transition-colors duration-500 ${
                    isActive ? 'text-ink-900' : 'text-ink-900/45 group-hover:text-ink-900/80'
                  }`}
                >
                  {company.name}
                </span>
                <span
                  data-fade="10"
                  className={`col-start-2 mt-2 text-sm transition-colors duration-500 sm:col-start-3 sm:mt-0 sm:text-right ${
                    isActive ? 'text-tiffany-700' : 'text-ink-400'
                  }`}
                >
                  {company.category}
                </span>
                <span className="col-span-2 col-start-2 mt-3 block max-w-xl leading-relaxed text-ink-500 lg:sr-only">
                  {company.detail}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className="hidden lg:col-span-5 lg:block">
        <aside
          ref={card}
          aria-hidden="true"
          data-fade
          className="sticky top-[calc(var(--nav-h)+3rem)] bg-paper-dim p-10 shadow-[inset_0_0_0_1px_rgba(20,24,27,0.08)] xl:p-12"
        >
          <div className="flex aspect-[16/9] items-center justify-center bg-paper p-10 shadow-[inset_0_0_0_1px_rgba(20,24,27,0.06)]">
            <img data-card-part src={current.logo} alt="" className="max-h-[5.5rem] max-w-[72%] object-contain" />
          </div>
          <h3 data-card-part className="mt-9 font-display text-display-sm text-ink-900">
            {current.name}
          </h3>
          <div data-card-part className="mt-2 text-sm text-tiffany-700">
            {current.category}
          </div>
          <p data-card-part className="mt-5 min-h-[5.5rem] leading-relaxed text-ink-500">
            {current.detail}
          </p>
        </aside>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const { t } = useLanguage();
  const keyPatterns = keyPatternsData.map((p) => ({ title: t(p.titleKey), description: t(p.descKey) }));
  const portfolioCompanies = portfolioCompaniesData.map((c) => ({ ...c, category: t(c.categoryKey), detail: t(c.detailKey) }));

  return (
    <>
      <PageHero title={t('portfolio_title')} description={t('portfolio_desc')} image="/images/portfolio.webp" imageAlt="Portfolio" />

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHeader title="Companies we've backed" />
          <Directory companies={portfolioCompanies} />
        </div>
      </section>

      <section className="section-y border-t border-ink-900/10 bg-paper-dim">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <h2 data-split className="font-display text-display-md font-medium text-ink-900 lg:sticky lg:top-[calc(var(--nav-h)+4rem)]">
              What we keep seeing
            </h2>
          </div>
          <ul className="border-t border-ink-900/10 lg:col-span-7">
            {keyPatterns.map((pattern) => (
              <li key={pattern.title} className="border-b border-ink-900/10 py-10">
                <h3 data-split className="font-display text-display-sm text-ink-900">
                  {pattern.title}
                </h3>
                <p data-fade data-delay="0.12" className="mt-4 max-w-xl text-lg leading-relaxed text-ink-500">
                  {pattern.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

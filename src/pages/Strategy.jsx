import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';
import PageHero from '@/components/shared/PageHero';
import Accordion from '@/components/shared/Accordion';
import { useLanguage } from '@/lib/LanguageContext';

/**
 * Five themes on a horizontal rail. On desktop the section pins and vertical
 * scroll drives the rail sideways; on smaller screens it is a plain stack.
 */
function ThemesRail({ themes }) {
  const section = useRef(null);
  const track = useRef(null);
  const { ready } = usePageIntro();

  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return undefined;
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const distance = () => track.current.scrollWidth - window.innerWidth;
        gsap.to(track.current, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
        gsap.fromTo(
          '[data-rail-progress]',
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${distance()}`, scrub: true },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: section, dependencies: [ready] }
  );

  return (
    <section ref={section} className="relative overflow-hidden bg-paper lg:h-[100svh]">
      <div ref={track} className="flex flex-col lg:h-full lg:w-max lg:flex-row">
        <div className="container-x flex flex-col justify-center pb-12 pt-24 lg:w-[42vw] lg:max-w-none lg:pb-0 lg:pr-16 lg:pt-[var(--nav-h)]">
          <h2 data-split className="font-display text-display-lg font-medium text-ink-900">
            Where we see the decade heading
          </h2>
        </div>

        {themes.map((theme) => (
          <article
            key={theme.title}
            className="flex flex-col justify-center border-t border-ink-900/10 px-[var(--gutter)] py-12 lg:w-[min(32vw,520px)] lg:min-w-[380px] lg:border-l lg:border-t-0 lg:px-12 lg:pt-[var(--nav-h)]"
          >
            <h3 data-fade className="font-display text-display-sm text-ink-900">
              {theme.title}
            </h3>
            <p data-fade data-delay="0.1" className="mt-5 max-w-md leading-relaxed text-ink-500">
              {theme.description}
            </p>
          </article>
        ))}
        <div aria-hidden="true" className="hidden lg:block lg:w-[6vw]" />
      </div>
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 hidden h-px bg-ink-900/10 lg:block">
        <div data-rail-progress className="h-full origin-left scale-x-0 bg-tiffany-700" />
      </div>
    </section>
  );
}

function AllocationList({ items }) {
  return (
    <ul data-stagger="0.05" className="border-t border-paper/10">
      {items.map((item) => (
        <li key={item} className="group flex items-center justify-between gap-6 border-b border-paper/10 py-4">
          <span className="text-lg text-paper/75 transition-[color,transform] duration-500 ease-out-expo group-hover:translate-x-2 group-hover:text-paper">
            {item}
          </span>
          <span className="h-1.5 w-1.5 scale-0 bg-tiffany transition-transform duration-500 ease-out-expo group-hover:scale-100" aria-hidden="true" />
        </li>
      ))}
    </ul>
  );
}

export default function Strategy() {
  const { t } = useLanguage();

  const themes = [
    { title: t('strategy_theme1_title'), description: t('strategy_theme1_desc') },
    { title: t('strategy_theme2_title'), description: t('strategy_theme2_desc') },
    { title: t('strategy_theme3_title'), description: t('strategy_theme3_desc') },
    { title: t('strategy_theme4_title'), description: t('strategy_theme4_desc') },
    { title: t('strategy_theme5_title'), description: t('strategy_theme5_desc') },
  ];

  const techModels = [
    t('strategy_sharing_economy'),
    t('strategy_big_data'),
    t('strategy_cloud'),
    t('strategy_smart_grid'),
    t('strategy_it_outsourcing'),
    t('strategy_enterprise_software'),
    t('strategy_hardware'),
    t('strategy_payments'),
  ];

  const markets = [
    t('strategy_b2b'),
    t('strategy_iot'),
    t('strategy_logistics'),
    t('strategy_datacenters'),
    t('strategy_fintech'),
    t('strategy_security'),
    t('strategy_marketplaces'),
  ];

  const deepDive = [
    { title: t('strategy_exit_title'), desc: t('strategy_exit_desc') },
    { title: t('strategy_selection_title'), desc: t('strategy_selection_desc') },
    { title: t('strategy_risk_title'), desc: t('strategy_risk_desc') },
    { title: t('strategy_value_title'), desc: t('strategy_value_desc') },
  ];

  return (
    <>
      <PageHero title={t('strategy_title')} description={t('strategy_desc')} image="/images/strategy.webp" imageAlt="Strategy" />

      <ThemesRail themes={themes} />

      {/* ── Allocation: 70 / 30 ──────────────────────────────────────── */}
      <section data-theme="dark" className="section-y relative bg-ink-950 text-paper">
        <div className="container-x">
          <div className="mb-16 lg:mb-24">
            <div className="flex gap-1.5 text-sm text-paper/55">
              <span data-fade="8" className="basis-[70%]">
                {t('strategy_tech_label')}
              </span>
              <span data-fade="8" data-delay="0.2" className="basis-[30%]">
                {t('strategy_markets_label')}
              </span>
            </div>
            <div className="mt-4 flex h-[3px] gap-1.5" aria-hidden="true">
              <div className="h-full basis-[70%]">
                <div data-rule className="h-full w-full bg-tiffany" />
              </div>
              <div className="h-full basis-[30%]">
                <div data-rule data-delay="0.35" className="h-full w-full bg-paper/30" />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-16">
            <div>
              <h3 data-split className="mb-10 font-display text-display-sm">
                {t('strategy_tech_title')}
              </h3>
              <AllocationList items={techModels} />
            </div>
            <div>
              <h3 data-split className="mb-10 font-display text-display-sm">
                {t('strategy_markets_title')}
              </h3>
              <AllocationList items={markets} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Deep dive ────────────────────────────────────────────────── */}
      <section className="section-y bg-paper">
        <div className="container-x grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 data-split className="font-display text-display-md font-medium text-ink-900 lg:sticky lg:top-[calc(var(--nav-h)+4rem)]">
              Strategy in detail
            </h2>
          </div>
          <div data-fade className="lg:col-span-8">
            <Accordion items={deepDive} defaultOpen={0} />
          </div>
        </div>
      </section>
    </>
  );
}

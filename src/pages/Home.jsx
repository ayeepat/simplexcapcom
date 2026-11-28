import React, { useRef } from 'react';
import { gsap, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';
import TLink from '@/motion/TLink';
import MarkObject from '@/components/home/MarkObject';
import Cta, { Arrow } from '@/components/shared/Cta';
import Odometer from '@/components/shared/Odometer';
import { useLanguage } from '@/lib/LanguageContext';
import { SITE } from '@/lib/site';

export default function Home() {
  const { t } = useLanguage();
  const hero = useRef(null);
  const stack = useRef(null);
  const { ready } = usePageIntro();

  const stats = [
    { prefix: '$', value: 500, suffix: 'M', label: t('home_stats_fum') },
    { prefix: '$', value: 5, suffix: 'B+', label: t('home_stats_aum') },
    { value: 25, suffix: '+', label: t('home_stats_exp') },
    { value: 50, suffix: '+', label: t('home_stats_ipo') },
    { value: 10, suffix: 'x', label: t('home_stats_growth') },
  ];

  const cards = [
    {
      title: t('home_card_strategy_title'),
      description: t('home_card_strategy_desc'),
      link: '/Strategy',
      image: '/images/strategy.webp',
      list: true,
    },
    {
      title: t('home_card_portfolio_title'),
      description: t('home_card_portfolio_desc'),
      link: '/Portfolio',
      image: '/images/portfolio.webp',
    },
    // The team card follows the Team page: hidden while that page is.
    ...(SITE.teamPage
      ? [{ title: t('home_card_team_title'), description: t('home_card_team_desc'), link: '/Team', image: '/images/team.webp' }]
      : []),
  ];

  // Hero: the photograph settles in, then drifts slower than the page while
  // the copy lifts away. Transform and opacity only.
  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return;
      gsap.fromTo('[data-home-photo]', { scale: 1.06 }, { scale: 1, duration: 2.4, ease: 'reveal' });
      const tl = gsap.timeline({
        scrollTrigger: { trigger: hero.current, start: 'top top', end: 'bottom top', scrub: true },
      });
      tl.to('[data-home-media]', { yPercent: 16, ease: 'none' }, 0).to('[data-home-text]', { yPercent: -18, opacity: 0, ease: 'none' }, 0);
    },
    { scope: hero, dependencies: [ready] }
  );

  // Stacked cards: each card is pinned by CSS sticky; as the next slides over
  // it, the one beneath settles back. Scrubbed to the scroll.
  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return;
      const wrappers = gsap.utils.toArray('[data-stack]');
      wrappers.forEach((wrapper, i) => {
        const next = wrappers[i + 1];
        if (!next) return;
        gsap
          .timeline({ scrollTrigger: { trigger: next, start: 'top bottom', end: 'top 15%', scrub: true } })
          .to(wrapper.querySelector('[data-stack-card]'), { scale: 0.93, ease: 'none' }, 0)
          .to(wrapper.querySelector('[data-stack-shade]'), { opacity: 0.55, ease: 'none' }, 0);
      });
    },
    { scope: stack, dependencies: [ready] }
  );

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section ref={hero} data-theme="dark" className="relative isolate overflow-hidden bg-ink-950 text-paper">
        <div className="absolute inset-0 -z-10">
          <div data-home-media className="absolute inset-x-0 -top-[6%] h-[112%]">
            <img
              data-home-photo
              src="/images/home.webp"
              alt="Simplex Capital - Tech Venture Capital & Strategic Technology Investments"
              className="h-full w-full object-cover"
              // React 18 has no fetchPriority prop; the lowercase attribute passes through.
              // eslint-disable-next-line react/no-unknown-property
              fetchpriority="high"
              decoding="async"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/55 to-ink-950/10" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink-950/60 via-ink-950/10 to-transparent" />
          {/* Keeps the navigation legible over the bright sky at the top of the photograph. */}
          <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-ink-950/70 to-transparent" />
        </div>

        <div className="container-x relative flex min-h-[100svh] flex-col pb-14 pt-[var(--nav-h)] sm:pb-20 lg:justify-end">
          <div className="flex flex-1 items-center justify-center py-4 lg:absolute lg:inset-y-0 lg:right-[3%] lg:w-[38%] lg:py-0">
            <MarkObject heroRef={hero} className="aspect-square w-[min(58vw,17rem)] lg:w-full lg:max-w-[27rem]" />
          </div>

          <div data-home-text className="relative max-w-3xl lg:max-w-[58%]">
            <h1 data-split data-hero data-delay="0.08" className="font-display text-display-2xl font-medium text-paper">
              {t('home_hero_subtitle')}
            </h1>
            <p data-fade data-hero data-delay="0.32" className="mt-7 max-w-xl text-lg leading-relaxed text-paper/65 sm:text-xl">
              {t('home_hero_desc')}
            </p>
            <div data-fade data-hero data-delay="0.45" className="mt-10">
              <Cta to="/Strategy" variant="inverse">
                {t('home_explore_strategy')}
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* ── The five numbers ─────────────────────────────────────────── */}
      <section aria-label="Key figures" className="relative bg-paper">
        <div className="container-x">
          <dl className="grid grid-cols-2 lg:grid-cols-5">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={`relative flex flex-col gap-4 py-12 sm:py-14 lg:py-16 ${i % 2 === 1 ? 'pl-5 sm:pl-8' : ''} ${
                  i > 0 ? 'lg:pl-8' : ''
                } ${i === 4 ? 'col-span-2 lg:col-span-1' : ''}`}
              >
                {i > 0 && (
                  <span
                    data-rule="y"
                    data-delay={String(i * 0.08)}
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-full w-px bg-ink-900/10 ${i % 2 === 0 ? 'hidden lg:block' : ''}`}
                  />
                )}
                <dt data-fade="10" data-delay={String(0.3 + i * 0.08)} className="order-2 text-sm leading-snug text-ink-500">
                  {stat.label}
                </dt>
                <dd className="order-1 font-display text-[clamp(2.5rem,4.4vw,4rem)] font-medium leading-none tracking-tight text-ink-900">
                  <Odometer prefix={stat.prefix} value={stat.value} suffix={stat.suffix} delay={i * 0.09} />
                </dd>
              </div>
            ))}
          </dl>
          <div data-rule aria-hidden="true" className="h-px w-full bg-ink-900/10" />
        </div>
      </section>

      {/* ── Strategy, portfolio, team ────────────────────────────────── */}
      <section ref={stack} className="relative bg-paper pb-24 pt-14 sm:pt-20 lg:pb-36">
        <div className="container-x">
          {cards.map((card, i) => {
            // A card without a destination page renders as a plain panel.
            const Card = card.link ? TLink : 'div';
            const cardProps = card.link ? { to: card.link } : {};
            return (
            <div key={card.title} data-stack className="sticky pb-6" style={{ top: `calc(var(--nav-h) + ${0.75 + i * 1.25}rem)` }}>
              <Card
                {...cardProps}
                data-stack-card
                className="group relative grid origin-top grid-cols-1 grid-rows-[minmax(13rem,32svh)_auto] overflow-hidden bg-ink-950 text-paper lg:h-[min(76svh,720px)] lg:grid-cols-12 lg:grid-rows-1"
              >
                <div className="relative overflow-hidden lg:col-span-7">
                  <img
                    src={card.image}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out-expo group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 bg-ink-950/15" />
                </div>
                <div className="relative flex flex-col justify-end p-7 sm:p-10 lg:col-span-5 lg:p-14">
                  <h2 className="font-display text-display-lg font-medium">{card.title}</h2>
                  {card.list ? (
                    <ul className="mt-8 border-t border-paper/10">
                      {card.description.split(' · ').map((theme) => (
                        <li key={theme} className="border-b border-paper/10 py-3 text-paper/70">
                          {theme}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-6 max-w-md text-lg leading-relaxed text-paper/65">{card.description}</p>
                  )}
                  {card.link && (
                    <div className="mt-10 flex items-center gap-3 text-[12.5px] font-medium uppercase tracking-[0.14em] text-paper">
                      <span className="roll">
                        <span data-text={t('home_learn_more')}>{t('home_learn_more')}</span>
                      </span>
                      <span className="flex h-9 w-9 items-center justify-center border border-paper/25 transition-colors duration-500 group-hover:border-tiffany group-hover:bg-tiffany group-hover:text-ink-950">
                        <Arrow />
                      </span>
                    </div>
                  )}
                </div>
                <div data-stack-shade aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink-950 opacity-0" />
              </Card>
            </div>
            );
          })}
        </div>
      </section>

      {/* ── Market quote, read at the pace of the scroll ─────────────── */}
      <section data-theme="dark" className="section-y relative bg-ink-950 text-paper">
        <div className="container-x">
          <div className="mx-auto max-w-4xl text-center">
            <div data-pop className="mb-4 font-display text-7xl leading-none text-tiffany" aria-hidden="true">
              &ldquo;
            </div>
            <blockquote
              data-scrub-words
              className="font-display text-[clamp(1.5rem,2.9vw,2.4rem)] font-light leading-snug"
            >
              {t('home_quote')}
            </blockquote>
            <cite data-fade="10" className="mt-10 block text-sm not-italic text-paper/45">
              {t('home_quote_source')}
            </cite>
          </div>
        </div>
      </section>
    </>
  );
}

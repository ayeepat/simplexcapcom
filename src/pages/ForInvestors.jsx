import React, { useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';
import PageHero from '@/components/shared/PageHero';
import SectionHeader from '@/components/shared/SectionHeader';
import ValueGrid from '@/components/shared/ValueGrid';
import Cta from '@/components/shared/Cta';
import { useLanguage } from '@/lib/LanguageContext';

const nextSteps = [
  'Review our Investment Strategy and Pipeline',
  'Schedule an introductory call with our Investor Relations team',
  'Receive detailed fund documentation and data room access',
  'Complete qualification and subscription process',
];

const nextStepsRu = [
  'Ознакомьтесь с нашей инвестиционной стратегией и пайплайном',
  'Запланируйте вводный звонок с командой по работе с инвесторами',
  'Получите подробную документацию фонда и доступ к Data Room',
  'Завершите квалификацию и процесс подписки',
];

/**
 * The path to a commitment, drawn as you read it: a tiffany line descends
 * the timeline with the scroll and each step lights as the line reaches it.
 */
function Steps({ steps }) {
  const root = useRef(null);
  const { ready } = usePageIntro();
  const animated = motionEnabled();

  useGSAP(
    () => {
      if (!ready || !animated) return;
      gsap.fromTo(
        '[data-steps-progress]',
        { scaleY: 0 },
        { scaleY: 1, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top 62%', end: 'bottom 62%', scrub: true } }
      );
      gsap.utils.toArray('[data-step]').forEach((step) => {
        ScrollTrigger.create({
          trigger: step,
          start: 'top 62%',
          onEnter: () => step.classList.add('is-active'),
          onLeaveBack: () => step.classList.remove('is-active'),
        });
      });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <ol ref={root} className="relative">
      <span aria-hidden="true" className="absolute bottom-8 left-[11px] top-8 w-px bg-paper/15" />
      <span aria-hidden="true" data-steps-progress className="absolute bottom-8 left-[11px] top-8 w-px origin-top bg-tiffany" />
      {steps.map((step) => (
        <li key={step} data-step className={`group relative py-7 pl-14 sm:pl-16 ${animated ? '' : 'is-active'}`}>
          <span
            aria-hidden="true"
            className="absolute left-0 top-[2.1rem] flex h-[23px] w-[23px] items-center justify-center rounded-full border border-paper/25 bg-ink-950 transition-[border-color] duration-500 group-[.is-active]:border-tiffany"
          >
            <span className="h-[7px] w-[7px] rounded-full bg-paper/25 transition-[background-color,transform] duration-500 group-[.is-active]:scale-125 group-[.is-active]:bg-tiffany" />
          </span>
          <p className="max-w-2xl font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-snug text-paper/35 transition-colors duration-700 group-[.is-active]:text-paper">
            {step}
          </p>
        </li>
      ))}
    </ol>
  );
}

export default function ForInvestors() {
  const { t, lang } = useLanguage();

  const valueAddItems = [
    {
      title: lang === 'ru' ? 'Доступ к сети' : 'Network Access',
      description:
        lang === 'ru'
          ? '25+ лет проприетарных отношений с основателями, со-инвесторами, биржами и стратегическими партнёрами по всему миру.'
          : '25+ years of proprietary relationships with founders, co-investors, exchanges, and strategic partners worldwide.',
    },
    {
      title: lang === 'ru' ? 'Дивиденды и капитализация' : 'Dividends & Capitalization',
      description:
        lang === 'ru'
          ? 'Активное участие в советах директоров, оптимизация выручки и устойчивый рост стоимости.'
          : 'Active board participation driving revenue optimization, operational efficiency, and sustainable value creation.',
    },
    {
      title: lang === 'ru' ? 'Международный рост' : 'International Growth',
      description:
        lang === 'ru'
          ? 'Стратегии выхода на глобальные рынки с поддержкой в регуляторных и партнёрских вопросах.'
          : 'Structured go-global strategies enabling portfolio companies to expand across markets with regulatory and partnership support.',
    },
    {
      title: lang === 'ru' ? 'Умные деньги' : 'Smart Money',
      description:
        lang === 'ru'
          ? 'Подбор управленцев, привлечение клиентов, M&A консультации и подготовка к IPO на биржах Лондона, Нью-Йорка и Москвы.'
          : 'Executive recruitment, customer introductions, M&A advisory, and comprehensive IPO preparation across London, NY, and Moscow exchanges.',
    },
  ];

  return (
    <>
      <PageHero title={t('investors_title')} description={t('investors_desc')} image="/images/forinvestors.webp" imageAlt="For Investors" />

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHeader title={lang === 'ru' ? 'Больше чем капитал' : 'More than capital'} />
          <ValueGrid items={valueAddItems} columns={2} />
        </div>
      </section>

      <section data-theme="dark" className="section-y relative bg-ink-950 text-paper">
        <div className="container-x grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <h2 data-split className="font-display text-display-lg font-medium lg:sticky lg:top-[calc(var(--nav-h)+4rem)]">
              {lang === 'ru' ? 'Следующие шаги' : 'Next Steps'}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <Steps steps={lang === 'ru' ? nextStepsRu : nextSteps} />
            <div data-fade className="mt-12 pl-14 sm:pl-16">
              <Cta to="/Contact" variant="inverse">
                {lang === 'ru' ? 'Начать диалог' : 'Start the Conversation'}
              </Cta>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

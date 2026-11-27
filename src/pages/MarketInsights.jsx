import React, { useRef, useState } from 'react';
import { gsap, useGSAP } from '@/motion/gsap';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled } from '@/motion/env';
import PageHero from '@/components/shared/PageHero';
import SectionHeader from '@/components/shared/SectionHeader';
import { useLanguage } from '@/lib/LanguageContext';

const ipoData = [
  { year: '2019', total: 232, pct: 22 },
  { year: '2020', total: 480, pct: 46 },
  { year: '2021', total: 1035, pct: 100 },
  { year: '2022', total: 181, pct: 17 },
  { year: '2023', total: 154, pct: 15 },
  { year: '2024', total: 225, pct: 22 },
  { year: '2025', total: 347, pct: 34 },
  { year: '2026*', total: 190, pct: 18, current: true },
];

const assetReturns = [
  { labelKey: 'insights_tech_avg', value: 504, pct: 100, highlight: true },
  { labelKey: 'insights_sp500_avg', value: 298, pct: 59 },
  { labelKey: 'insights_realestate_avg', value: 75, pct: 15 },
  { labelKey: 'insights_bonds_avg', value: 22, pct: 4 },
];

const sectorAllocation = [
  { nameKey: 'insights_cybersecurity', value: 25 },
  { nameKey: 'insights_enterprise_software', value: 22 },
  { nameKey: 'insights_datacenters', value: 18 },
  { nameKey: 'insights_fintech', value: 15 },
  { nameKey: 'insights_ai_ml', value: 12 },
  { nameKey: 'insights_other', value: 8 },
];

// Share-of-fund ramp: brightest tiffany for the largest allocation.
const SECTOR_COLORS = ['#81D8D0', '#6BC0C0', '#5AADA8', '#4A9490', '#3B7A77', '#7C7C76'];

/** IPO count by year — bars grow in real height so each count rides its bar's top. */
function IpoChart() {
  const root = useRef(null);
  const { ready } = usePageIntro();

  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return;
      const bars = gsap.utils.toArray('[data-ipo-bar]');
      const nums = gsap.utils.toArray('[data-ipo-num]');
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 78%', once: true } });
      bars.forEach((bar, i) => {
        const { total, pct } = ipoData[i];
        const counter = { v: 0 };
        nums[i].textContent = '0';
        tl.from(
          bar,
          {
            height: 0,
            duration: 1.5,
            ease: 'simplex',
            onComplete: () => {
              bar.style.height = `calc(${pct}% * 0.84)`;
            },
          },
          i * 0.07
        );
        tl.to(
          counter,
          {
            v: total,
            duration: 1.5,
            ease: 'simplex',
            onUpdate: () => {
              nums[i].textContent = String(Math.round(counter.v));
            },
          },
          i * 0.07
        );
      });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <figure ref={root}>
      <div className="relative h-[clamp(240px,28vw,340px)]">
        <div aria-hidden="true" className="absolute inset-0 flex flex-col justify-between">
          {[0, 1, 2, 3, 4].map((i) => (
            <span key={i} className="h-px w-full bg-ink-900/[0.07]" />
          ))}
        </div>
        <ol className="relative grid h-full grid-cols-8 gap-1.5 sm:gap-3">
          {ipoData.map((d) => (
            <li key={d.year} className="group flex h-full flex-col justify-end" aria-label={`${d.year}: ${d.total} IPOs`}>
              <span aria-hidden="true" className={`mb-2 text-center text-[11px] tabular-nums sm:text-xs ${d.current ? 'text-tiffany-700' : 'text-ink-500'}`}>
                <span data-ipo-num>{d.total}</span>
              </span>
              <div
                data-ipo-bar
                aria-hidden="true"
                className={`w-full transition-colors duration-500 ${d.current ? 'bg-tiffany-700' : 'bg-ink-900/75 group-hover:bg-ink-900'}`}
                style={{ height: `calc(${d.pct}% * 0.84)` }}
              />
            </li>
          ))}
        </ol>
      </div>
      <div aria-hidden="true" className="mt-3 grid grid-cols-8 gap-1.5 border-t border-ink-900/15 pt-3 sm:gap-3">
        {ipoData.map((d) => (
          <span key={d.year} className={`text-center text-[11px] sm:text-xs ${d.current ? 'text-tiffany-700' : 'text-ink-500'}`}>
            {d.year}
          </span>
        ))}
      </div>
      <figcaption data-fade="10" className="mt-6 text-xs leading-relaxed text-ink-400">
        Source: StockAnalysis.com, July 2026 · *2026 = H1 (Jan–Jun)
      </figcaption>
    </figure>
  );
}

/** Cumulative returns — bars race out at one speed, so the longest lands last. */
function ReturnsRace({ t }) {
  const root = useRef(null);
  const { ready } = usePageIntro();

  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return;
      const bars = gsap.utils.toArray('[data-return-bar]');
      const nums = gsap.utils.toArray('[data-return-num]');
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 78%', once: true } });
      bars.forEach((bar, i) => {
        const { pct, value } = assetReturns[i];
        const duration = 0.7 + (pct / 100) * 1.5;
        const counter = { v: 0 };
        nums[i].textContent = '0';
        tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration, ease: 'power3.out' }, i * 0.08);
        tl.to(
          counter,
          {
            v: value,
            duration,
            ease: 'power3.out',
            onUpdate: () => {
              nums[i].textContent = String(Math.round(counter.v));
            },
          },
          i * 0.08
        );
      });
    },
    { scope: root, dependencies: [ready] }
  );

  return (
    <figure ref={root}>
      <ul className="space-y-8">
        {assetReturns.map((item) => (
          <li key={item.labelKey}>
            <div className="mb-3 flex items-baseline justify-between gap-6">
              <span className={item.highlight ? 'text-ink-900' : 'text-ink-600'}>{t(item.labelKey)}</span>
              <span className={`font-display text-2xl tabular-nums ${item.highlight ? 'text-tiffany-700' : 'text-ink-500'}`}>
                +<span data-return-num>{item.value}</span>%
              </span>
            </div>
            <div className="h-2 overflow-hidden bg-ink-900/[0.06]">
              <div
                data-return-bar
                className={`h-full origin-left ${item.highlight ? 'bg-tiffany-700' : 'bg-ink-900/40'}`}
                style={{ width: `${Math.max(item.pct, 1.5)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
      <figcaption data-fade="10" className="mt-8 text-xs leading-relaxed text-ink-400">
        Source: Nasdaq, S&amp;P DJI, Nareit, Bloomberg · Total return, 2016–2025
      </figcaption>
    </figure>
  );
}

/** Target allocation as a ring that draws itself segment by segment. */
function AllocationRing({ t }) {
  const root = useRef(null);
  const [active, setActive] = useState(null);
  const { ready } = usePageIntro();
  const R = 42;
  const C = 2 * Math.PI * R;
  const GAP = 0.7; // percentage points of air between segments

  let acc = 0;
  const segments = sectorAllocation.map((s) => {
    const start = acc;
    acc += s.value;
    return { ...s, start, end: acc - GAP };
  });

  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return;
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 72%', once: true } });
      gsap.utils.toArray('[data-seg]').forEach((seg, i) => {
        const s = segments[i];
        tl.fromTo(
          seg,
          { drawSVG: `${s.start}% ${s.start}%` },
          { drawSVG: `${s.start}% ${s.end}%`, duration: 0.25 + (s.value / 100) * 2, ease: 'power2.inOut' },
          i === 0 ? 0 : '>-0.05'
        );
      });
    },
    { scope: root, dependencies: [ready] }
  );

  const shown = active === null ? null : sectorAllocation[active];

  return (
    <div ref={root} className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
      <div className="relative mx-auto w-full max-w-[24rem] lg:col-span-5">
        <svg viewBox="0 0 100 100" className="w-full -rotate-90 overflow-visible" role="img" aria-label="Target sector allocation">
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(250,248,243,0.07)" strokeWidth="5" />
          {segments.map((s, i) => (
            <circle
              key={s.nameKey}
              data-seg
              cx="50"
              cy="50"
              r={R}
              fill="none"
              stroke={SECTOR_COLORS[i]}
              strokeWidth={active === i ? 8 : 5}
              strokeDasharray={`${((s.end - s.start) / 100) * C} ${C}`}
              strokeDashoffset={-(s.start / 100) * C}
              className="cursor-pointer transition-[stroke-width,opacity] duration-500"
              style={{ opacity: active === null || active === i ? 1 : 0.3 }}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
            />
          ))}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-display text-[clamp(2.75rem,5vw,4rem)] font-medium leading-none tracking-tight text-paper">
            {shown ? shown.value : 100}
            <span className="text-tiffany">%</span>
          </span>
          <span className="mt-2 max-w-[10rem] text-sm text-paper/50">{shown ? t(shown.nameKey) : t('insights_allocation')}</span>
        </div>
      </div>

      <ul className="border-t border-paper/10 lg:col-span-6 lg:col-start-7" data-stagger="0.06">
        {sectorAllocation.map((sector, i) => (
          <li key={sector.nameKey}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              onFocus={() => setActive(i)}
              onBlur={() => setActive(null)}
              className="group block w-full border-b border-paper/10 py-5 text-left"
            >
              <span className="mb-3 flex items-center justify-between gap-4">
                <span className="flex items-center gap-4">
                  <span className="h-2.5 w-2.5 flex-shrink-0" style={{ backgroundColor: SECTOR_COLORS[i] }} aria-hidden="true" />
                  <span className={`transition-colors duration-300 ${active === i ? 'text-paper' : 'text-paper/75'}`}>{t(sector.nameKey)}</span>
                </span>
                <span className="text-sm tabular-nums text-tiffany">{sector.value}%</span>
              </span>
              <span className="block h-[3px] bg-paper/10">
                <span
                  data-rule
                  data-delay={String(i * 0.06)}
                  className="block h-full bg-tiffany/80 transition-colors duration-300 group-hover:bg-tiffany"
                  style={{ width: `${sector.value * 4}%` }}
                />
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function MarketInsights() {
  const { t } = useLanguage();

  return (
    <>
      <PageHero
        title={t('insights_title')}
        description={t('insights_desc')}
        image="/images/marketinsights.webp"
        imageAlt="Market Insights"
      />

      <section className="section-y bg-paper">
        <div className="container-x grid grid-cols-1 gap-20 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 data-split className="font-display text-display-sm font-medium text-ink-900">
              {t('insights_ipo_headline')}
            </h2>
            <p data-fade data-delay="0.15" className="mb-12 mt-4 max-w-xl leading-relaxed text-ink-500">
              {t('insights_ipo_desc')}
            </p>
            <IpoChart />
          </div>
          <div>
            <h2 data-split className="font-display text-display-sm font-medium text-ink-900">
              {t('insights_asset_title')}
            </h2>
            <p data-fade data-delay="0.15" className="mb-12 mt-4 max-w-xl leading-relaxed text-ink-500">
              {t('insights_asset_subtitle')}
            </p>
            <ReturnsRace t={t} />
          </div>
        </div>
      </section>

      <section data-theme="dark" className="section-y relative bg-ink-950 text-paper">
        <div className="container-x">
          <SectionHeader invert title={t('insights_allocation_title')} />
          <AllocationRing t={t} />
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <div className="mx-auto max-w-3xl text-center">
            <h2 data-split className="font-display text-display-md font-medium text-ink-900">
              {t('insights_quote')}
            </h2>
            <p
              data-scrub-words
              data-start="top 85%"
              data-end="bottom 60%"
              className="mx-auto mt-8 max-w-3xl text-xl leading-relaxed text-ink-700"
            >
              {t('insights_quote_desc')}
            </p>
            <div data-rule className="mx-auto my-10 h-px w-24 bg-tiffany-700" />
            <p data-fade className="mx-auto max-w-2xl text-sm leading-relaxed text-ink-400">
              {t('insights_risk_note')}
            </p>
            <p data-fade data-delay="0.1" className="mt-6 text-xs text-ink-400">
              {t('insights_source')}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

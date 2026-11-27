import React from 'react';
import PageHero from '@/components/shared/PageHero';
import Cta from '@/components/shared/Cta';
import SimplexMark from '@/components/brand/SimplexMark';

const terms = [
  { label: 'Investment Focus', value: 'Series C/D' },
  { label: 'Fund Term', value: '10 Years' },
  { label: 'Average Hold', value: '3–5 Years' },
  { label: 'Target Fund Size', value: '$300M' },
];

const structure = [
  {
    title: 'Limited Partners',
    description: 'Institutional investors, family offices, and strategic partners globally.',
  },
  {
    title: 'Simplex Capital Major International Fund',
    description: 'Cayman Islands-domiciled Limited Partnership providing institutional governance and transparency.',
    emphasis: true,
  },
  {
    title: 'Portfolio Companies',
    description: 'High-growth technology companies across Series C/D stage with clear IPO pathways.',
  },
];

const reasons = [
  'Our fund combines institutional-grade governance with operational expertise spanning 25+ years in PE/VC across global markets.',
  'We leverage proprietary deal flow and sector expertise to identify and support tomorrow’s technology leaders before they reach IPO scale.',
  'Active board participation, strategic support, and access to our extensive network accelerate portfolio company growth and exits.',
];

export default function Fund() {
  return (
    <>
      <PageHero
        title="Simplex Capital Major International Fund"
        description="A premier institutional-grade vehicle for strategic technology investments targeting high-growth companies positioned for global IPO success."
        image="/images/fund.webp"
        imageAlt="Global Vision"
      />

      {/* ── Terms ────────────────────────────────────────────────────── */}
      <section aria-label="Fund terms" className="bg-paper">
        <div className="container-x">
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {terms.map((term, i) => (
              <div
                key={term.label}
                className={`relative flex flex-col gap-4 py-12 sm:py-14 ${i % 2 === 1 ? 'pl-5 sm:pl-8' : ''} ${i > 0 ? 'lg:pl-8' : ''} ${
                  i >= 2 ? 'border-t border-ink-900/10 lg:border-t-0' : ''
                }`}
              >
                {i > 0 && (
                  <span
                    data-rule="y"
                    data-delay={String(i * 0.08)}
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-full w-px bg-ink-900/10 ${i === 2 ? 'hidden lg:block' : ''}`}
                  />
                )}
                <dt data-fade="10" data-delay={String(i * 0.08)} className="text-sm text-ink-500">
                  {term.label}
                </dt>
                <dd
                  data-split="chars"
                  data-delay={String(0.1 + i * 0.1)}
                  className="font-display text-[clamp(1.75rem,2.8vw,2.75rem)] font-medium leading-none tracking-tight text-ink-900"
                >
                  {term.value}
                </dd>
              </div>
            ))}
          </dl>
          <div data-rule aria-hidden="true" className="h-px w-full bg-ink-900/10" />
        </div>
      </section>

      {/* ── Structure: capital flowing through the vehicle ───────────── */}
      <section className="section-y bg-paper">
        <div className="container-x grid grid-cols-1 gap-20 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6">
            <h2 data-split className="mb-12 font-display text-display-md font-medium text-ink-900">
              Fund Structure
            </h2>
            <ol className="relative">
              {structure.map((item, i) => (
                <li key={item.title}>
                  {i > 0 && (
                    <div aria-hidden="true" className="relative ml-8 h-16 w-px">
                      <span data-rule="y" className="absolute inset-0 bg-ink-900/20" />
                      <span className="flow-line absolute inset-0" style={{ animationDelay: `${i * 0.6}s` }} />
                    </div>
                  )}
                  <div
                    data-fade
                    data-delay={String(i * 0.12)}
                    className={`relative flex items-start gap-5 p-7 sm:p-8 ${
                      item.emphasis ? 'bg-ink-950 text-paper' : 'shadow-[inset_0_0_0_1px_rgba(20,24,27,0.14)]'
                    }`}
                  >
                    {item.emphasis && <SimplexMark decorative className="mt-1 w-8 flex-shrink-0 text-tiffany" />}
                    <div>
                      <h3 className={`font-display text-xl sm:text-2xl ${item.emphasis ? 'text-paper' : 'text-ink-900'}`}>{item.title}</h3>
                      <p className={`mt-2 leading-relaxed ${item.emphasis ? 'text-paper/60' : 'text-ink-500'}`}>{item.description}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="lg:col-span-5 lg:col-start-8">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+4rem)]">
              <h2 data-split className="font-display text-display-md font-medium text-ink-900">
                Why Simplex Capital Fund
              </h2>
              <div className="mt-10 space-y-6 border-t border-ink-900/10 pt-10">
                {reasons.map((reason, i) => (
                  <p key={i} data-fade data-delay={String(i * 0.1)} className="text-lg leading-relaxed text-ink-500">
                    {reason}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Close ────────────────────────────────────────────────────── */}
      <section data-theme="dark" className="section-y relative bg-ink-950 text-paper">
        <div className="container-x flex flex-col items-center text-center">
          <h2 data-split className="font-display text-display-xl font-medium">
            Ready to Invest?
          </h2>
          <p data-fade data-delay="0.2" className="mt-6 max-w-xl text-lg leading-relaxed text-paper/55">
            Join institutional investors in backing the next generation of technology leaders.
          </p>
          <div data-fade data-delay="0.3" className="mt-10">
            <Cta to="/Contact" variant="inverse">
              Inquire About Investing
            </Cta>
          </div>
        </div>
      </section>
    </>
  );
}

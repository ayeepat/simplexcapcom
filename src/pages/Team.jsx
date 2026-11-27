import React from 'react';
import PageHero from '@/components/shared/PageHero';
import SectionHeader from '@/components/shared/SectionHeader';
import ValueGrid from '@/components/shared/ValueGrid';

const valueAdd = [
  { title: 'Network Pipeline', description: 'Proprietary deal flow through 25+ years of relationships with founders, co-investors, and advisors across global tech ecosystems.' },
  { title: 'Selection System', description: 'Rigorous multi-stage due diligence combining quantitative scoring, market analysis, and deep sector expertise.' },
  { title: 'Legal Support', description: 'Full legal and regulatory guidance for portfolio companies navigating complex multi-jurisdictional environments.' },
  { title: 'Go Global', description: 'Strategic support for international expansion including market entry, partnerships, and regulatory compliance.' },
  { title: 'Dividends & Capitalization', description: 'Active board participation driving revenue growth, operational efficiency, and sustainable capitalization increases.' },
  { title: 'Smart Money', description: 'Beyond capital: executive recruitment, customer introductions, M&A advisory, and IPO preparation support.' },
];

const teamMembers = [
  {
    name: 'Anna Ermakova',
    title: 'Founder, Managing Partner',
    bio: 'Over 20 years of experience in PE&VC, fund creation and management, IB and M&A transactions. Partner and CEO at DaVinci Capital Group (Moscow, London). Board member at ITI Capital. Launched the Da Vinci Pre-IPO Tech Fund ($70M, 2019) and Da Vinci Emerging Technologies Fund III (first close $100M, 2021/2022). Mono-fund deals: $50M – GettTaxi; $80M TON; $100M deep tech Ocsial. Previously Director of Investment Programs at RVC. Extensive deep tech experience: new materials, electric vehicles, next-gen batteries. IPO Softline, DataArt, Ozon (pre-IPO), Gett, TON, Ocsial and others.',
  },
  {
    name: 'Gennady Margolit',
    title: 'Founder, Partner',
    bio: 'Over 25 years in senior roles at Moscow Exchange, overseeing the equity market. In the last 10 years specialized in developing IPO pathways for growth companies, tech leaders, and national champions. Member of the MOEX Growth Sector Council, chairs the APKIT Investment Council. Served on investment committees of venture funds (RVC-DaVinci Capital, Moscow Venture Fund), participated in forming the VTB pre-IPO fund. Founded FinTech startups — two pre-IPO investment platforms (one with Rosnano, RVC, DaVinci; another with Voskhod Capital), both active. Partner at an investment consultancy.',
  },
];

export default function Team() {
  return (
    <>
      <PageHero
        title={<>25+ Years · 50+ IPOs · 10&times; Growth</>}
        description="A founding team with decades of hands-on experience building, investing in, and taking technology companies public across global exchanges."
        image="/images/team.webp"
        imageAlt="Team"
      />

      <section className="bg-paper pt-[clamp(6rem,11vw,10rem)]">
        <div className="container-x">
          <SectionHeader title="The people behind the fund" className="!mb-6 lg:!mb-10" />
          <div className="border-t border-ink-900/10">
            {teamMembers.map((member) => (
              <article key={member.name} className="grid grid-cols-1 gap-8 border-b border-ink-900/10 py-14 lg:grid-cols-12 lg:gap-12 lg:py-20">
                <div className="lg:col-span-4">
                  <div className="lg:sticky lg:top-[calc(var(--nav-h)+4rem)]">
                    <h3 data-split className="font-display text-2xl text-ink-900 sm:text-3xl">
                      {member.name}
                    </h3>
                    <p data-fade="10" data-delay="0.12" className="mt-2 text-sm text-tiffany-700">
                      {member.title}
                    </p>
                  </div>
                </div>
                <div className="lg:col-span-8">
                  <p data-split data-split-stagger="0.04" className="text-lg leading-[1.75] text-ink-600">
                    {member.bio}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── Record, read at the pace of the scroll ───────────────────── */}
      <section data-theme="dark" className="section-y relative bg-ink-950 text-paper">
        <div className="container-x">
          <p
            data-scrub-words
            className="mx-auto max-w-4xl text-center font-display text-[clamp(1.5rem,2.9vw,2.4rem)] font-light leading-snug"
          >
            Proven track record of successful exits and value creation in the technology sector — 50+ IPOs, 25+ years, with an average 10&times; capitalization growth across global exchanges.
          </p>
        </div>
      </section>

      <section className="section-y bg-paper">
        <div className="container-x">
          <SectionHeader align="center" title="Smart money in action" />
          <ValueGrid items={valueAdd} columns={3} />
        </div>
      </section>
    </>
  );
}

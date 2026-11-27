import React, { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import FloatingCTA from './FloatingCTA';
import PageShell from '@/motion/PageShell';
import { useLanguage } from '@/lib/LanguageContext';

export default function SiteLayout() {
  const { pathname } = useLocation();
  // Headlines are split into animated lines, which React can't patch in place
  // — so a language switch remounts the page and footer in the new language.
  const { lang } = useLanguage();

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[120] -translate-y-24 bg-ink-950 px-4 py-3 text-xs text-paper transition-transform focus:translate-y-0"
      >
        {lang === 'ru' ? 'Перейти к содержанию' : 'Skip to content'}
      </a>
      <Navbar />
      <main id="main" className="relative z-[1] bg-paper">
        {/* Suspense lives inside the layout so the navbar and footer never
            unmount while a lazily-loaded page streams in under the curtain. */}
        <Suspense fallback={<div className="min-h-[100svh] bg-ink-950" />}>
          <PageShell key={`${pathname}:${lang}`}>
            <Outlet />
          </PageShell>
        </Suspense>
      </main>
      <Footer key={lang} />
      <FloatingCTA />
    </>
  );
}

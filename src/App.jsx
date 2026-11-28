import React, { lazy } from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/lib/LanguageContext';
import { SITE } from '@/lib/site';
import SmoothScroll from '@/motion/SmoothScroll';
import TransitionProvider from '@/motion/TransitionProvider';
import SiteLayout from '@/components/layout/SiteLayout';
import Home from '@/pages/Home';

// Non-landing pages are code-split; the transition curtain hides any load,
// and every chunk is prefetched on hover and again once the browser is idle.
const Fund = lazy(() => import('@/pages/Fund'));
const Strategy = lazy(() => import('@/pages/Strategy'));
const Portfolio = lazy(() => import('@/pages/Portfolio'));
const Team = lazy(() => import('@/pages/Team'));
const MarketInsights = lazy(() => import('@/pages/MarketInsights'));
const ForInvestors = lazy(() => import('@/pages/ForInvestors'));
const Contact = lazy(() => import('@/pages/Contact'));
const PrivacyPolicy = lazy(() => import('@/pages/PrivacyPolicy'));
const TermsOfUse = lazy(() => import('@/pages/TermsOfUse'));
const PageNotFound = lazy(() => import('@/lib/PageNotFound'));

export default function App() {
  return (
    <LanguageProvider>
      <Router future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <SmoothScroll />
        <TransitionProvider>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route path="/" element={<Navigate to="/Home" replace />} />
              <Route path="/Home" element={<Home />} />
              <Route path="/Fund" element={<Fund />} />
              <Route path="/Strategy" element={<Strategy />} />
              <Route path="/Portfolio" element={<Portfolio />} />
              {/* Hidden pages redirect home; the page code is kept for later. */}
              <Route path="/Team" element={SITE.teamPage ? <Team /> : <Navigate to="/Home" replace />} />
              <Route path="/MarketInsights" element={<MarketInsights />} />
              <Route path="/ForInvestors" element={<ForInvestors />} />
              <Route path="/Contact" element={<Contact />} />
              <Route path="/PrivacyPolicy" element={<PrivacyPolicy />} />
              <Route path="/TermsOfUse" element={<TermsOfUse />} />
              <Route path="*" element={<PageNotFound />} />
            </Route>
          </Routes>
        </TransitionProvider>
      </Router>
      <Toaster />
    </LanguageProvider>
  );
}

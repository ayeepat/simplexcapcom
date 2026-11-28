// Warms a route's JS chunk and hero image on hover/focus/touch, before the
// click lands — by the time the transition curtain has covered the screen,
// the next page is usually already in memory.
import { SITE } from './site';

const routeLoaders = {
  '/Fund': () => import('@/pages/Fund'),
  '/Strategy': () => import('@/pages/Strategy'),
  '/Portfolio': () => import('@/pages/Portfolio'),
  ...(SITE.teamPage ? { '/Team': () => import('@/pages/Team') } : {}),
  '/MarketInsights': () => import('@/pages/MarketInsights'),
  '/ForInvestors': () => import('@/pages/ForInvestors'),
  '/Contact': () => import('@/pages/Contact'),
  '/PrivacyPolicy': () => import('@/pages/PrivacyPolicy'),
  '/TermsOfUse': () => import('@/pages/TermsOfUse'),
};

const heroImages = {
  '/Fund': '/images/fund.webp',
  '/Strategy': '/images/strategy.webp',
  '/Portfolio': '/images/portfolio.webp',
  ...(SITE.teamPage ? { '/Team': '/images/team.webp' } : {}),
  '/MarketInsights': '/images/marketinsights.webp',
  '/ForInvestors': '/images/forinvestors.webp',
  '/Contact': '/images/contact.webp',
};

const prefetched = new Set();

export function prefetchRoute(path) {
  if (!path || prefetched.has(path)) return;
  prefetched.add(path);
  routeLoaders[path]?.();
  const src = heroImages[path];
  if (src) {
    const img = new Image();
    img.decoding = 'async';
    img.src = src;
  }
}

/**
 * After first paint, quietly warm every route's code (not its photography —
 * decoded images cost memory on modest machines) so navigation is instant.
 */
export function prefetchAllWhenIdle() {
  const run = () => Object.keys(routeLoaders).forEach((p) => routeLoaders[p]());
  if ('requestIdleCallback' in window) window.requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 2500);
}

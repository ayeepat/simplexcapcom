import { SITE } from './site';

const ALL_ITEMS = [
  { path: '/Home', key: 'nav_home' },
  { path: '/Fund', label: 'Fund' },
  { path: '/Strategy', key: 'nav_strategy' },
  { path: '/Portfolio', key: 'nav_portfolio' },
  { path: '/Team', key: 'nav_team' },
  { path: '/MarketInsights', key: 'nav_insights' },
  { path: '/ForInvestors', key: 'nav_investors' },
  { path: '/Contact', key: 'nav_contact' },
];

/** Primary navigation, in the order it reads across the navbar. */
export const NAV_ITEMS = ALL_ITEMS.filter((item) => item.path !== '/Team' || SITE.teamPage);

export const navLabel = (item, t) => item.label || t(item.key);

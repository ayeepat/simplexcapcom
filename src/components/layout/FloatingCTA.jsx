import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Cta from '@/components/shared/Cta';
import { useLanguage } from '@/lib/LanguageContext';

/**
 * Persistent route to the one action that matters. Arrives once the hero is
 * behind you, steps aside when the footer's own invitation is on screen.
 */
export default function FloatingCTA() {
  const { t } = useLanguage();
  const { pathname } = useLocation();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const footer = document.querySelector('footer');
      const footerTop = footer ? footer.getBoundingClientRect().top : Infinity;
      setVisible(window.scrollY > window.innerHeight * 0.85 && footerTop > window.innerHeight * 0.92);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, [pathname]);

  if (pathname === '/Contact') return null;

  return (
    <div
      className={`fixed bottom-6 right-6 z-40 hidden transition-[transform,opacity] duration-700 ease-out-expo sm:block ${
        visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[160%] opacity-0'
      }`}
    >
      <Cta to="/Contact" size="sm" variant="primary" aria-label={t('nav_inquire_full')} tabIndex={visible ? 0 : -1}>
        {t('nav_inquire')}
      </Cta>
    </div>
  );
}

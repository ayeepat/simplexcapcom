import React, { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { useGSAP, ScrollTrigger } from './gsap';
import { usePageTransition } from './TransitionProvider';
import { usePageIntro } from './stage';
import { setupDirectives } from './directives';
import { motionEnabled } from './env';

/**
 * Wraps every route. Announces its mount to the transition system, then —
 * once the curtain is lifting — wires up every motion directive inside it.
 * All triggers, splits and tweens are scoped here and reverted on leave.
 */
export default function PageShell({ children }) {
  const ref = useRef(null);
  const { pathname } = useLocation();
  const { pageMounted } = usePageTransition();
  const { ready, delay } = usePageIntro();

  useLayoutEffect(() => {
    pageMounted(pathname);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useGSAP(
    () => {
      if (!ready || !motionEnabled()) return;
      setupDirectives(ref.current, { introDelay: delay });
      window.__motionBooted = true;
      // Page components create their pins before this runs (child effects
      // fire first); sort + refresh so every trigger measures in DOM order.
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
    },
    { scope: ref, dependencies: [ready] }
  );

  return (
    <div ref={ref} data-page={pathname}>
      {children}
    </div>
  );
}

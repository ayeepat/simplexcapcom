import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Curtain from './Curtain';
import { ScrollTrigger } from './gsap';
import { scroller } from './scroller';
import { stage } from './stage';
import { handoff } from './handoff';
import { motionEnabled, fontsReady } from './env';
import { prefetchRoute, prefetchAllWhenIdle } from '@/lib/prefetch';

const TransitionContext = createContext({ go: () => {}, pageMounted: () => {} });

export const usePageTransition = () => useContext(TransitionContext);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Orchestrates first load and every navigation.
 *
 *   click → quick sweep covers (~0.35s) → route swaps → sweep continues out
 *   (~0.45s) while the new page's entrance plays.
 *
 * Nothing here can hold the screen hostage: if the next page is slow to
 * mount the sweep finishes anyway, and a watchdog clears the curtain if any
 * step ever stalls. Back/forward skips the sweep entirely.
 */
export default function TransitionProvider({ children }) {
  const navigate = useNavigate();
  const curtain = useRef(null);
  const [firstVisit] = useState(() => motionEnabled() && sessionStorage.getItem('sc:visited') !== '1');
  const [preloading, setPreloading] = useState(firstVisit);
  const state = useRef({
    busy: false,
    phase: 'idle', // 'covering' | 'revealing'
    pendingTo: null, // where the current sweep will land (last click wins)
    queuedTo: null, // a click that arrived while the sweep was already revealing
    preloading: firstVisit,
    awaitingMount: null, // resolver while a transition waits for the next page
    mountedKey: null,
    onFirstMount: null,
    watchdog: 0,
  });

  const goRef = useRef(null);
  const settle = useCallback(() => {
    const s = state.current;
    clearTimeout(s.watchdog);
    s.busy = false;
    s.phase = 'idle';
    s.awaitingMount = null;
    if (s.queuedTo) {
      const next = s.queuedTo;
      s.queuedTo = null;
      goRef.current?.(next);
    }
  }, []);

  const go = useCallback(
    (to) => {
      const target = typeof to === 'string' ? to : to?.pathname;
      const s = state.current;
      if (!target || s.preloading) return;
      if (target === window.location.pathname) {
        scroller.to(0);
        return;
      }
      if (!motionEnabled() || !curtain.current) {
        navigate(to);
        return;
      }
      if (s.busy) {
        // Last click wins: retarget a sweep still covering, or queue one more.
        prefetchRoute(target);
        if (s.phase === 'covering') s.pendingTo = to;
        else s.queuedTo = to;
        return;
      }
      s.busy = true;
      s.phase = 'covering';
      s.pendingTo = to;
      prefetchRoute(target);
      scroller.stop();

      // Watchdog: whatever happens, the curtain is gone within 2.5s.
      s.watchdog = setTimeout(() => {
        curtain.current?.clear();
        scroller.start();
        if (s.mountedKey) stage.reveal(s.mountedKey, 0);
        settle();
      }, 2500);

      curtain.current
        .cover()
        .then(() => {
          const mounted = new Promise((resolve) => {
            s.awaitingMount = resolve;
          });
          s.phase = 'revealing';
          const destination = s.pendingTo || to;
          const destinationPath = typeof destination === 'string' ? destination : destination?.pathname;
          if (destinationPath === window.location.pathname) s.awaitingMount(); // retargeted back to here
          else navigate(destination);
          // Reveal as soon as the page mounts — or after 700ms regardless.
          return Promise.race([mounted, wait(700)]);
        })
        .then(() => {
          s.awaitingMount = null;
          requestAnimationFrame(() => {
            ScrollTrigger.refresh();
            if (s.mountedKey) stage.reveal(s.mountedKey, 0.1);
            scroller.start();
            curtain.current?.uncover().then(settle);
          });
        });
    },
    [navigate, settle]
  );

  const pageMounted = useCallback((key) => {
    const s = state.current;
    s.mountedKey = key;
    stage.mount(key);
    scroller.reset();
    if (s.preloading) {
      s.onFirstMount?.();
      return;
    }
    if (s.awaitingMount) {
      s.awaitingMount(); // the sweep reveals this page
      return;
    }
    stage.reveal(key, 0); // back/forward, or a late mount after the sweep
  }, []);

  // First visit of the session: draw the mark while fonts and the first page
  // get ready (never more than ~1.8s), then hand off and lift.
  useEffect(() => {
    const s = state.current;
    sessionStorage.setItem('sc:visited', '1');
    if (!s.preloading || !curtain.current) {
      document.getElementById('boot')?.remove();
      prefetchAllWhenIdle();
      return;
    }

    scroller.stop();
    const firstPage = new Promise((resolve) => {
      if (s.mountedKey) resolve();
      else s.onFirstMount = resolve;
    });
    const onHome = window.location.pathname === '/Home' || window.location.pathname === '/';
    const ready = Promise.all([fontsReady(), firstPage]).then(() => (onHome ? handoff.whenReady(400) : undefined));
    const waitFor = Promise.race([ready, wait(1800)]);

    curtain.current
      .preload({ waitFor })
      .then(() =>
        curtain.current.exitPreloader({
          target: handoff.target,
          onReveal: () => {
            s.preloading = false;
            ScrollTrigger.refresh();
            if (s.mountedKey) stage.reveal(s.mountedKey, 0.15);
            scroller.start();
          },
        })
      )
      .then(() => {
        setPreloading(false);
        prefetchAllWhenIdle();
      });
  }, []);

  goRef.current = go;
  const value = useMemo(() => ({ go, pageMounted }), [go, pageMounted]);

  return (
    <TransitionContext.Provider value={value}>
      {children}
      {motionEnabled() && <Curtain ref={curtain} preloading={preloading} />}
    </TransitionContext.Provider>
  );
}

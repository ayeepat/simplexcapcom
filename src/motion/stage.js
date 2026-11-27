import { useRef, useSyncExternalStore } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * The stage tells each page *when* it is actually on screen.
 *
 * A page mounts underneath the preloader or the transition curtain, so its
 * entrance can't simply run on mount — it would play unseen. The transition
 * system calls `reveal(key)` at the exact moment the curtain starts lifting,
 * and every intro on the page keys off that.
 */
let snapshot = { key: null, ready: false, delay: 0 };
const listeners = new Set();

// Listeners run inside React's commit (a page announces itself from a layout
// effect), so one listener's failure must never escape into the page.
const emit = () =>
  listeners.forEach((fn) => {
    try {
      fn();
    } catch (error) {
      console.error(error);
    }
  });

export const stage = {
  get: () => snapshot,
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
  mount(key) {
    snapshot = { key, ready: false, delay: 0 };
    emit();
  },
  reveal(key, delay = 0) {
    if (snapshot.key !== key || snapshot.ready) return;
    snapshot = { key, ready: true, delay };
    emit();
  },
};

/**
 * `{ ready, delay }` for the page rendering this hook. Latches: once a page
 * has been revealed it stays revealed for the life of that page instance, even
 * while the next page is mounting underneath the curtain.
 */
export function usePageIntro() {
  const { pathname } = useLocation();
  const snap = useSyncExternalStore(stage.subscribe, stage.get, stage.get);
  const latched = useRef(null);
  if (!latched.current && snap.key === pathname && snap.ready) {
    latched.current = { ready: true, delay: snap.delay };
  }
  return latched.current || NOT_READY;
}

const NOT_READY = { ready: false, delay: 0 };

/** Subscribe outside React (navbar, footer) to every page reveal. */
export function onStageReveal(fn) {
  let lastKey = null;
  return stage.subscribe(() => {
    const s = stage.get();
    if (s.ready && s.key !== lastKey) {
      lastKey = s.key;
      fn(s);
    }
  });
}

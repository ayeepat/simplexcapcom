const hasWindow = typeof window !== 'undefined';

export const prefersReducedMotion = () =>
  hasWindow && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** A mouse or trackpad — magnetic and hover-led effects only make sense here. */
export const hasFinePointer = () =>
  hasWindow && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/** True once main.jsx has opted the document into the motion system. */
export const motionEnabled = () =>
  hasWindow && document.documentElement.classList.contains('js-motion');

export const supportsWebGL = () => {
  if (!hasWindow) return false;
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
};

export const fontsReady = () =>
  hasWindow && document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();

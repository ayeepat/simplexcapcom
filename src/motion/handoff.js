/**
 * Preloader → hero handoff.
 *
 * The preloader draws the Simplex mark as flat SVG. On the home page the hero
 * renders the same mark in WebGL, lying flat in exactly the same proportions.
 * The hero registers where (in viewport pixels) its flat mark sits; the
 * preloader flies its SVG to that rectangle, then the 3D mark takes over and
 * lifts into a tetrahedron. If nothing is registered the preloader simply
 * fades its mark out.
 */
export const handoff = {
  /** @type {null | { getRect: () => DOMRect | null, land: () => void }} */
  target: null,
  waiters: [],

  register(target) {
    this.target = target;
    this.waiters.splice(0).forEach((resolve) => resolve());
    return () => {
      if (this.target === target) this.target = null;
    };
  },

  /** Resolves once a target registers, or after `timeout` ms regardless. */
  whenReady(timeout) {
    if (this.target) return Promise.resolve();
    return new Promise((resolve) => {
      this.waiters.push(resolve);
      setTimeout(resolve, timeout);
    });
  },
};

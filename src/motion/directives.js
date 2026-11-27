import { gsap, SplitText } from './gsap';

/**
 * Declarative motion. Pages describe *what* moves with data attributes; this
 * module decides *how*, so every page shares one vocabulary of timing and
 * easing instead of re-inventing reveals per component.
 *
 *   data-split="lines|words|chars"  text rises through line masks
 *   data-fade="<px>"                fades up from <px> below (default 36)
 *   data-stagger="<s>"              direct children fade up in sequence
 *   data-rule="x|y"                 hairline draws in
 *   data-img                        image fades in, inner <img> settles from 1.08×
 *   data-draw                       SVG strokes draw on
 *   data-count="<n>"                number counts up (data-decimals)
 *   data-scrub-words                words brighten as you scroll through
 *   data-parallax="<speed>"         drifts against the scroll
 *
 * Modifiers: data-delay="<s>", data-start="<ScrollTrigger start>",
 * data-split-stagger="<s>" (per line/word/char), and
 * data-hero — play as part of the page's entrance instead of on scroll.
 */
export function setupDirectives(root, { introDelay = 0 } = {}) {
  const q = (selector) => Array.from(root.querySelectorAll(selector));
  const isHero = (el) => el.hasAttribute('data-hero');
  const delayOf = (el) => num(el.dataset.delay, 0) + (isHero(el) ? introDelay : 0);
  const onEnter = (el, start) =>
    isHero(el) ? undefined : { trigger: el, start: el.dataset.start || start, once: true };

  q('[data-split]').forEach((el) => {
    const mode = el.dataset.split || 'lines';
    const delay = delayOf(el);
    SplitText.create(el, {
      type: mode === 'chars' ? 'chars,words,lines' : mode === 'words' ? 'words,lines' : 'lines',
      mask: mode === 'words' ? 'words' : 'lines',
      linesClass: 'split-line',
      wordsClass: 'split-word',
      charsClass: 'split-char',
      autoSplit: true,
      onSplit(self) {
        // A data attribute, not a class: React owns className and would wipe
        // a class the moment the element re-renders with new styles.
        el.setAttribute('data-split-done', '');
        const targets = mode === 'chars' ? self.chars : mode === 'words' ? self.words : self.lines;
        return gsap.from(targets, {
          yPercent: mode === 'chars' ? 120 : 115,
          duration: mode === 'chars' ? 1.15 : 1.35,
          ease: 'reveal',
          stagger: num(el.dataset.splitStagger, mode === 'chars' ? 0.024 : mode === 'words' ? 0.05 : 0.1),
          delay,
          scrollTrigger: onEnter(el, 'top 88%'),
        });
      },
    });
  });

  q('[data-fade]').forEach((el) => {
    const distance = el.dataset.fade ? num(el.dataset.fade, 36) : 36;
    gsap.fromTo(
      el,
      { y: distance, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.3, ease: 'reveal', delay: delayOf(el), scrollTrigger: onEnter(el, 'top 92%') }
    );
  });

  q('[data-stagger]').forEach((el) => {
    gsap.fromTo(
      Array.from(el.children),
      { y: 44, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1.25,
        ease: 'reveal',
        stagger: num(el.dataset.stagger, 0.08) || 0.08,
        delay: delayOf(el),
        scrollTrigger: onEnter(el, 'top 88%'),
      }
    );
  });

  q('[data-rule]').forEach((el) => {
    const axis = el.dataset.rule === 'y' ? 'scaleY' : 'scaleX';
    gsap.fromTo(
      el,
      { [axis]: 0 },
      { [axis]: 1, duration: 1.6, ease: 'simplex', delay: delayOf(el), scrollTrigger: onEnter(el, 'top 96%') }
    );
  });

  // Compositor-only (opacity + transform): no clip-path, which repaints
  // every frame and stutters on modest GPUs.
  q('[data-img]').forEach((el) => {
    const inner = el.querySelector('img, [data-img-inner]');
    const tl = gsap.timeline({ delay: delayOf(el), scrollTrigger: onEnter(el, 'top 86%') });
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 1.1, ease: 'drift' }, 0);
    if (inner) tl.fromTo(inner, { scale: 1.08 }, { scale: 1, duration: 2, ease: 'reveal' }, 0);
  });

  q('[data-draw]').forEach((el) => {
    const shapes = el.matches('path, line, polyline, polygon, circle, rect')
      ? [el]
      : el.querySelectorAll('path, line, polyline, polygon, circle, rect');
    gsap.fromTo(
      shapes,
      { drawSVG: '0%' },
      {
        drawSVG: '100%',
        duration: num(el.dataset.duration, 1.8),
        ease: 'simplex',
        stagger: 0.12,
        delay: delayOf(el),
        scrollTrigger: onEnter(el, 'top 86%'),
      }
    );
  });

  q('[data-pop]').forEach((el) => {
    gsap.fromTo(
      el,
      { opacity: 0, scale: 0.6 },
      { opacity: 1, scale: 1, duration: 1.1, ease: 'reveal', delay: delayOf(el), scrollTrigger: onEnter(el, 'top 92%') }
    );
  });

  q('[data-count]').forEach((el) => {
    const end = num(el.dataset.count, 0);
    const decimals = num(el.dataset.decimals, 0);
    const format = (v) => v.toFixed(decimals);
    const counter = { v: 0 };
    el.textContent = format(0);
    gsap.to(counter, {
      v: end,
      duration: num(el.dataset.duration, 2.2),
      ease: 'expo.out',
      delay: delayOf(el),
      scrollTrigger: onEnter(el, 'top 92%'),
      onUpdate: () => {
        el.textContent = format(counter.v);
      },
    });
  });

  q('[data-scrub-words]').forEach((el) => {
    SplitText.create(el, {
      type: 'words',
      wordsClass: 'scrub-word',
      autoSplit: true,
      onSplit(self) {
        // A data attribute, not a class: React owns className and would wipe
        // a class the moment the element re-renders with new styles.
        el.setAttribute('data-split-done', '');
        return gsap.fromTo(
          self.words,
          { opacity: 0.14 },
          {
            opacity: 1,
            ease: 'none',
            stagger: 0.1,
            scrollTrigger: {
              trigger: el,
              start: el.dataset.start || 'top 80%',
              end: el.dataset.end || 'bottom 50%',
              scrub: true,
            },
          }
        );
      },
    });
  });

  q('[data-parallax]').forEach((el) => {
    const speed = num(el.dataset.parallax, 0.15);
    const container = el.closest('[data-parallax-root]') || el.parentElement;
    gsap.fromTo(
      el,
      { yPercent: -speed * 100 },
      {
        yPercent: speed * 100,
        ease: 'none',
        scrollTrigger: { trigger: container, start: 'top bottom', end: 'bottom top', scrub: true },
      }
    );
  });
}

function num(value, fallback) {
  const n = parseFloat(value);
  return Number.isFinite(n) ? n : fallback;
}

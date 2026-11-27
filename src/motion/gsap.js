import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { CustomEase } from 'gsap/CustomEase';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, useGSAP);

// The motion vocabulary. Every animation on the site draws from these four
// curves so the whole experience moves with one consistent "weight".
//   reveal  — fast departure, long settle (type, images, entrances)
//   simplex — measured in-out for things that travel (curtains, handoffs)
//   drift   — gentle in-out for ambient loops
CustomEase.create('reveal', '0.16, 1, 0.3, 1');
CustomEase.create('simplex', '0.7, 0, 0.2, 1');
CustomEase.create('drift', '0.45, 0, 0.55, 1');

gsap.defaults({ ease: 'reveal', duration: 1 });

ScrollTrigger.config({
  // Mobile URL-bar show/hide resizes the viewport constantly; recalculating
  // every trigger on each of those is what makes many sites stutter on iOS.
  ignoreMobileResize: true,
});

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase, useGSAP };

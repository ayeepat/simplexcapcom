import React, { useEffect, useRef } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '@/motion/gsap';
import { handoff } from '@/motion/handoff';
import { usePageIntro } from '@/motion/stage';
import { motionEnabled, hasFinePointer } from '@/motion/env';
import { MarkRenderer } from '@/brand/extrude';

// Resting three-quarter view: turned enough to read as a solid, never so far
// that the mark stops reading as the mark.
const REST = { yaw: -0.5, pitch: 0.2 };

/**
 * The home hero's 3D mark. Lands flat (identical to the preloader's SVG),
 * then gains depth and turns to its resting angle; afterwards it sways
 * slightly, leans toward the pointer and turns as the hero scrolls away.
 * Renders only while on screen.
 */
export default function MarkObject({ heroRef, className = '' }) {
  const box = useRef(null);
  const canvas = useRef(null);
  const renderer = useRef(null);
  const pose = useRef({ depth: 0, yaw: 0, pitch: 0, live: 0, scroll: 0 });
  const flags = useRef({ handoffPending: false, introStarted: false });
  const intro = usePageIntro();

  const playIntro = (delay = 0, fadeIn = false) => {
    if (flags.current.introStarted) return;
    flags.current.introStarted = true;
    const p = pose.current;
    const tl = gsap.timeline({ delay });
    if (fadeIn) tl.fromTo(canvas.current, { opacity: 0 }, { opacity: 1, duration: 0.6, ease: 'drift' }, 0);
    else tl.set(canvas.current, { opacity: 1 }, 0);
    tl.to(p, { depth: 1, duration: 1.5, ease: 'simplex' }, 0.05)
      .to(p, { yaw: REST.yaw, pitch: REST.pitch, duration: 1.7, ease: 'simplex' }, 0.1)
      .to(p, { live: 1, duration: 1.4, ease: 'drift' }, 0.9);
  };

  useEffect(() => {
    const r = new MarkRenderer(canvas.current);
    renderer.current = r;
    const animated = motionEnabled();

    const fit = () => {
      if (!box.current) return;
      const w = box.current.clientWidth;
      const h = box.current.clientHeight;
      r.resize(w, h, w * 0.64, Math.min(window.devicePixelRatio || 1, 2));
      if (!animated) draw();
    };
    const draw = () => {
      const p = pose.current;
      Object.assign(r.state, { depth: p.depth, yaw: p.yaw, pitch: p.pitch, sheen: p.depth });
      r.render();
    };

    if (!animated) {
      // Reduced motion: the same object, resting and still.
      Object.assign(pose.current, { depth: 1, yaw: REST.yaw, pitch: REST.pitch });
      fit();
      canvas.current.style.opacity = '1';
      const ro = new ResizeObserver(fit);
      ro.observe(box.current);
      return () => ro.disconnect();
    }

    fit();
    draw();
    const ro = new ResizeObserver(() => {
      fit();
      draw();
    });
    ro.observe(box.current);

    let visible = true;
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(box.current);

    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.ty = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (hasFinePointer()) window.addEventListener('pointermove', onMove, { passive: true });

    let time = 0;
    const tick = (_t, deltaMs) => {
      if (!visible) return;
      const dt = Math.min(deltaMs / 1000, 0.05);
      time += dt;
      const ease = 1 - Math.exp(-dt * 4);
      pointer.x += (pointer.tx - pointer.x) * ease;
      pointer.y += (pointer.ty - pointer.y) * ease;
      const p = pose.current;
      const sway = p.live;
      r.state.depth = p.depth;
      r.state.sheen = p.depth;
      r.state.yaw = p.yaw + sway * (Math.sin(time * 0.5) * 0.08 + pointer.x * 0.28) - p.scroll * 0.7;
      r.state.pitch = p.pitch + sway * (Math.sin(time * 0.37) * 0.04 + pointer.y * 0.18) + p.scroll * 0.25;
      r.render();
    };
    gsap.ticker.add(tick);

    const unregister = handoff.register({
      getRect: () => {
        flags.current.handoffPending = true;
        return r.flatRect();
      },
      land: () => playIntro(0),
    });

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      io.disconnect();
      unregister();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Arrived without the preloader (navigation, repeat visit): fade in, then form.
  useEffect(() => {
    if (!intro.ready || !motionEnabled() || flags.current.handoffPending) return;
    playIntro(intro.delay + 0.1, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [intro.ready]);

  useGSAP(
    () => {
      if (!intro.ready || !motionEnabled()) return;
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          pose.current.scroll = self.progress;
        },
      });
    },
    { dependencies: [intro.ready] }
  );

  return (
    <div ref={box} className={className} aria-hidden="true">
      <canvas ref={canvas} className="block h-full w-full opacity-0" />
    </div>
  );
}

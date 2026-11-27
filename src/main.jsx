import React from 'react';
import ReactDOM from 'react-dom/client';
import App from '@/App.jsx';
import '@/index.css';
import { gsap, ScrollTrigger } from '@/motion/gsap';

// Dev-only handles for inspecting the motion system from the console.
if (import.meta.env.DEV) Object.assign(window, { __gsap: gsap, __ScrollTrigger: ScrollTrigger });

// Opt the document into the motion system before the first render. Without
// this class every directive's starting state is ignored and content simply
// shows — the guaranteed fallback for reduced-motion visitors.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduce) {
  document.documentElement.classList.add('js-motion');
  // Failsafe: if the motion system ever fails to boot, never leave content
  // hidden behind its pre-animation state.
  window.setTimeout(() => {
    if (!window.__motionBooted) {
      document.documentElement.classList.remove('js-motion');
      document.getElementById('boot')?.remove();
    }
  }, 9000);
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);

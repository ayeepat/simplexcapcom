import React from 'react';
import { useLocation } from 'react-router-dom';
import Cta from '@/components/shared/Cta';

export default function PageNotFound() {
  const location = useLocation();
  const pageName = location.pathname.substring(1);

  return (
    <section data-theme="dark" className="relative flex min-h-[100svh] items-center bg-ink-950 text-paper">
      <div className="container-x pt-[var(--nav-h)]">
        <h1 data-split data-hero className="font-display text-[clamp(5rem,16vw,11rem)] font-medium leading-none tracking-tight">
          404
        </h1>
        <div className="mt-10 max-w-md">
          <h2 data-fade data-hero data-delay="0.25" className="mb-3 font-display text-2xl">
            Page Not Found
          </h2>
          <p data-fade data-hero data-delay="0.35" className="mb-10 leading-relaxed text-paper/60">
            The page <span className="text-paper">&ldquo;{pageName}&rdquo;</span> could not be found.
          </p>
          <div data-fade data-hero data-delay="0.45">
            <Cta to="/Home" variant="ghost-inverse">
              Go Home
            </Cta>
          </div>
        </div>
      </div>
    </section>
  );
}

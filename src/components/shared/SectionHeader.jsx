import React from 'react';

/**
 * Section intro: a serif headline whose lines rise into place, with an
 * optional description beside it (left layout) or beneath it (centred).
 */
export default function SectionHeader({ title, description, align = 'left', invert = false, className = '' }) {
  const titleColor = invert ? 'text-paper' : 'text-ink-900';
  const bodyColor = invert ? 'text-paper/60' : 'text-ink-500';

  if (align === 'center') {
    return (
      <header className={`mx-auto mb-14 max-w-3xl text-center lg:mb-20 ${className}`}>
        <h2 data-split className={`font-display text-display-md font-medium ${titleColor}`}>
          {title}
        </h2>
        {description && (
          <p data-fade data-delay="0.15" className={`mx-auto mt-5 max-w-xl text-lg leading-relaxed ${bodyColor}`}>
            {description}
          </p>
        )}
      </header>
    );
  }

  return (
    <header className={`mb-14 grid grid-cols-1 items-end gap-6 lg:mb-20 lg:grid-cols-12 lg:gap-10 ${className}`}>
      <h2 data-split className={`font-display text-display-md font-medium lg:col-span-8 ${titleColor}`}>
        {title}
      </h2>
      {description && (
        <p data-fade data-delay="0.2" className={`leading-relaxed lg:col-span-4 ${bodyColor}`}>
          {description}
        </p>
      )}
    </header>
  );
}

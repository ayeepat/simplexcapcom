import React from 'react';

/**
 * Grid of value-add pillars. Each cell floods with ink from the baseline on
 * hover — the same gesture as the buttons.
 */
export default function ValueGrid({ items, columns = 3 }) {
  const cols = columns === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <div data-stagger="0.07" className={`grid grid-cols-1 border-l border-t border-ink-900/10 ${cols}`}>
      {items.map((item) => (
        <article
          key={item.title}
          className="group relative isolate flex min-h-[14rem] flex-col justify-end overflow-hidden border-b border-r border-ink-900/10 p-8 lg:min-h-[16rem] lg:p-10"
        >
          <span
            aria-hidden="true"
            className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-ink-950 transition-transform duration-700 ease-out-expo group-hover:scale-y-100"
          />
          <h3 className="font-display text-display-sm text-ink-900 transition-colors duration-500 group-hover:text-paper">
            {item.title}
          </h3>
          <p className="mt-4 leading-relaxed text-ink-500 transition-colors duration-500 group-hover:text-paper/65">
            {item.description}
          </p>
        </article>
      ))}
    </div>
  );
}

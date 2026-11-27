import React, { useRef } from 'react';
import TLink from '@/motion/TLink';
import { useMagnetic } from '@/motion/useMagnetic';

const VARIANTS = {
  primary: {
    base: 'bg-ink-900 text-paper',
    fill: 'bg-tiffany-700',
    text: '',
  },
  inverse: {
    base: 'bg-paper text-ink-900',
    fill: 'bg-tiffany',
    text: '',
  },
  ghost: {
    base: 'text-ink-900 shadow-[inset_0_0_0_1px_rgba(20,24,27,0.25)]',
    fill: 'bg-ink-900',
    text: 'group-hover:text-paper group-focus-visible:text-paper',
  },
  'ghost-inverse': {
    base: 'text-paper shadow-[inset_0_0_0_1px_rgba(250,248,243,0.3)]',
    fill: 'bg-paper',
    text: 'group-hover:text-ink-900 group-focus-visible:text-ink-900',
  },
};

const SIZES = {
  md: 'gap-4 px-7 py-[1.05rem] text-[12.5px]',
  lg: 'gap-5 px-9 py-6 text-[13px]',
  sm: 'gap-3 px-5 py-3 text-[11.5px]',
};

/**
 * Square-cut editorial button. Hover: a fill rises from the baseline, the
 * label rolls to a fresh copy, and the arrow exits up-right as its twin
 * arrives from below-left. Magnetic on precise pointers.
 */
export default function Cta({
  to,
  href,
  onClick,
  type = 'button',
  children,
  variant = 'primary',
  size = 'md',
  magnetic = true,
  className = '',
  disabled = false,
  icon = true,
  ...rest
}) {
  const ref = useRef(null);
  const innerRef = useRef(null);
  useMagnetic(ref, { enabled: magnetic && !disabled, strength: 0.22, innerRef, innerStrength: 0.12 });

  const v = VARIANTS[variant] || VARIANTS.primary;
  const label = typeof children === 'string' ? children : null;
  const classes = `group relative isolate inline-flex select-none items-center justify-center overflow-hidden font-sans font-medium uppercase tracking-[0.14em] transition-[color,opacity] duration-500 disabled:pointer-events-none disabled:opacity-40 ${v.base} ${SIZES[size]} ${className}`;

  const content = (
    <>
      <span
        aria-hidden="true"
        className={`absolute inset-0 -z-10 translate-y-[101%] transition-transform duration-700 ease-out-expo group-hover:translate-y-0 group-focus-visible:translate-y-0 ${v.fill}`}
      />
      <span ref={innerRef} className={`relative inline-flex items-center gap-[inherit] transition-colors duration-500 ${v.text}`}>
        {label ? (
          <span className="roll">
            <span data-text={label}>{label}</span>
          </span>
        ) : (
          children
        )}
        {icon && <Arrow />}
      </span>
    </>
  );

  if (to) {
    return (
      <TLink ref={ref} to={to} onClick={onClick} className={classes} {...rest}>
        {content}
      </TLink>
    );
  }
  if (href) {
    return (
      <a ref={ref} href={href} onClick={onClick} className={classes} {...rest}>
        {content}
      </a>
    );
  }
  return (
    <button ref={ref} type={type} onClick={onClick} disabled={disabled} className={classes} {...rest}>
      {content}
    </button>
  );
}

/** Arrow that swaps for its twin on hover. */
export function Arrow({ className = 'h-[0.95em] w-[0.95em]' }) {
  const path = 'M4 12L12 4M12 4H5.5M12 4V10.5';
  return (
    <span aria-hidden="true" className={`relative inline-block overflow-hidden ${className}`}>
      <svg viewBox="0 0 16 16" fill="none" className="absolute inset-0 h-full w-full transition-transform duration-700 ease-out-expo group-hover:-translate-y-full group-hover:translate-x-full">
        <path d={path} stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      </svg>
      <svg viewBox="0 0 16 16" fill="none" className="absolute inset-0 h-full w-full -translate-x-full translate-y-full transition-transform duration-700 ease-out-expo group-hover:translate-x-0 group-hover:translate-y-0">
        <path d={path} stroke="currentColor" strokeWidth="1.4" strokeLinecap="square" />
      </svg>
    </span>
  );
}

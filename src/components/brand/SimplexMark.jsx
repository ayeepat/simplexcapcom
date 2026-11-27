import React, { forwardRef } from 'react';
import { MARK_VIEWBOX, FACE_NAMES, facePath } from '@/brand/mark';

/**
 * The Simplex Capital mark as live vector — crisp at any size, colourable via
 * `currentColor`, and drawable stroke-by-stroke.
 */
const SimplexMark = forwardRef(function SimplexMark({ className = '', title = 'Simplex Capital', decorative = false, ...rest }, ref) {
  return (
    <svg
      ref={ref}
      viewBox={MARK_VIEWBOX}
      className={className}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : title}
      aria-hidden={decorative || undefined}
      {...rest}
    >
      {FACE_NAMES.map((name) => (
        <path key={name} d={facePath(name)} fillRule="evenodd" fill="currentColor" />
      ))}
    </svg>
  );
});

export default SimplexMark;

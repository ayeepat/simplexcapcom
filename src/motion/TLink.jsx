import React, { forwardRef } from 'react';
import { Link } from 'react-router-dom';
import { usePageTransition } from './TransitionProvider';
import { prefetchRoute } from '@/lib/prefetch';

/**
 * Drop-in replacement for react-router's <Link> that routes through the
 * curtain transition and warms the destination on hover/focus/touch.
 * Modifier-clicks and new-tab links behave natively.
 */
const TLink = forwardRef(function TLink({ to, onClick, onMouseEnter, onFocus, onTouchStart, children, ...rest }, ref) {
  const { go } = usePageTransition();
  const path = typeof to === 'string' ? to : to?.pathname;
  const warm = () => prefetchRoute(path);

  return (
    <Link
      ref={ref}
      to={to}
      {...rest}
      onMouseEnter={(e) => {
        warm();
        onMouseEnter?.(e);
      }}
      onFocus={(e) => {
        warm();
        onFocus?.(e);
      }}
      onTouchStart={(e) => {
        warm();
        onTouchStart?.(e);
      }}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) return;
        if (rest.target && rest.target !== '_self') return;
        e.preventDefault();
        go(to);
      }}
    >
      {children}
    </Link>
  );
});

export default TLink;

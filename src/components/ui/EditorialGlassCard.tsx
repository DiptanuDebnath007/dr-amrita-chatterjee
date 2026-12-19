import React, { useCallback, useEffect, useRef } from 'react';
import './EditorialGlassCard.css';

export type EditorialGlassVariant =
  | 'card'
  | 'section'
  | 'pill'
  | 'burgundy'
  | 'clear-rim';

type PolymorphicTag = 'div' | 'article' | 'section' | 'aside' | 'footer' | 'figure' | 'nav';

export interface EditorialGlassCardProps extends React.HTMLAttributes<HTMLElement> {
  as?: PolymorphicTag;
  variant?: EditorialGlassVariant;
  interactive?: boolean;
  disabledMotion?: boolean;
  children: React.ReactNode;
}

/**
 * Reusable Two-Layer Architectural Glass Container (60fps GPU-composited):
 * - Outer Rim: Delicate liquid-glass specular refraction rim via masked ::before
 *   with rAF-throttled desktop pointer glint (--mx, --my).
 * - Inner Core: Calm warm ivory / blush / burgundy frosted interior meeting WCAG 2.1 AA.
 */
export const EditorialGlassCard: React.FC<EditorialGlassCardProps> = ({
  as: Component = 'div',
  variant = 'card',
  interactive = true,
  disabledMotion = false,
  className = '',
  children,
  onMouseMove,
  onMouseEnter,
  onMouseLeave,
  ...rest
}) => {
  const elRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number>(0);
  const pendingCoords = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    return () => {
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const canTrackPointer = useCallback(() => {
    if (!interactive || disabledMotion || typeof window === 'undefined') return false;
    if (!window.matchMedia) return false;
    return window.matchMedia('(min-width: 768px) and (pointer: fine)').matches;
  }, [interactive, disabledMotion]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    onMouseMove?.(e);
    if (!canTrackPointer() || !elRef.current) return;

    const rect = elRef.current.getBoundingClientRect();
    pendingCoords.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };

    if (!rafRef.current) {
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        if (elRef.current && pendingCoords.current) {
          elRef.current.style.setProperty('--mx', `${pendingCoords.current.x.toFixed(1)}px`);
          elRef.current.style.setProperty('--my', `${pendingCoords.current.y.toFixed(1)}px`);
          elRef.current.style.setProperty('--glint-opacity', '1');
        }
      });
    }
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLElement>) => {
    onMouseEnter?.(e);
    if (canTrackPointer() && elRef.current) {
      elRef.current.style.setProperty('--glint-opacity', '1');
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLElement>) => {
    onMouseLeave?.(e);
    if (elRef.current) {
      elRef.current.style.setProperty('--glint-opacity', '0');
    }
  };

  const Tag = Component as React.ElementType;

  return (
    <Tag
      ref={elRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`editorial-glass editorial-glass--${variant} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
};

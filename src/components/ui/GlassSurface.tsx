import React, { useId } from 'react';
import { EditorialGlassCard } from './EditorialGlassCard';

interface GlassSurfaceProps {
  children: React.ReactNode;
  borderRadius?: number;
  refraction?: boolean;
  className?: string;
}

/**
 * Optical liquid-glass surface primitive (inspired by React Bits GlassSurface)
 * designed for the floating full-pill Top Navigation Bar and Hero credential pill.
 * Uses subtle optical edge refraction on capable desktop browsers and degrades
 * cleanly to pure frosted glass on mobile or reduced-motion.
 */
export const GlassSurface: React.FC<GlassSurfaceProps> = ({
  children,
  borderRadius = 999,
  refraction = false,
  className = '',
}) => {
  const filterId = useId().replace(/:/g, '');

  return (
    <EditorialGlassCard
      variant="pill"
      disabledMotion={!refraction}
      style={{
        borderRadius: `${borderRadius}px`,
      }}
      className={`relative overflow-hidden ${className}`}
    >
      {/* Lightweight optical liquid shimmer layer active on desktop refraction */}
      {refraction && (
        <>
          <svg
            aria-hidden="true"
            width="0"
            height="0"
            className="pointer-events-none absolute h-0 w-0"
          >
            <defs>
              <filter id={`glass-refract-${filterId}`} x="-5%" y="-5%" width="110%" height="110%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency="0.012 0.04"
                  numOctaves="2"
                  seed="7"
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale="6"
                  xChannelSelector="R"
                  yChannelSelector="G"
                />
              </filter>
            </defs>
          </svg>
          <span
            aria-hidden="true"
            style={{
              borderRadius: `${borderRadius}px`,
              filter: `url(#glass-refract-${filterId})`,
              background:
                'linear-gradient(108deg, rgba(255,255,255,0.46) 0%, rgba(247,236,233,0.12) 42%, rgba(200,138,46,0.09) 68%, rgba(255,252,248,0.42) 100%)',
            }}
            className="pointer-events-none absolute inset-0 opacity-75"
          />
        </>
      )}

      <div className="relative z-10 h-full w-full">{children}</div>
    </EditorialGlassCard>
  );
};

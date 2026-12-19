import React, { useRef, useState } from 'react';
import { BadgeCheck } from 'lucide-react';
import { SITE_DATA } from '../../data/siteData';
import { EditorialGlassCard } from './EditorialGlassCard';

interface PortraitFrameProps {
  className?: string;
  reducedMotion?: boolean;
}

/**
 * Editorial Arched Portrait Frame with Liquid-Glass Outer Perimeter ONLY:
 * - Exact source path: /images/dr-amrita-chatterjee.png (public/images/dr-amrita-chatterjee.png)
 * - ZERO mix-blend-mode, ZERO frosted glass or blur over her face/white coat
 * - Outer arch perimeter wrapped in EditorialGlassCard variant="clear-rim"
 * - Caption plate & floating verified badge sit cleanly outside the portrait silhouette
 */
export const PortraitFrame: React.FC<PortraitFrameProps> = ({
  className = '',
  reducedMotion = false,
}) => {
  const [imageMissing, setImageMissing] = useState(false);
  const frameRef = useRef<HTMLElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reducedMotion || !frameRef.current) return;
    if (window.matchMedia && !window.matchMedia('(pointer: fine)').matches) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 4.5, ry: px * 4.8 });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 });
  };

  return (
    <figure
      ref={frameRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`card-perspective relative mx-auto w-full max-w-[435px] ${className}`}
    >
      <div
        className="preserve-3d relative will-change-transform"
        style={{
          transform: reducedMotion
            ? undefined
            : `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transition:
            tilt.rx === 0 && tilt.ry === 0
              ? 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)'
              : 'transform 140ms ease-out',
        }}
      >
        {/* Subtle outer liquid-glass arch halo ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-3 rounded-t-[238px] rounded-b-[30px] border border-white/75 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-5 bottom-12 hidden h-28 w-28 rounded-full border border-[#C88A2E]/35 sm:block"
        />

        {/* Floating frosted glass verified badge elevated in Z-depth (outside portrait coat) */}
        <div
          aria-hidden="true"
          style={{ transform: 'translateZ(26px)' }}
          className="pointer-events-none absolute -left-5 top-20 z-30 hidden sm:block"
        >
          <EditorialGlassCard
            variant="pill"
            disabledMotion={reducedMotion}
            className="inline-flex items-center gap-2 px-4 py-2"
          >
            <BadgeCheck className="h-4 w-4 text-[#6D1D34] stroke-[2]" />
            <span className="text-[11px] font-semibold tracking-wide text-[#1F1816]">
              {SITE_DATA.social.metrics.followers} Verified Community
            </span>
          </EditorialGlassCard>
        </div>

        {/* Liquid-Glass Perimeter Ring ONLY — Portrait Interior stays 100% Crystal Clear */}
        <EditorialGlassCard
          variant="clear-rim"
          disabledMotion={reducedMotion}
          className="overflow-hidden rounded-t-[220px] rounded-b-[24px]"
        >
          <div
            className="relative aspect-[4/5] w-full overflow-hidden"
            style={{
              background:
                'radial-gradient(ellipse at 50% 34%, #FAF6F1 0%, #F5E7E1 56%, #EBDCD2 100%)',
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-0 top-4 rounded-t-[200px] border border-b-0 border-[#C88A2E]/25"
            />

            {!imageMissing ? (
              <img
                src={SITE_DATA.profile.portrait.src}
                alt={SITE_DATA.profile.portrait.alt}
                width={1598}
                height={2000}
                loading="eager"
                decoding="async"
                onError={() => setImageMissing(true)}
                className="relative z-10 h-full w-full object-contain object-bottom"
              />
            ) : (
              <div className="flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#F7ECE9] via-[#FAF6F1] to-[#EFE6DC] px-8 py-12 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#C88A2E]/50 bg-[#FAF6F1] font-serif text-lg italic text-[#6D1D34]">
                  AC
                </span>
                <p className="font-serif text-2xl text-[#1F1816]">
                  {SITE_DATA.profile.fullName}
                </p>
                <p className="text-xs text-[#5C514E]">
                  {SITE_DATA.profile.qualificationsString}
                </p>
              </div>
            )}
          </div>

          {/* Frosted Warm Ivory editorial plate cleanly below the portrait */}
          <figcaption className="flex items-center justify-between gap-4 border-t border-white/70 bg-[#FAF6F1]/78 px-5 py-4 backdrop-blur-md">
            <div>
              <p className="font-serif text-lg font-medium leading-tight text-[#1F1816]">
                {SITE_DATA.profile.fullName}
              </p>
              <p className="mt-0.5 text-xs text-[#5C514E]">
                {SITE_DATA.profile.qualificationsString} · {SITE_DATA.profile.country}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-[#E5D8CC] bg-[#F7ECE9]/90 px-3 py-1 text-[11px] font-medium text-[#6D1D34]">
              {SITE_DATA.profile.brandName}
            </span>
          </figcaption>
        </EditorialGlassCard>
      </div>
    </figure>
  );
};

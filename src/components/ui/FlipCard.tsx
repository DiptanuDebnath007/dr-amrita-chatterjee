import React from 'react';
import { motion } from 'framer-motion';
import { EditorialGlassCard } from './EditorialGlassCard';

interface FlipCardProps {
  isFlipped: boolean;
  onFlip: () => void;
  frontContent: React.ReactNode;
  backContent: React.ReactNode;
  reducedMotion?: boolean;
  minHeightClass?: string;
  paddingClass?: string;
}

/**
 * Reusable 3D Perspective FlipCard styled with our unified two-layer glass architecture:
 * - Front Face: Liquid-glass rim + Warm Ivory frosted interior
 * - Back Face: Frosted Deep Burgundy glass (rgba(109, 29, 52, 0.90) + blur(16px))
 *   with warm champagne-gold & pearl liquid rim
 */
export const FlipCard: React.FC<FlipCardProps> = ({
  isFlipped,
  onFlip,
  frontContent,
  backContent,
  reducedMotion = false,
  minHeightClass = 'min-h-[380px]',
  paddingClass = 'p-6 sm:p-8',
}) => {
  return (
    <div className="card-perspective w-full">
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={
          reducedMotion
            ? { duration: 0 }
            : { duration: 0.68, ease: [0.22, 1, 0.36, 1] }
        }
        className="preserve-3d grid w-full"
      >
        {/* FRONT FACE — Warm Ivory Frosted Glass + Liquid Rim */}
        <div
          onClick={onFlip}
          role="presentation"
          className={`backface-hidden col-start-1 row-start-1 cursor-pointer ${
            isFlipped ? 'pointer-events-none' : ''
          }`}
        >
          <EditorialGlassCard
            as="article"
            variant="card"
            disabledMotion={reducedMotion || isFlipped}
            className={`flex h-full flex-col justify-between rounded-[28px] ${minHeightClass} ${paddingClass}`}
          >
            {frontContent}
          </EditorialGlassCard>
        </div>

        {/* BACK FACE — Frosted Deep Burgundy Glass + Warm Gold/Pearl Liquid Rim */}
        <div
          onClick={onFlip}
          role="presentation"
          style={{ transform: 'rotateY(180deg)' }}
          className={`backface-hidden col-start-1 row-start-1 cursor-pointer ${
            !isFlipped ? 'pointer-events-none' : ''
          }`}
        >
          <EditorialGlassCard
            as="article"
            variant="burgundy"
            disabledMotion={reducedMotion || !isFlipped}
            className={`flex h-full flex-col justify-between rounded-[28px] text-[#FAF6F1] ${minHeightClass} ${paddingClass}`}
          >
            {backContent}
          </EditorialGlassCard>
        </div>
      </motion.div>
    </div>
  );
};

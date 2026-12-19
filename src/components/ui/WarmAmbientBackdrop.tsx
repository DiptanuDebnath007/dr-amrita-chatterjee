import React from 'react';

interface WarmAmbientBackdropProps {
  reducedMotion: boolean;
}

/**
 * Fixed, ultra-soft warm organic ambient canvas behind the entire page so every
 * frosted glass core and liquid-glass rim visibly catches and diffuses gentle
 * warm tonal shifts as the user scrolls. Strictly ivory/blush/sand/champagne.
 */
export const WarmAmbientBackdrop: React.FC<WarmAmbientBackdropProps> = ({
  reducedMotion,
}) => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#FAF6F1]"
    >
      {/* Upper-right soft blush wash */}
      <div
        className={`absolute -right-[12vw] -top-[10vh] h-[68vh] w-[62vw] rounded-full opacity-90 will-change-transform ${
          reducedMotion ? '' : 'ambient-drift-a'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(244, 224, 217, 0.82) 0%, rgba(247, 236, 233, 0.45) 48%, rgba(250, 246, 241, 0) 76%)',
        }}
      />

      {/* Mid-left warm sand & champagne glow */}
      <div
        className={`absolute -left-[14vw] top-[28vh] h-[72vh] w-[58vw] rounded-full opacity-90 will-change-transform ${
          reducedMotion ? '' : 'ambient-drift-b'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(245, 230, 211, 0.78) 0%, rgba(239, 229, 216, 0.44) 50%, rgba(250, 246, 241, 0) 76%)',
        }}
      />

      {/* Lower-right whisper blush-rose depth */}
      <div
        className={`absolute -bottom-[14vh] right-[6vw] h-[66vh] w-[56vw] rounded-full opacity-85 will-change-transform ${
          reducedMotion ? '' : 'ambient-drift-c'
        }`}
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(241, 221, 215, 0.74) 0%, rgba(247, 236, 233, 0.4) 52%, rgba(250, 246, 241, 0) 78%)',
        }}
      />

      {/* Center subtle champagne sunbeam ribbon */}
      <div
        className="absolute left-1/2 top-1/2 h-[80vh] w-[85vw] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(ellipse at 48% 46%, rgba(245, 230, 211, 0.45) 0%, rgba(250, 246, 241, 0) 70%)',
        }}
      />

      {/* Ultra-fine tactile editorial linen grain */}
      <div className="editorial-grain absolute inset-0 opacity-75" />
    </div>
  );
};

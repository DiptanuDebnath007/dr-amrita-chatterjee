import { useEffect, useState } from 'react';

/**
 * Enables desktop optical refraction and pointer-tracked liquid glass glints ONLY on
 * fine-pointer desktop viewports (>= 768px) when reduced motion is not preferred.
 */
export function useCanRefract(reducedMotion: boolean): boolean {
  const [canRefract, setCanRefract] = useState(false);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined' || !window.matchMedia) {
      setCanRefract(false);
      return;
    }

    const desktopQuery = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const update = () => setCanRefract(desktopQuery.matches);
    update();

    desktopQuery.addEventListener('change', update);
    return () => desktopQuery.removeEventListener('change', update);
  }, [reducedMotion]);

  return canRefract;
}

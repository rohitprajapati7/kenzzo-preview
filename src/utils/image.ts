import type { ImageAsset } from '@/types/common';

/**
 * Builds an `ImageAsset` from width variants saved as `${base}-${width}.webp`.
 * Example: responsiveImage('/images/programs/cardio', [480, 960], [4, 5], 'Rowing machine')
 */
export function responsiveImage(base: string, widths: number[], aspect: [number, number], alt: string): ImageAsset {
  const sorted = [...widths].sort((a, b) => a - b);
  const largest = sorted[sorted.length - 1];
  return {
    src: `${base}-${sorted[0]}.webp`,
    srcSet: sorted.map((w) => `${base}-${w}.webp ${w}w`).join(', '),
    alt,
    width: largest,
    height: Math.round((largest * aspect[1]) / aspect[0]),
  };
}

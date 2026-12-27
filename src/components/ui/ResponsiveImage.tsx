import type { ImgHTMLAttributes } from 'react';
import type { ImageAsset } from '@/types/common';

interface ResponsiveImageProps extends Omit<
  ImgHTMLAttributes<HTMLImageElement>,
  'src' | 'srcSet' | 'alt' | 'width' | 'height'
> {
  image: ImageAsset;
  /** Layout width hint for the browser, e.g. "(min-width: 1024px) 33vw, 100vw". */
  sizes?: string;
  /** Above-the-fold images: load eagerly with high priority. */
  priority?: boolean;
  /** Set when the image is purely decorative and already described by nearby text. */
  decorative?: boolean;
}

export function ResponsiveImage({ image, sizes = '100vw', priority, decorative, ...rest }: ResponsiveImageProps) {
  return (
    <img
      src={image.src}
      srcSet={image.srcSet}
      sizes={image.srcSet ? sizes : undefined}
      alt={decorative ? '' : image.alt}
      width={image.width}
      height={image.height}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      {...rest}
    />
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { thumbUrl, type ThumbSize } from '@/lib/imageVariants';

type Props = Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string;
  size: ThumbSize;
};

/**
 * A product picture served through the resize route, falling back to the
 * original bucket URL if the variant cannot be produced (new upload with an
 * unexpected name, resize route down). The fallback is immediate, so a card
 * never shows the placeholder because of a missing thumbnail.
 */
export default function ProductThumb({ src, size, onError, ...rest }: Props) {
  const [useOriginal, setUseOriginal] = useState(false);
  useEffect(() => { setUseOriginal(false); }, [src]);
  const thumb = thumbUrl(src, size);
  const current = useOriginal ? src : thumb;
  return (
    <img
      {...rest}
      src={current}
      onError={event => {
        if (!useOriginal && thumb !== src) { setUseOriginal(true); return; }
        onError?.(event);
      }}
    />
  );
}

'use client';

import Image from 'next/image';
import { useCallback, useMemo, useState } from 'react';
import { slotDimensions } from '@/lib/dubai/images';

export default function DubaiImage({
  slot,
  alt = '',
  priority = false,
  loading,
  className = '',
  sizes = '100vw',
  layout = 'intrinsic',
  fill = false,
  width,
  height,
  style,
  objectPosition,
  fit = 'contain',
}) {
  const [src, setSrc] = useState(slot?.primary || slot?.fallback || '');
  const [failed, setFailed] = useState(false);

  const dims = useMemo(() => {
    const fromSlot = slotDimensions(slot, src);
    if (width && height) return { w: width, h: height };
    return fromSlot;
  }, [slot, src, width, height]);

  const onError = useCallback(() => {
    if (slot?.fallback && src !== slot.fallback) {
      setSrc(slot.fallback);
      return;
    }
    setFailed(true);
  }, [slot, src]);

  if (!src || failed) {
    return (
      <div
        className={`dx-img-fallback ${className}`}
        aria-hidden={!alt}
        role={alt ? 'img' : undefined}
        aria-label={alt || undefined}
      />
    );
  }

  const useFill = layout === 'fill' || fill;

  if (useFill) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        loading={priority ? undefined : loading}
        sizes={sizes}
        className={className}
        style={{ objectFit: fit, objectPosition, ...style }}
        onError={onError}
      />
    );
  }

  if (!dims) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={className}
        style={{ objectFit: fit, objectPosition, ...style }}
        onError={onError}
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={dims.w}
      height={dims.h}
      priority={priority}
      sizes={sizes}
      className={`dx-img-intrinsic ${className}`.trim()}
      style={{ width: '100%', height: 'auto', maxWidth: '100%', ...style }}
      onError={onError}
    />
  );
}
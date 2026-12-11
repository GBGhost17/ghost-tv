import { useState, type CSSProperties } from 'react';
import { posterFallback } from '../styles/resources';

interface PosterImageProps {
  src: string;
  alt: string;
  style?: CSSProperties;
}

/**
 * Movie poster that swaps to a bundled placeholder if the remote image
 * cannot be loaded. Keeps cards looking intact when upstream hosts fail.
 */
export function PosterImage({ src, alt, style }: PosterImageProps) {
  // Remember which URL failed rather than using a boolean, so a new `src`
  // automatically gets a fresh chance to load without an extra effect.
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const failed = failedSrc === src;

  return (
    <img
      src={failed ? posterFallback : src}
      alt={alt}
      onError={() => setFailedSrc(src)}
      style={style}
    />
  );
}

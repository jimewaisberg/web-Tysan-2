import React, { useEffect, useMemo, useState } from 'react';
import './ImageWithFallback.css';

/**
 * Renders an <img> and, if it fails to load, shows a placeholder with "IMAGEN".
 * Use `className` to control sizing/positioning via CSS.
 */
const ImageWithFallback = ({
  src,
  fallbackSrc,
  alt = '',
  className = '',
  placeholderText = 'IMAGEN',
}) => {
  const [failed, setFailed] = useState(false);
  const [usedFallback, setUsedFallback] = useState(false);
  const normalizedAlt = useMemo(() => alt || '', [alt]);
  const safeSrc = useMemo(() => (src ? encodeURI(src) : ''), [src]);
  const safeFallbackSrc = useMemo(() => (fallbackSrc ? encodeURI(fallbackSrc) : ''), [fallbackSrc]);
  const activeSrc = usedFallback ? safeFallbackSrc : safeSrc;

  // If the src changes (or the asset appears after a previous 404), retry.
  useEffect(() => {
    setFailed(false);
    setUsedFallback(false);
  }, [safeSrc, safeFallbackSrc]);

  return (
    <div className={`imgwf ${className}`}>
      {!failed && activeSrc ? (
        <img
          className="imgwf-img"
          key={activeSrc}
          src={activeSrc}
          alt={normalizedAlt}
          onError={() => {
            if (!usedFallback && safeFallbackSrc) {
              setUsedFallback(true);
              return;
            }
            setFailed(true);
          }}
          loading="eager"
          decoding="async"
        />
      ) : (
        <div className="imgwf-fallback">
          <span className="imgwf-text">{placeholderText}</span>
        </div>
      )}
    </div>
  );
};

export default ImageWithFallback;



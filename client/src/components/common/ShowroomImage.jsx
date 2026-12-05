import { useState } from 'react';

const ShowroomImage = ({
  src,
  fallbackSrc,
  alt = '',
  className = '',
  imgClassName = '',
  aspectClass = 'aspect-[4/3]',
  priority = false,
  style = {},
}) => {
  const [loaded, setLoaded] = useState(false);
  const [currentSrc, setCurrentSrc] = useState(src);

  return (
    <div className={`relative overflow-hidden ${aspectClass} ${className}`}>
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 skeleton-shimmer"
        />
      )}
      <img
        src={currentSrc}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        style={style}
        onLoad={() => setLoaded(true)}
        onError={() => {
          if (fallbackSrc && currentSrc !== fallbackSrc) {
            setCurrentSrc(fallbackSrc);
          } else {
            setLoaded(true);
          }
        }}
        className={`w-full h-full transition-all duration-500 ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-xs'
        } ${imgClassName}`}
      />
    </div>
  );
};

export default ShowroomImage;

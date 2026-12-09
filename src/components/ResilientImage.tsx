import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';

interface ResilientImageProps {
  src?: string;
  alt: string;
  initial: string;
  sublabel?: string;
  primaryColor?: string;
  accentColor?: string;
  className?: string;
  imgClassName?: string;
  aspectClass?: string;
  fallbackNode?: ReactNode;
  eager?: boolean;
}

export function ResilientImage({
  src,
  alt,
  initial,
  sublabel = 'PORTRAIT',
  primaryColor = '#344557',
  accentColor = '#c3a66e',
  className = '',
  imgClassName = 'object-cover object-top',
  aspectClass = 'aspect-square',
  fallbackNode,
  eager = true,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useLayoutEffect(() => {
    setFailed(false);
    const img = imgRef.current;
    if (src && img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    } else {
      setLoaded(false);
    }
  }, [src]);

  const showImage = Boolean(src) && !failed;

  return (
    <div
      className={`relative overflow-hidden select-none ${aspectClass} ${className}`}
      style={{
        background: `radial-gradient(ellipse at 50% 35%, ${accentColor}33, ${primaryColor})`,
      }}
    >
      {/* Styled fallback (custom pixel sprite or monogram) underneath until image loads */}
      {!(showImage && loaded) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-amber-50/90 text-center">
          {fallbackNode ? (
            fallbackNode
          ) : (
            <div className="p-3 flex flex-col items-center justify-center">
              <span className="font-story text-3xl sm:text-4xl font-bold tracking-wider drop-shadow-sm">
                {initial}
              </span>
              <span className="mt-1.5 text-[10px] font-medium tracking-[0.18em] uppercase text-amber-100/75">
                {sublabel}
              </span>
            </div>
          )}
        </div>
      )}

      {showImage && (
        <img
          key={src}
          ref={imgRef}
          src={src}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`absolute inset-0 z-10 w-full h-full transition-opacity duration-150 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
        />
      )}
    </div>
  );
}

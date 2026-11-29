import { useState, useCallback, useRef, useEffect } from 'react';

/**
 * Enhanced photo component for scrapbook memories.
 * Respects original proportions so faces and moments are never distorted or cut off.
 */
export default function Photo({
  src,
  alt = '',
  caption = '',
  date = '',
  className = '',
  style = {},
  onClick,
  layout = 'polaroid',
  rotation = 0,
  showCaption = true,
  showDate = true,
  priority = false,
  aspectRatio, // 'natural', 'portrait' (3/4), 'square' (1/1), 'wide' (16/9), or custom string
  maxHeight,
}) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef(null);

  const [inView, setInView] = useState(priority);
  const containerRef = useRef(null);

  useEffect(() => {
    if (priority) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '240px' }
    );
    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [priority]);

  const handleLoad = useCallback(() => setLoaded(true), []);
  const handleError = useCallback(() => {
    setError(true);
    setLoaded(true);
  }, []);

  const placeholderColor = `hsl(${(alt.length * 37) % 360}, 18%, 88%)`;

  const renderDateBadge = () =>
    showDate && date ? (
      <span
        className="paper-texture inline-flex items-center px-3 py-1 rounded-full text-[11px] leading-none tracking-wider font-medium"
        style={{
          fontFamily: 'var(--font-sans)',
          background: 'rgba(244, 218, 221, 0.9)',
          color: 'var(--deep-wine)',
          border: '1px solid rgba(217, 160, 167, 0.45)',
          boxShadow: '0 1px 3px rgba(60, 48, 45, 0.08)',
        }}
      >
        {date}
      </span>
    ) : null;

  const isNatural = aspectRatio === 'natural';

  const renderImage = () => (
    <div
      className={`relative w-full overflow-hidden bg-[var(--paper-beige)] rounded-[1px] ${
        isNatural ? '' : 'h-full'
      }`}
      style={maxHeight ? { maxHeight } : undefined}
    >
      {!loaded && (
        <div
          className={`${
            isNatural ? 'aspect-[4/3] w-full min-h-[140px]' : 'absolute inset-0'
          } flex items-center justify-center animate-pulse`}
          style={{ background: placeholderColor }}
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--soft-brown)" strokeWidth="1.5" opacity="0.4">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
        </div>
      )}
      {error ? (
        <div
          className={`${
            isNatural ? 'aspect-[4/3] w-full' : 'absolute inset-0'
          } flex flex-col items-center justify-center gap-1.5 p-3 text-center`}
          style={{ background: placeholderColor }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--soft-brown)" strokeWidth="1.5" opacity="0.5">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="m21 15-5-5L5 21" />
          </svg>
          <span className="text-[10px] text-[var(--soft-brown)] opacity-70 font-mono">
            {caption || 'Memory'}
          </span>
        </div>
      ) : inView ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt || caption}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={`${
            isNatural ? 'w-full h-auto block' : 'w-full h-full'
          } transition-transform duration-500 group-hover:scale-[1.025]`}
          style={{
            objectFit: isNatural ? 'contain' : 'cover',
            opacity: loaded ? 1 : 0,
            maxHeight: maxHeight || (isNatural ? '360px' : undefined),
            transition: 'opacity 0.4s ease, transform 0.5s ease',
          }}
        />
      ) : null}

      {/* Floating date badge for non-polaroids */}
      {showDate && date && layout !== 'polaroid' && (
        <div className="absolute bottom-2 right-2 z-10 pointer-events-none">
          {renderDateBadge()}
        </div>
      )}
    </div>
  );

  if (layout === 'filmstrip') {
    return (
      <div
        ref={containerRef}
        className={`film-strip group cursor-pointer transition-transform duration-300 hover:scale-[1.025] ${className}`}
        style={{ transform: `rotate(${rotation}deg)`, ...style }}
        onClick={onClick}
      >
        <div className="relative" style={{ aspectRatio: aspectRatio || '4/3', margin: '6px 3px' }}>
          {renderImage()}
        </div>
        {showCaption && caption && (
          <p className="text-center text-white/85 text-[11px] py-1 font-mono tracking-wide truncate px-1">
            {caption}
          </p>
        )}
      </div>
    );
  }

  if (layout === 'pinned') {
    return (
      <div
        ref={containerRef}
        className={`relative group cursor-pointer transition-transform duration-300 hover:scale-[1.025] ${className}`}
        style={{ transform: `rotate(${rotation}deg)`, ...style }}
        onClick={onClick}
      >
        {/* Pushpin */}
        <div
          className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-4 h-4 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #ffd4da, var(--deep-wine))',
            boxShadow: '0 2px 6px rgba(60,48,45,0.3)',
          }}
        />
        <div
          className="photo-paper-mat bg-white p-2 rounded-[2px]"
          style={{ boxShadow: '0 4px 16px rgba(60,48,45,0.12), 0 1px 3px rgba(60,48,45,0.06)' }}
        >
          <div style={isNatural ? undefined : { aspectRatio: aspectRatio || '4/3' }}>
            {renderImage()}
          </div>
          {(showCaption && caption) || (showDate && date) ? (
            <div className="mt-2 flex flex-col items-center gap-1 px-1">
              {showCaption && caption && (
                <p className="handwritten text-center text-sm text-[var(--dark-ink)] leading-snug">
                  {caption}
                </p>
              )}
              {renderDateBadge()}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  if (layout === 'tape') {
    return (
      <div
        ref={containerRef}
        className={`relative group cursor-pointer transition-transform duration-300 hover:scale-[1.025] ${className}`}
        style={{ transform: `rotate(${rotation}deg)`, ...style }}
        onClick={onClick}
      >
        <div className="tape tape-top" />
        <div
          className="photo-paper-mat bg-white p-2 rounded-[2px]"
          style={{ boxShadow: '0 4px 14px rgba(60,48,45,0.1)' }}
        >
          <div style={isNatural ? undefined : { aspectRatio: aspectRatio || '4/3' }}>
            {renderImage()}
          </div>
          {(showCaption && caption) || (showDate && date) ? (
            <div className="mt-2 flex flex-col items-center gap-1 px-1">
              {showCaption && caption && (
                <p className="handwritten text-center text-sm text-[var(--dark-ink)] leading-snug">
                  {caption}
                </p>
              )}
              {renderDateBadge()}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  if (layout === 'stamp') {
    return (
      <div
        ref={containerRef}
        className={`relative group cursor-pointer transition-transform duration-300 hover:scale-[1.025] ${className}`}
        style={{ transform: `rotate(${rotation}deg)`, ...style }}
        onClick={onClick}
      >
        <div
          className="photo-paper-mat p-2.5 bg-white rounded-[2px]"
          style={{
            border: '2px dashed var(--dusty-rose)',
            boxShadow: '0 4px 14px rgba(60,48,45,0.1)',
          }}
        >
          <div style={isNatural ? undefined : { aspectRatio: aspectRatio || '1/1' }}>
            {renderImage()}
          </div>
          {(showCaption && caption) || (showDate && date) ? (
            <div className="mt-2 flex flex-col items-center gap-1">
              {showCaption && caption && (
                <p className="handwritten text-center text-sm text-[var(--deep-wine)] font-medium">
                  {caption}
                </p>
              )}
              {renderDateBadge()}
            </div>
          ) : null}
        </div>
      </div>
    );
  }

  // Default: polaroid with natural/smart aspect ratio
  return (
    <div
      ref={containerRef}
      className={`polaroid group cursor-pointer ${className}`}
      style={{ transform: `rotate(${rotation}deg)`, ...style }}
      onClick={onClick}
    >
      <div style={isNatural ? undefined : { aspectRatio: aspectRatio || '4/3' }}>
        {renderImage()}
      </div>
      {(showCaption && caption) || (showDate && date) ? (
        <div className="mt-2 flex flex-col items-center gap-1 px-1">
          {showCaption && caption && (
            <p
              className="handwritten text-center text-[var(--dark-ink)] leading-snug"
              style={{ fontSize: '0.92rem' }}
            >
              {caption}
            </p>
          )}
          {renderDateBadge()}
        </div>
      ) : null}
    </div>
  );
}

import { useState } from 'react';
import { Sun } from 'lucide-react';

interface SolarImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SolarImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  fallbackTitle = 'Solar Installation',
}: SolarImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#14532D] via-[#166534] to-[#052e16] text-white/90 p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sun className="w-10 h-10 text-[#FACC15] mb-3" strokeWidth={1.6} />
        <span className="font-display text-sm font-medium tracking-wide">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

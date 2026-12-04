import { useState } from 'react';
import { Leaf } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  fallbackTitle,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#EEF2EC] via-[#E5ECE6] to-[#DCE3D8] text-[#1B3429] p-6 text-center ${containerClassName}`}
      >
        <Leaf className="w-8 h-8 text-[#4A7059]" strokeWidth={1.6} aria-hidden="true" />
        <span className="text-sm font-medium text-[#1B3429]/80 max-w-[22ch]">
          {fallbackTitle ?? alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EEF2EC] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}

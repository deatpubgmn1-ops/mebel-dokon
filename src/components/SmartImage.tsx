import { useState } from 'react';
import { Armchair } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
}

export function SmartImage({ src, alt, className = '' }: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFE9DF] text-[#78685B] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Armchair className="w-8 h-8 mb-2 stroke-[1.25] opacity-70" />
        <span className="text-xs tracking-wide font-medium text-[#4A3426] line-clamp-2 max-w-[200px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}

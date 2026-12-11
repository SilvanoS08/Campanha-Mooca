import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'w-full h-full',
  fallbackLabel,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${containerClassName} bg-gradient-to-br from-[#ECE9E1] via-[#E4E0D5] to-[#D6D1C4] flex flex-col items-center justify-center p-8 text-center text-[#57534E] border border-[#DFDBD0]`}
      >
        <Building2 className="w-8 h-8 mb-3 text-[#1B4332]" strokeWidth={1.5} />
        <p className="font-display text-xl font-medium text-[#171717]">
          {fallbackLabel || 'Alvorada Jardins'}
        </p>
        <p className="mt-1 text-xs text-[#57534E] max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`${containerClassName} overflow-hidden bg-[#E8E5DC]`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}

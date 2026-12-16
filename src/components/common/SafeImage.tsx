import { useState } from 'react';
import { ImageOff } from 'lucide-react';
import { sanitizeDisplayUrl } from '../../lib/validation';

interface SafeImageProps {
  src: string | null | undefined;
  alt: string;
  fallbackLabel: string;
  className?: string;
  containerClassName?: string;
}

export function SafeImage({
  src,
  alt,
  fallbackLabel,
  className = 'h-full w-full object-cover',
  containerClassName = '',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);
  const safeSrc = sanitizeDisplayUrl(src);

  if (!safeSrc || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0B1120] via-[#111A2E] to-[#172554]/50 p-6 text-center ${containerClassName}`}
      >
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-700/70 bg-slate-900/80 text-blue-400">
          <ImageOff className="h-5 w-5" aria-hidden="true" />
        </div>
        <span className="max-w-xs text-sm font-medium text-slate-300">{fallbackLabel}</span>
      </div>
    );
  }

  return (
    <img
      src={safeSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

import { useState } from 'react';
import { Gamepad2 } from 'lucide-react';

interface StudioImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function StudioImage({
  src,
  alt,
  className = '',
  fallbackLabel,
}: StudioImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 bg-[#151517] text-[#8E8E88] ${className}`}
      >
        <Gamepad2 className="h-7 w-7 opacity-55" strokeWidth={1.5} />
        {fallbackLabel && (
          <span className="px-4 text-center font-mono text-xs">
            {fallbackLabel}
          </span>
        )}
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
    />
  );
}

import { useState } from 'react';
import { Home } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Haven Suites Interior',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#E8DCCB] via-[#F7F3ED] to-[#E8DCCB] p-6 text-center text-[#806B56] ${className}`}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center border border-[#806B56]/30 bg-[#F7F3ED]/80">
          <Home className="h-5 w-5 text-[#34483B]" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-medium text-[#292724]">{fallbackTitle}</p>
        <p className="mt-1 max-w-xs text-xs text-[#806B56]">Port Harcourt Serviced Residence</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

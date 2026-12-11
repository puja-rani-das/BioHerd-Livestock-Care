import React, { useState } from 'react';
import { PawPrint, Stethoscope, User } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackType?: 'animal' | 'vet' | 'farmer' | 'farm';
  fallbackLabel?: string;
}

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  fallbackType = 'animal',
  fallbackLabel,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    const Icon =
      fallbackType === 'vet'
        ? Stethoscope
        : fallbackType === 'farmer'
          ? User
          : PawPrint;

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-light-primary-container to-light-secondary-container dark:from-dark-primary-container/50 dark:to-dark-surface-container-high text-light-on-primary-container dark:text-dark-on-primary-container select-none ${className}`}
      >
        <Icon className="w-7 h-7 opacity-80" aria-hidden="true" />
        {fallbackLabel && (
          <span className="mt-1.5 text-xs font-semibold tracking-tight px-2 text-center truncate max-w-full">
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
};

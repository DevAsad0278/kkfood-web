"use client";

import { useState } from "react";
import { UtensilsCrossed } from "lucide-react";

interface SafeImageProps {
  src?: string | null;
  alt: string;
  className?: string;
}

export function SafeImage({ src, alt, className = "" }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`flex items-center justify-center bg-brand-background text-brand-muted ${className}`}
        aria-label={alt}
      >
        <UtensilsCrossed className="h-8 w-8 opacity-40" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setHasError(true)}
      className={className.includes("object-") ? className : `object-cover ${className}`}
    />
  );
}

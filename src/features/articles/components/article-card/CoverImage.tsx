import { useState, type JSX } from "react";
import articlePlaceholder from "@/assets/images/article-placeholder.jpg";

interface CoverImageProps {
  src?: string | null;
  alt: string;
  className: string;
}

export function CoverImage({ src, alt, className }: CoverImageProps): JSX.Element {
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`overflow-hidden bg-slate-900 ${className}`}>
      <img
        key={src ?? "placeholder"}
        src={hasError || !src ? articlePlaceholder : src}
        alt={alt}
        className="w-full h-full object-cover"
        onError={() => setHasError(true)}
      />
    </div>
  );
}

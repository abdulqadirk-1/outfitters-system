import React, { useState } from 'react';
import { ImageCrop } from '../types/store';

interface EditorialImageProps {
  image: ImageCrop;
  alt: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

export const EditorialImage: React.FC<EditorialImageProps> = ({
  image,
  alt,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EDE6DA] text-[#6E6255] px-4 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-lg tracking-wider text-[#111110]">OUTFITTERS</span>
        <span className="mt-1 text-xs text-[#6E6255] line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#F4EFE7] ${className}`}>
      <img
        src={image.src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{
          objectPosition: image.objectPosition,
          transform: image.scale ? `scale(${image.scale})` : undefined,
          transformOrigin: image.transformOrigin || image.objectPosition,
        }}
        className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${imgClassName}`}
      />
    </div>
  );
};

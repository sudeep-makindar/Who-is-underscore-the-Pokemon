'use client';

import { useState, useEffect } from 'react';
import Image, { ImageProps } from 'next/image';

interface SmartCharacterImageProps extends Omit<ImageProps, 'src' | 'alt'> {
  pokemonName: string;
  image?: string;
  alt?: string;
  className?: string;
}

export default function SmartCharacterImage({
  pokemonName,
  image,
  alt,
  className,
  ...props
}: SmartCharacterImageProps) {
  const baseName = (pokemonName || '').toLowerCase().trim();

  // Candidate image paths tried sequentially
  const candidateSources = [
    image,
    `/characters/${baseName}.jpeg`,
    `/characters/${baseName}.jpg`,
    `/characters/${baseName}.png`,
    `/characters/${baseName}.webp`,
    `/characters/${baseName}.gif`,
    `/characters/${baseName}.JPEG`,
    `/characters/${baseName}.JPG`,
    `/characters/${baseName}.PNG`,
    `/characters/${baseName}.WEBP`,
    '/characters/placeholder.png',
  ].filter(Boolean) as string[];

  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    setCurrentIdx(0);
  }, [pokemonName, image]);

  const handleError = () => {
    if (currentIdx < candidateSources.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    }
  };

  return (
    <Image
      src={candidateSources[currentIdx]}
      alt={alt || pokemonName}
      className={className}
      onError={handleError}
      unoptimized
      {...props}
    />
  );
}

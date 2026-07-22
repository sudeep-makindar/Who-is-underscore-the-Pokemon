'use client';

import { useEffect, useRef, useState } from 'react';

interface SmartSilhouetteImageProps {
  pokemonName: string;
  image?: string;
  className?: string;
}

export default function SmartSilhouetteImage({
  pokemonName,
  image,
  className,
}: SmartSilhouetteImageProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const baseName = (pokemonName || '').toLowerCase().trim();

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

  const [srcIndex, setSrcIndex] = useState(0);

  useEffect(() => {
    setSrcIndex(0);
  }, [pokemonName, image]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = candidateSources[srcIndex];

    img.onload = () => {
      canvas.width = img.naturalWidth || 400;
      canvas.height = img.naturalHeight || 400;

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
      const data = imgData.data;

      // Thresholding: convert near-white background to transparent, subject to dark silhouette
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        const a = data[i + 3];

        const isWhiteBg = r > 210 && g > 210 && b > 210;
        const isTransparent = a < 20;

        if (isTransparent || isWhiteBg) {
          data[i + 3] = 0;
        } else {
          data[i] = 10;     // R
          data[i + 1] = 12; // G
          data[i + 2] = 24; // B
          data[i + 3] = 255;// Full opacity
        }
      }

      ctx.putImageData(imgData, 0, 0);
    };

    img.onerror = () => {
      if (srcIndex < candidateSources.length - 1) {
        setSrcIndex((prev) => prev + 1);
      }
    };
  }, [srcIndex, pokemonName, image]);

  return (
    <canvas
      ref={canvasRef}
      className={`w-full h-full object-contain filter drop-shadow-[0_0_8px_#00f0ff] drop-shadow-[0_0_20px_#4cc9f0] drop-shadow-[0_0_35px_#ffd700] ${className || ''}`}
    />
  );
}

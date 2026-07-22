'use client';

import React, { useMemo } from 'react';

interface Particle {
  id: number;
  left: string;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

const COLORS = [
  'rgba(255,215,0,0.6)',
  'rgba(76,201,240,0.5)',
  'rgba(157,78,221,0.5)',
  'rgba(230,57,70,0.4)',
  'rgba(45,198,83,0.4)',
  'rgba(255,107,53,0.4)',
];

export default function ParticleBackground() {
  const particles: Particle[] = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id:       i,
      left:     `${Math.random() * 100}%`,
      size:     Math.random() * 8 + 3,
      duration: Math.random() * 8 + 5,
      delay:    Math.random() * 8,
      color:    COLORS[Math.floor(Math.random() * COLORS.length)],
    }));
  }, []);

  return (
    <div className="particle-wrapper" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left:     p.left,
            width:    p.size,
            height:   p.size,
            background: p.color,
            '--duration': `${p.duration}s`,
            '--delay':    `${p.delay}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  );
}

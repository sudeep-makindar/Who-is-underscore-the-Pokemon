'use client';

import { motion } from 'framer-motion';
import SmartSilhouetteImage from '@/components/shared/SmartSilhouetteImage';
import { Character } from '@/types/character';

interface SilhouetteCardProps {
  character: Character;
}

export default function SilhouetteCard({ character }: SilhouetteCardProps) {
  return (
    <motion.div
      key={character.id}
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 200, damping: 20 }}
      className="relative flex items-center justify-center py-4"
    >
      {/* Anime Whos That Pokemon Blue Spotlight Circle */}
      <div
        className="absolute w-72 h-72 sm:w-88 sm:h-88 md:w-96 md:h-96 rounded-full pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(76,201,240,0.65) 0%, rgba(58,12,163,0.45) 55%, transparent 75%)',
          boxShadow: '0 0 60px rgba(76,201,240,0.5), inset 0 0 40px rgba(255,215,0,0.3)',
          border: '2px solid rgba(76,201,240,0.4)'
        }}
      />

      {/* Floating Sparkles & Light Orbs */}
      <motion.div
        className="absolute w-60 h-60 rounded-full bg-cyan-400/20 blur-2xl pointer-events-none"
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Ground Platform Shadow */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-48 h-8 bg-black/60 blur-xl rounded-full pointer-events-none" />

      {/* Character Silhouette with Bright Outline Glow */}
      <motion.div
        className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-92 md:h-92 select-none flex items-center justify-center z-10"
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        <SmartSilhouetteImage
          pokemonName={character.pokemonName}
          image={character.image}
        />
      </motion.div>
    </motion.div>
  );
}

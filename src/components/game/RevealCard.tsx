'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import SmartCharacterImage from '@/components/shared/SmartCharacterImage';
import { Character } from '@/types/character';
import TypeBadge from '@/components/shared/TypeBadge';

interface RevealCardProps {
  character: Character;
  wasCorrect: boolean | null;
  onComplete: () => void;
  autoAdvance?: boolean;
}

export default function RevealCard({
  character,
  wasCorrect,
  onComplete,
  autoAdvance = true,
}: RevealCardProps) {
  useEffect(() => {
    if (!autoAdvance) return;
    const timer = setTimeout(onComplete, 4500);
    return () => clearTimeout(timer);
  }, [onComplete, autoAdvance]);

  return (
    <div className="relative flex flex-col items-center justify-center gap-6">
      {/* Slower, smoother white flash transition overlay */}
      <motion.div
        className="fixed inset-0 bg-white pointer-events-none z-50"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* "IT'S..." label */}
      <motion.div
        initial={{ opacity: 0, y: -20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.6, ease: 'easeOut' }}
        className="font-pixel text-poke-yellow text-lg sm:text-xl tracking-widest glow-yellow"
      >
        ✨ IT'S...
      </motion.div>

      {/* Revealed character image */}
      <motion.div
        initial={{ scale: 0.75, opacity: 0, filter: 'brightness(0)' }}
        animate={{ scale: 1, opacity: 1, filter: 'brightness(1)' }}
        transition={{ delay: 0.4, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-56 h-56 sm:w-72 sm:h-72 md:w-80 md:h-80"
      >
        {/* Glow ring */}
        <motion.div
          className="absolute inset-0 rounded-full blur-3xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          style={{
            background: wasCorrect
              ? 'radial-gradient(circle, rgba(45,198,83,0.40) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(230,57,70,0.30) 0%, transparent 70%)',
          }}
        />

        <SmartCharacterImage
          pokemonName={character.pokemonName}
          image={character.image}
          alt={character.pokemonName}
          fill
          className="object-contain drop-shadow-2xl"
          priority
        />
      </motion.div>

      {/* Pokémon Name Burst */}
      <motion.div
        initial={{ scale: 0.4, y: 30, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 18 }}
        className="text-center"
      >
        <div
          className="font-pixel text-2xl sm:text-4xl md:text-5xl font-black text-white"
          style={{ textShadow: '0 0 30px rgba(255,215,0,0.9), 0 0 60px rgba(255,215,0,0.5), 3px 3px 0 rgba(0,0,0,0.8)' }}
        >
          {character.pokemonName}!
        </div>
        {character.name.toLowerCase() !== character.pokemonName.toLowerCase() && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.6 }}
            className="text-sm text-white/50 font-display mt-1"
          >
            ({character.name})
          </motion.div>
        )}
      </motion.div>

      {/* Type badge */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.7 }}
      >
        <TypeBadge type={character.type} size="md" />
      </motion.div>

      {/* Result feedback */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.4, type: 'spring' }}
        className={`px-6 py-2 rounded-full font-display font-bold text-lg ${
          wasCorrect === null
            ? 'bg-poke-panel text-white/60 border border-poke-border'
            : wasCorrect
            ? 'bg-poke-green/20 text-poke-green border border-poke-green/40'
            : 'bg-poke-red/20 text-poke-red border border-poke-red/40'
        }`}
        style={{
          boxShadow: wasCorrect
            ? '0 0 20px rgba(45,198,83,0.3)'
            : wasCorrect === false
            ? '0 0 20px rgba(230,57,70,0.3)'
            : 'none',
        }}
      >
        {wasCorrect === null
          ? '⏱️ Time\'s up!'
          : wasCorrect
          ? '✨ Revealed!'
          : '❌ Wrong!'}
      </motion.div>

      {/* Signature move */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8 }}
        className="text-center text-sm text-white/40 font-display"
      >
        Signature Move:{' '}
        <span className="text-poke-yellow/70 font-semibold">{character.move}</span>
      </motion.div>

      {/* Manual Next Button (for Presenter mode or manual navigation) */}
      {!autoAdvance && (
        <motion.button
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          onClick={onComplete}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-2 px-8 py-4 rounded-2xl font-pixel text-sm text-poke-dark font-bold
            bg-gradient-to-r from-poke-yellow to-yellow-400
            shadow-[0_6px_30px_rgba(255,215,0,0.5)] transition-all cursor-pointer"
        >
          NEXT POKÉMON →
        </motion.button>
      )}

      {/* Progress indicator */}
      {autoAdvance && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
          className="flex gap-1.5 items-center"
        >
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-2 h-2 rounded-full bg-white/20"
              animate={{ opacity: [0.2, 1, 0.2], scale: [1, 1.3, 1] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: i * 0.2 + 2.2 }}
            />
          ))}
          <span className="text-xs text-white/30 ml-1 font-pixel">next...</span>
        </motion.div>
      )}
    </div>
  );
}

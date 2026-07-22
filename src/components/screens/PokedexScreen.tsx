'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import SmartCharacterImage from '@/components/shared/SmartCharacterImage';
import { useGame } from '@/store/GameContext';
import { useAudio } from '@/hooks/useAudio';
import TypeBadge from '@/components/shared/TypeBadge';
import { Character } from '@/types/character';

export default function PokedexScreen() {
  const { dispatch, allCharacters } = useGame();
  const audio = useAudio();
  const [selected, setSelected] = useState<Character | null>(null);
  const [search, setSearch] = useState('');

  const filtered = allCharacters.filter(
    (c) =>
      c.pokemonName.toLowerCase().includes(search.toLowerCase()) ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.type.toLowerCase().includes(search.toLowerCase())
  );

  const handleSelect = (c: Character) => {
    audio.play('click');
    setSelected(c);
  };

  return (
    <div className="min-h-screen px-4 py-6 max-w-4xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <button
            onClick={() => { audio.play('click'); dispatch({ type: 'GO_HOME' }); }}
            className="text-white/30 hover:text-white/70 font-pixel text-xs mb-2 block transition-colors"
          >
            ← Back
          </button>
          <h1 className="font-pixel text-lg sm:text-xl text-poke-yellow glow-yellow">
            📖 Pokédex
          </h1>
          <p className="font-display text-white/40 text-sm mt-1">{allCharacters.length} characters</p>
        </div>

        {/* Search */}
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search..."
          className="bg-poke-card border border-poke-border rounded-xl px-4 py-2.5
            text-white placeholder-white/20 font-display text-sm w-40 sm:w-52
            focus:outline-none focus:border-poke-yellow transition-colors"
        />
      </motion.div>

      {/* Grid */}
      <motion.div
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {filtered.map((c, i) => (
          <motion.button
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.03 }}
            onClick={() => handleSelect(c)}
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.97 }}
            className="glass-card border border-poke-border/40 rounded-2xl p-3 flex flex-col items-center gap-2
              hover:border-poke-yellow/40 transition-all duration-200 cursor-pointer text-center"
            style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.4)' }}
          >
            {/* Image */}
            <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-poke-panel/50">
              <SmartCharacterImage
                pokemonName={c.pokemonName}
                image={c.image}
                alt={c.pokemonName}
                fill
                className="object-contain p-1"
              />
            </div>

            {/* Name */}
            <div className="font-display font-bold text-white text-xs leading-tight">
              {c.pokemonName}
            </div>
            <div className="font-pixel text-white/30 text-[9px]">{c.name}</div>

            {/* Type */}
            <TypeBadge type={c.type} size="sm" />
          </motion.button>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="text-center py-20 text-white/30 font-pixel text-sm">
          No results found.
        </div>
      )}

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              onClick={() => setSelected(null)}
            />

            {/* Card */}
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              className="relative glass-card border-2 border-poke-border rounded-3xl p-6 max-w-sm w-full z-10"
              style={{ boxShadow: '0 20px 60px rgba(0,0,0,0.8)' }}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 text-white/40 hover:text-white font-bold text-xl transition-colors"
              >
                ✕
              </button>

              <div className="flex flex-col items-center gap-4">
                {/* Large image */}
                <div className="relative w-40 h-40 rounded-2xl overflow-hidden bg-poke-panel/50">
                  <SmartCharacterImage
                    pokemonName={selected.pokemonName}
                    image={selected.image}
                    alt={selected.pokemonName}
                    fill
                    className="object-contain p-2"
                  />
                </div>

                {/* Names */}
                <div className="text-center">
                  <div
                    className="font-pixel text-xl text-white mb-1"
                    style={{ textShadow: '0 0 20px rgba(255,215,0,0.5)' }}
                  >
                    {selected.pokemonName}
                  </div>
                  <div className="font-display text-white/50 text-sm">{selected.name}</div>
                </div>

                {/* Type */}
                <TypeBadge type={selected.type} size="md" />

                {/* Description */}
                <p className="font-display text-white/60 text-sm text-center leading-relaxed">
                  {selected.description}
                </p>

                {/* Move */}
                <div className="w-full bg-poke-panel/60 rounded-xl px-4 py-3 border border-poke-border/30">
                  <div className="text-xs font-pixel text-white/30 mb-1">SIGNATURE MOVE</div>
                  <div className="font-display font-bold text-poke-yellow text-sm">
                    ⚡ {selected.move}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

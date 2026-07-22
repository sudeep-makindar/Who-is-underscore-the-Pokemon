'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/store/GameContext';
import { useAudio } from '@/hooks/useAudio';
import { GameMode } from '@/types/character';

export default function HomeScreen() {
  const { dispatch, state, allCharacters } = useGame();
  const audio = useAudio();
  const [playerName, setPlayerName] = useState(state.playerName);

  useEffect(() => {
    audio.play('bgm');
  }, []);

  const handleStartGame = (mode: GameMode) => {
    audio.play('click');
    if (playerName.trim()) {
      dispatch({ type: 'SET_PLAYER_NAME', payload: playerName.trim() });
    }
    dispatch({ type: 'START_GAME', payload: { mode, characterPool: allCharacters } });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      {/* Logo / Title */}
      <motion.div
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, type: 'spring', stiffness: 100 }}
        className="text-center mb-8"
      >
        {/* Pokéball decoration */}
        <motion.div
          className="mx-auto mb-6 w-24 h-24 relative"
          animate={{ rotate: 360 }}
          transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
        >
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
            <path d="M 10 50 A 40 40 0 0 1 90 50 Z" fill="#E63946" />
            <path d="M 10 50 A 40 40 0 0 0 90 50 Z" fill="#f0f0f0" />
            <line x1="10" y1="50" x2="90" y2="50" stroke="#1D1B26" strokeWidth="6" />
            <circle cx="50" cy="50" r="10" fill="#1D1B26" />
            <circle cx="50" cy="50" r="6"  fill="#f0f0f0" />
            <circle cx="50" cy="50" r="40" fill="none" stroke="#1D1B26" strokeWidth="6" />
          </svg>
        </motion.div>

        <motion.h1
          className="font-pixel text-2xl sm:text-3xl md:text-4xl text-poke-yellow mb-3 leading-loose"
          style={{ textShadow: '0 0 40px rgba(255,215,0,0.8), 0 0 80px rgba(255,215,0,0.4), 3px 3px 0 rgba(0,0,0,0.8)' }}
          animate={{ textShadow: [
            '0 0 20px rgba(255,215,0,0.5), 3px 3px 0 rgba(0,0,0,0.8)',
            '0 0 60px rgba(255,215,0,1.0), 0 0 100px rgba(255,215,0,0.5), 3px 3px 0 rgba(0,0,0,0.8)',
            '0 0 20px rgba(255,215,0,0.5), 3px 3px 0 rgba(0,0,0,0.8)',
          ]}}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          Who's That
          <br />
          Pokémon?
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="font-display text-white/50 text-base tracking-widest"
        >
          — Friend Edition —
        </motion.p>
      </motion.div>

      {/* Name input */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="w-full max-w-xs mb-6"
      >
        <label className="block text-xs font-pixel text-white/40 mb-2 tracking-wider">
          YOUR TRAINER NAME
        </label>
        <input
          type="text"
          value={playerName}
          onChange={(e) => setPlayerName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleStartGame('classic')}
          maxLength={20}
          placeholder="Ash Ketchum..."
          className="w-full bg-poke-card border-2 border-poke-border rounded-xl px-4 py-3
            text-white placeholder-white/20 font-display text-base
            focus:outline-none focus:border-poke-yellow transition-colors
            hover:border-poke-blue/50"
          style={{ boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.3)' }}
        />
      </motion.div>

      {/* Main Play Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="flex flex-col gap-3 w-full max-w-xs"
      >
        {/* PLAY CLASSIC GAME */}
        <motion.button
          id="btn-play-classic"
          onClick={() => handleStartGame('classic')}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 rounded-2xl font-pixel text-poke-dark text-xs font-bold tracking-wide
            bg-gradient-to-r from-poke-yellow to-yellow-400
            shadow-[0_6px_30px_rgba(255,215,0,0.5)] hover:shadow-[0_8px_40px_rgba(255,215,0,0.8)]
            transition-all duration-200 select-none"
        >
          ▶ PLAY CLASSIC (TIMED)
        </motion.button>

        {/* PRESENTATION MODE (CLASSROOM PRESENTATION) */}
        <motion.button
          id="btn-play-presenter"
          onClick={() => handleStartGame('presenter')}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 rounded-2xl font-pixel text-white text-xs font-bold tracking-wide
            bg-gradient-to-r from-poke-blue-dark to-poke-blue border-2 border-poke-blue
            shadow-[0_6px_30px_rgba(76,201,240,0.4)] hover:shadow-[0_8px_40px_rgba(76,201,240,0.7)]
            transition-all duration-200 select-none"
        >
          📺 CLASS PRESENTATION MODE
        </motion.button>

        {/* LEADERBOARD */}
        <motion.button
          id="btn-leaderboard"
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_LEADERBOARD' }); }}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-3.5 rounded-2xl font-display font-bold text-white text-sm
            bg-poke-card border-2 border-poke-border hover:border-poke-blue/60
            transition-all duration-200 select-none"
        >
          🏆 Leaderboard
        </motion.button>

        {/* POKÉDEX */}
        <motion.button
          id="btn-pokedex"
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_POKEDEX' }); }}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-3.5 rounded-2xl font-display font-bold text-sm select-none
            transition-all duration-200
            border-2 text-white
            bg-poke-card border-poke-border hover:border-poke-purple/60"
        >
          📖 Pokédex
        </motion.button>

        {/* SETTINGS */}
        <motion.button
          id="btn-settings"
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_SETTINGS' }); }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-2.5 rounded-xl font-display text-white/40 text-xs hover:text-white/70
            transition-all duration-200 select-none"
        >
          ⚙️ Settings
        </motion.button>
      </motion.div>

      {/* Character count hint */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="mt-8 text-xs text-white/40 font-pixel text-center"
      >
        {allCharacters.length} friend characters ready · Zero placeholders
      </motion.p>
    </div>
  );
}

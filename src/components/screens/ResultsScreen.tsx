'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/store/GameContext';
import { useAudio } from '@/hooks/useAudio';
import RankBadge from '@/components/shared/RankBadge';
import { calculateRank, getAccuracy, calculateFinalScore } from '@/lib/gameEngine';

export default function ResultsScreen() {
  const { state, dispatch } = useGame();
  const audio = useAudio();

  const { correctCount, shuffledCharacters, playerName } = state;
  const total      = shuffledCharacters.length;
  const finalScore = calculateFinalScore(correctCount, total);
  const rank       = calculateRank(finalScore, total);
  const accuracy   = getAccuracy(correctCount, total);

  useEffect(() => {
    // Save score to leaderboard
    dispatch({ type: 'SAVE_SCORE' });
    audio.fadeOut('bgm', 500);
    setTimeout(() => audio.play('victory'), 600);
  }, []);

  const stats = [
    { label: 'Correct',  value: `${correctCount} / ${total}`, icon: '✅' },
    { label: 'Wrong',    value: `${total - correctCount} / ${total}`, icon: '❌' },
    { label: 'Accuracy', value: `${accuracy}%`, icon: '🎯' },
    { label: 'Bonus',    value: '+50 pts',  icon: '🎁' },
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-8 text-center">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, type: 'spring' }}
        className="mb-8"
      >
        <div className="text-5xl mb-4">🏆</div>
        <h1 className="font-pixel text-xl sm:text-2xl text-poke-yellow mb-2 leading-loose glow-yellow">
          Game Over!
        </h1>
        <p className="font-display text-white/50 text-base">
          Well played, <span className="text-white font-semibold">{playerName}</span>!
        </p>
      </motion.div>

      {/* Rank Badge */}
      <motion.div
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ delay: 0.3, type: 'spring', stiffness: 200 }}
        className="mb-8"
      >
        <RankBadge rank={rank} score={finalScore} />
      </motion.div>

      {/* Stats grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="grid grid-cols-2 gap-3 w-full max-w-sm mb-8"
      >
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="glass-card rounded-2xl p-4 border border-poke-border/40"
          >
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="font-display font-bold text-xl text-white">{s.value}</div>
            <div className="font-pixel text-xs text-white/30 mt-0.5">{s.label}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Accuracy bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="w-full max-w-sm mb-10"
      >
        <div className="flex justify-between text-xs font-pixel text-white/30 mb-2">
          <span>ACCURACY</span>
          <span>{accuracy}%</span>
        </div>
        <div className="h-3 bg-poke-card rounded-full overflow-hidden border border-poke-border/40">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${accuracy}%` }}
            transition={{ delay: 1, duration: 1, ease: 'easeOut' }}
            className="h-full rounded-full"
            style={{
              background: accuracy >= 80
                ? 'linear-gradient(90deg, #1a5c2e, #2DC653)'
                : accuracy >= 50
                ? 'linear-gradient(90deg, #7a5a00, #FFD700)'
                : 'linear-gradient(90deg, #5c1a1a, #E63946)',
            }}
          />
        </div>
      </motion.div>

      {/* Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9 }}
        className="flex flex-col gap-3 w-full max-w-xs"
      >
        <motion.button
          id="btn-play-again"
          onClick={() => { audio.play('click'); dispatch({ type: 'START_GAME' }); }}
          whileHover={{ scale: 1.04, y: -2 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-5 rounded-2xl font-pixel text-poke-dark text-sm
            bg-gradient-to-r from-poke-yellow to-yellow-400
            shadow-[0_6px_30px_rgba(255,215,0,0.5)] hover:shadow-[0_8px_40px_rgba(255,215,0,0.8)]
            transition-all duration-200"
        >
          ▶ PLAY AGAIN
        </motion.button>

        <motion.button
          id="btn-results-pokedex"
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_POKEDEX' }); }}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 rounded-2xl font-display font-bold text-white text-base
            bg-poke-card border-2 border-poke-purple/50 hover:border-poke-purple
            transition-all duration-200"
        >
          📖 View Pokédex
        </motion.button>

        <motion.button
          id="btn-results-leaderboard"
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_LEADERBOARD' }); }}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.97 }}
          className="w-full py-4 rounded-2xl font-display font-bold text-white text-base
            bg-poke-card border-2 border-poke-border hover:border-poke-yellow/50
            transition-all duration-200"
        >
          🏆 Leaderboard
        </motion.button>

        <button
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_HOME' }); }}
          className="text-white/30 hover:text-white/60 font-pixel text-xs mt-1 transition-colors"
        >
          ← Home
        </button>
      </motion.div>
    </div>
  );
}

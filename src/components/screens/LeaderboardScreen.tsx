'use client';

import { useGame } from '@/store/GameContext';
import { useAudio } from '@/hooks/useAudio';
import { motion } from 'framer-motion';
import { getRankColor, getRankIcon } from '@/lib/gameEngine';
import type { Rank } from '@/lib/gameEngine';

export default function LeaderboardScreen() {
  const { state, dispatch } = useGame();
  const audio = useAudio();
  const { leaderboard, playerName } = state;

  return (
    <div className="min-h-screen px-4 py-6 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_HOME' }); }}
          className="text-white/30 hover:text-white/70 font-pixel text-xs mb-4 block transition-colors"
        >
          ← Back
        </button>
        <h1 className="font-pixel text-xl text-poke-yellow glow-yellow mb-1">🏆 Leaderboard</h1>
        <p className="font-display text-white/40 text-sm mb-6">Top 10 scores</p>
      </motion.div>

      {leaderboard.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <div className="text-5xl mb-4">🎮</div>
          <p className="font-pixel text-sm text-white/30">No scores yet.</p>
          <p className="font-display text-white/20 mt-2">Play a game to appear here!</p>
          <motion.button
            onClick={() => { audio.play('click'); dispatch({ type: 'START_GAME' }); }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="mt-8 px-8 py-4 rounded-2xl font-pixel text-sm text-poke-dark
              bg-gradient-to-r from-poke-yellow to-yellow-400
              shadow-[0_6px_30px_rgba(255,215,0,0.5)] transition-all"
          >
            ▶ PLAY NOW
          </motion.button>
        </motion.div>
      ) : (
        <div className="flex flex-col gap-3">
          {leaderboard.map((entry, i) => {
            const isMe = entry.name === playerName;
            const color = getRankColor(entry.rank as Rank);
            const icon  = getRankIcon(entry.rank as Rank);
            const medalEmoji = i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${i + 1}`;

            return (
              <motion.div
                key={`${entry.name}-${entry.date}-${i}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={`glass-card rounded-2xl p-4 border flex items-center gap-4 transition-all ${
                  isMe ? 'border-poke-yellow/50' : 'border-poke-border/40'
                }`}
                style={isMe ? { boxShadow: '0 0 20px rgba(255,215,0,0.15)' } : undefined}
              >
                {/* Position */}
                <div className="font-pixel text-lg w-10 text-center flex-shrink-0">
                  {typeof medalEmoji === 'string' && medalEmoji.startsWith('#')
                    ? <span className="text-white/30 text-sm">{medalEmoji}</span>
                    : medalEmoji}
                </div>

                {/* Name & rank */}
                <div className="flex-1 min-w-0">
                  <div className={`font-display font-bold text-base truncate ${isMe ? 'text-poke-yellow' : 'text-white'}`}>
                    {entry.name} {isMe && <span className="text-xs text-poke-yellow/60">(you)</span>}
                  </div>
                  <div className="font-pixel text-xs mt-0.5" style={{ color }}>
                    {icon} {entry.rank}
                  </div>
                </div>

                {/* Stats */}
                <div className="text-right flex-shrink-0">
                  <div className="font-pixel text-lg text-poke-yellow">{entry.score}</div>
                  <div className="text-xs text-white/30 font-display">
                    {entry.correct}/{entry.total} · {entry.date}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
}

'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface TimerBarProps {
  timeLeft:    number;
  total?:      number;
  onTick?:     () => void;
  onTimeout?:  () => void;
  paused?:     boolean;
}

export default function TimerBar({
  timeLeft,
  total = 15,
  paused = false,
}: TimerBarProps) {
  const pct      = (timeLeft / total) * 100;
  const isUrgent = timeLeft <= 5 && timeLeft > 0;

  const barColor = (() => {
    if (timeLeft > 8) return '#2DC653';      // green
    if (timeLeft > 4) return '#FFD700';      // yellow
    return '#E63946';                         // red
  })();

  return (
    <div className="w-full flex items-center gap-3">
      {/* Numeric countdown */}
      <motion.div
        key={timeLeft}
        initial={{ scale: isUrgent ? 1.3 : 1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.15 }}
        className={`flex-shrink-0 w-12 text-center font-pixel text-sm font-bold tabular-nums ${
          isUrgent ? 'text-poke-red' : timeLeft > 8 ? 'text-poke-green' : 'text-poke-yellow'
        }`}
        style={isUrgent ? { textShadow: '0 0 10px rgba(230,57,70,0.8)' } : undefined}
      >
        {timeLeft}s
      </motion.div>

      {/* Progress bar track */}
      <div
        className={`flex-1 h-4 rounded-full overflow-hidden bg-poke-card border border-poke-border/60 ${
          isUrgent ? 'timer-urgent' : ''
        }`}
      >
        <motion.div
          className="h-full rounded-full"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.95, ease: 'linear' }}
          style={{
            background:  `linear-gradient(90deg, ${barColor}99, ${barColor})`,
            boxShadow:   `0 0 12px ${barColor}88`,
            transition:  paused ? 'none' : undefined,
          }}
        />
      </div>

      {/* Clock icon */}
      <div className="flex-shrink-0 text-base opacity-60">⏱️</div>
    </div>
  );
}

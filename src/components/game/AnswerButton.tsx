'use client';

import { motion } from 'framer-motion';

interface AnswerButtonProps {
  label:     string;
  letter:    string;
  onClick:   () => void;
  state:     'idle' | 'correct' | 'wrong' | 'reveal-correct' | 'disabled';
  delay?:    number;
}

const LETTERS = ['A', 'B', 'C', 'D'];

export default function AnswerButton({ label, letter, onClick, state, delay = 0 }: AnswerButtonProps) {
  const isDisabled = state !== 'idle';

  const stateStyles: Record<string, string> = {
    idle:           'bg-poke-card border-poke-border hover:border-poke-blue hover:bg-poke-panel',
    correct:        'correct bg-poke-green/20 border-poke-green',
    wrong:          'wrong bg-poke-red/20 border-poke-red',
    'reveal-correct': 'reveal-correct bg-poke-green/20 border-poke-green',
    disabled:       'bg-poke-card/50 border-poke-border/30 opacity-50',
  };

  return (
    <motion.button
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay, duration: 0.3, ease: 'easeOut' }}
      onClick={isDisabled ? undefined : onClick}
      disabled={isDisabled}
      className={`answer-btn w-full flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left
        font-display font-semibold text-white transition-all duration-200 cursor-pointer
        disabled:cursor-not-allowed select-none
        ${stateStyles[state]}`}
      style={{
        boxShadow: state === 'idle'
          ? '0 4px 16px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.06)'
          : undefined,
      }}
    >
      {/* Letter badge */}
      <span
        className={`flex-shrink-0 w-9 h-9 rounded-xl flex items-center justify-center font-pixel text-sm font-bold transition-colors ${
          state === 'correct' || state === 'reveal-correct'
            ? 'bg-poke-green text-poke-dark'
            : state === 'wrong'
            ? 'bg-poke-red text-white'
            : 'bg-poke-border/40 text-white/70'
        }`}
      >
        {letter}
      </span>

      {/* Label */}
      <span className="text-sm sm:text-base leading-tight">{label}</span>

      {/* State icon */}
      {state === 'correct' && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="ml-auto text-xl"
        >
          ✅
        </motion.span>
      )}
      {state === 'wrong' && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="ml-auto text-xl"
        >
          ❌
        </motion.span>
      )}
      {state === 'reveal-correct' && (
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="ml-auto text-xl"
        >
          ✅
        </motion.span>
      )}
    </motion.button>
  );
}

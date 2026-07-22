'use client';

import { motion } from 'framer-motion';

interface QuestionHeaderProps {
  questionNumber: number;
  total: number;
}

export default function QuestionHeader({ questionNumber, total }: QuestionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="text-center"
    >
      {/* Progress */}
      <div className="text-xs font-pixel text-poke-border mb-3 tracking-widest">
        {questionNumber} / {total}
      </div>

      {/* Main heading */}
      <div className="relative inline-block">
        <h1
          className="font-pixel text-xl sm:text-2xl md:text-3xl text-white leading-loose glow-yellow"
          style={{ textShadow: '0 0 30px rgba(255,215,0,0.7), 0 0 60px rgba(255,215,0,0.3)' }}
        >
          Who's That Pokémon?
        </h1>

        {/* Decorative underline */}
        <div className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-poke-yellow to-transparent opacity-70" />
      </div>
    </motion.div>
  );
}

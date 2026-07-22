'use client';

import { useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGame } from '@/store/GameContext';
import { useAudio } from '@/hooks/useAudio';
import SilhouetteCard from '@/components/game/SilhouetteCard';
import RevealCard from '@/components/game/RevealCard';
import AnswerButton from '@/components/game/AnswerButton';
import TimerBar from '@/components/game/TimerBar';
import QuestionHeader from '@/components/game/QuestionHeader';

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function GameScreen() {
  const { state, dispatch, currentCharacter } = useGame();
  const audio     = useAudio();
  const tickRef   = useRef<ReturnType<typeof setInterval> | null>(null);
  const playedCountRef = useRef(false);

  const { phase, gameMode, showPresenterOptions, timeLeft, options, score, correctCount, currentIndex,
          shuffledCharacters, selectedAnswer, answerState } = state;

  const total = shuffledCharacters.length;
  const isPresenter = gameMode === 'presenter';

  // Keyboard shortcut (Spacebar or Enter to reveal in Presenter Mode)
  useEffect(() => {
    if (!isPresenter || phase !== 'question') return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        dispatch({ type: 'REVEAL_PRESENTER' });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isPresenter, phase, dispatch]);

  // Timer tick (classic mode only)
  useEffect(() => {
    if (phase !== 'question' || selectedAnswer !== null || isPresenter) {
      if (tickRef.current) clearInterval(tickRef.current);
      return;
    }
    tickRef.current = setInterval(() => {
      dispatch({ type: 'TICK' });
    }, 1000);
    return () => { if (tickRef.current) clearInterval(tickRef.current); };
  }, [phase, selectedAnswer, isPresenter, dispatch]);

  // Timeout trigger (classic mode only)
  useEffect(() => {
    if (phase === 'question' && timeLeft <= 0 && selectedAnswer === null && !isPresenter) {
      dispatch({ type: 'TIMEOUT' });
    }
  }, [timeLeft, phase, selectedAnswer, isPresenter, dispatch]);

  // Audio effects
  useEffect(() => {
    if (phase === 'question') {
      playedCountRef.current = false;
      audio.play('whos_that');
      audio.speak("Who's That Pokémon?");
    }
  }, [phase, currentIndex]);

  useEffect(() => {
    if (phase === 'question' && timeLeft === 5 && !playedCountRef.current && !isPresenter) {
      playedCountRef.current = true;
      audio.play('countdown');
    }
  }, [timeLeft, phase, isPresenter, audio]);

  useEffect(() => {
    if (phase === 'reveal') {
      if (answerState === 'correct') audio.play('correct');
      else if (answerState === 'wrong' || answerState === 'timeout') audio.play('wrong');
      audio.play('reveal');
      if (currentCharacter) {
        audio.speak(`It's ${currentCharacter.pokemonName}!`);
      }
    }
  }, [phase, answerState, audio, currentCharacter]);

  const handleAnswer = useCallback((choice: string) => {
    if (phase !== 'question' || selectedAnswer !== null) return;
    audio.play('click');
    dispatch({ type: 'ANSWER', payload: choice });
  }, [phase, selectedAnswer, dispatch, audio]);

  const handleRevealPresenter = useCallback(() => {
    audio.play('click');
    dispatch({ type: 'REVEAL_PRESENTER' });
  }, [dispatch, audio]);

  const handleNextRound = useCallback(() => {
    dispatch({ type: 'NEXT_ROUND' });
  }, [dispatch]);

  const getButtonState = (option: string) => {
    if (phase === 'question') return 'idle';
    if (!currentCharacter) return 'disabled';
    const isCorrectAnswer = option === currentCharacter.pokemonName;
    if (option === selectedAnswer) {
      return answerState === 'correct' ? 'correct' : 'wrong';
    }
    if (isCorrectAnswer) return 'reveal-correct';
    return 'disabled';
  };

  if (!currentCharacter) return null;

  return (
    <div className="min-h-screen flex flex-col px-4 py-6 max-w-2xl mx-auto">
      {/* Top bar */}
      <div className="flex items-center justify-between mb-4">
        {/* Score / Mode indicator */}
        <motion.div
          key={score}
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          className="glass-card px-4 py-2 rounded-xl border border-poke-border/40"
        >
          <div className="text-xs font-pixel text-white/40 mb-0.5">
            {isPresenter ? 'PRESENTATION' : 'SCORE'}
          </div>
          <div
            className="font-pixel text-base sm:text-lg text-poke-yellow"
            style={{ textShadow: '0 0 15px rgba(255,215,0,0.6)' }}
          >
            {isPresenter ? '📺 PRESENTER' : score}
          </div>
        </motion.div>

        {/* Round counter */}
        <div className="text-center">
          <div className="font-pixel text-xs text-white/30">
            {currentIndex + 1} of {total}
          </div>
          {/* Dot progress */}
          <div className="flex gap-1 mt-1 justify-center flex-wrap max-w-xs">
            {shuffledCharacters.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${
                  i < currentIndex
                    ? 'bg-poke-green'
                    : i === currentIndex
                    ? 'bg-poke-yellow scale-125'
                    : 'bg-poke-border/40'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Mode switcher or Correct count */}
        <div className="glass-card px-4 py-2 rounded-xl border border-poke-border/40 text-right">
          <div className="text-xs font-pixel text-white/40 mb-0.5">CORRECT</div>
          <div className="font-pixel text-lg text-poke-green">
            {correctCount}<span className="text-white/30 text-sm">/{currentIndex + (phase === 'reveal' ? 1 : 0)}</span>
          </div>
        </div>
      </div>

      {/* Timer bar / Presenter status */}
      <div className="mb-5">
        {isPresenter ? (
          <div className="w-full flex items-center justify-between glass-card px-4 py-2 rounded-xl border border-poke-blue/40 text-xs font-pixel text-poke-blue">
            <span>📺 UNTIMED CLASS MODE</span>
            <button
              onClick={() => dispatch({ type: 'TOGGLE_PRESENTER_OPTIONS' })}
              className="text-white/60 hover:text-white underline transition-colors"
            >
              {showPresenterOptions ? '👁️ Hide Choices' : '👁️ Show Choices'}
            </button>
          </div>
        ) : (
          <TimerBar timeLeft={timeLeft} total={15} paused={phase === 'reveal'} />
        )}
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col items-center gap-6">
        <AnimatePresence mode="wait">
          {phase === 'question' && (
            <motion.div
              key="question"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center gap-6"
            >
              {/* Question header */}
              <QuestionHeader questionNumber={currentIndex + 1} total={total} />

              {/* Silhouette */}
              <SilhouetteCard character={currentCharacter} />

              {/* Presenter Mode Big Reveal Button */}
              {isPresenter ? (
                <div className="w-full flex flex-col items-center gap-4">
                  <motion.button
                    onClick={handleRevealPresenter}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="w-full py-5 rounded-2xl font-pixel text-poke-dark text-sm sm:text-base font-bold
                      bg-gradient-to-r from-poke-yellow to-yellow-400
                      shadow-[0_8px_40px_rgba(255,215,0,0.6)] hover:shadow-[0_12px_50px_rgba(255,215,0,0.9)]
                      transition-all duration-200 cursor-pointer"
                  >
                    ✨ REVEAL ANSWER (SPACEBAR)
                  </motion.button>

                  {/* Optional Multiple Choice Grid for Presenter mode */}
                  {showPresenterOptions && (
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                      {options.map((option, i) => (
                        <AnswerButton
                          key={option}
                          label={option}
                          letter={LETTERS[i]}
                          onClick={() => handleAnswer(option)}
                          state="idle"
                          delay={i * 0.07}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                /* Classic Answer Grid */
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {options.map((option, i) => (
                    <AnswerButton
                      key={option}
                      label={option}
                      letter={LETTERS[i]}
                      onClick={() => handleAnswer(option)}
                      state="idle"
                      delay={i * 0.07}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {phase === 'reveal' && (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full flex flex-col items-center gap-4"
            >
              {/* Reveal animation */}
              <RevealCard
                character={currentCharacter}
                wasCorrect={answerState === 'correct' ? true : answerState === 'wrong' ? false : null}
                onComplete={handleNextRound}
                autoAdvance={!isPresenter}
              />

              {/* Answer buttons (frozen for feedback) */}
              {(showPresenterOptions || !isPresenter) && (
                <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                  {options.map((option, i) => (
                    <AnswerButton
                      key={option}
                      label={option}
                      letter={LETTERS[i]}
                      onClick={() => {}}
                      state={getButtonState(option)}
                      delay={0}
                    />
                  ))}
                </div>
              )}

              {/* Skip / Next button */}
              <button
                onClick={handleNextRound}
                className="text-xs text-white/30 hover:text-white/70 font-pixel mt-2 transition-colors"
              >
                {isPresenter ? 'Next Pokémon →' : 'skip →'}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

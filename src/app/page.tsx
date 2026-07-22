'use client';

import { useGame } from '@/store/GameContext';
import HomeScreen from '@/components/screens/HomeScreen';
import GameScreen from '@/components/screens/GameScreen';
import ResultsScreen from '@/components/screens/ResultsScreen';
import PokedexScreen from '@/components/screens/PokedexScreen';
import SettingsScreen from '@/components/screens/SettingsScreen';
import LeaderboardScreen from '@/components/screens/LeaderboardScreen';
import ParticleBackground from '@/components/shared/ParticleBackground';
import { AnimatePresence, motion } from 'framer-motion';

const pageVariants = {
  initial: { opacity: 0, y: 20, scale: 0.98 },
  animate: { opacity: 1, y: 0,  scale: 1    },
  exit:    { opacity: 0, y: -20, scale: 0.98 },
};

export default function HomePage() {
  const { state } = useGame();

  const renderScreen = () => {
    switch (state.phase) {
      case 'home':        return <HomeScreen key="home" />;
      case 'question':
      case 'reveal':      return <GameScreen key="game" />;
      case 'results':     return <ResultsScreen key="results" />;
      case 'pokedex':     return <PokedexScreen key="pokedex" />;
      case 'settings':    return <SettingsScreen key="settings" />;
      case 'leaderboard': return <LeaderboardScreen key="leaderboard" />;
      default:            return <HomeScreen key="home" />;
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden scanlines">
      {/* Ambient gradient background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(76,201,240,0.12) 0%, transparent 70%), ' +
            'radial-gradient(ellipse 60% 50% at 90% 100%, rgba(157,78,221,0.10) 0%, transparent 70%), ' +
            'linear-gradient(180deg, #0D0B1A 0%, #1A1830 50%, #0D0B1A 100%)',
        }}
      />

      {/* Floating particles */}
      <ParticleBackground />

      {/* Page content with transitions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={state.phase}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          className="relative z-10 min-h-screen"
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useGame } from '@/store/GameContext';
import { useAudio } from '@/hooks/useAudio';
import audioManager from '@/lib/audio';

export default function SettingsScreen() {
  const { state, dispatch } = useGame();
  const audio = useAudio();

  const [volume, setVolume]   = useState(state.volume);
  const [sound,  setSound]    = useState(state.soundEnabled);
  const [music,  setMusic]    = useState(state.musicEnabled);

  useEffect(() => { audio.setVolume(volume); dispatch({ type: 'SET_VOLUME', payload: volume }); }, [volume]);
  useEffect(() => { audio.setSoundEnabled(sound); if (!sound) dispatch({ type: 'TOGGLE_SOUND' }); }, []);
  useEffect(() => { audio.setMusicEnabled(music); if (!music) dispatch({ type: 'TOGGLE_MUSIC' }); }, []);

  const Toggle = ({ value, onToggle, label, icon }: { value: boolean; onToggle: () => void; label: string; icon: string }) => (
    <div className="flex items-center justify-between glass-card rounded-2xl px-5 py-4 border border-poke-border/40">
      <div className="flex items-center gap-3">
        <span className="text-xl">{icon}</span>
        <span className="font-display font-medium text-white text-base">{label}</span>
      </div>
      <button
        onClick={() => { audio.play('click'); onToggle(); }}
        className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
          value ? 'bg-poke-green' : 'bg-poke-border'
        }`}
        style={{ boxShadow: value ? '0 0 15px rgba(45,198,83,0.4)' : undefined }}
      >
        <motion.div
          layout
          animate={{ x: value ? 28 : 4 }}
          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          className="absolute top-1 w-5 h-5 rounded-full bg-white shadow"
        />
      </button>
    </div>
  );

  return (
    <div className="min-h-screen px-4 py-6 max-w-md mx-auto">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <button
          onClick={() => { audio.play('click'); dispatch({ type: 'GO_HOME' }); }}
          className="text-white/30 hover:text-white/70 font-pixel text-xs mb-4 block transition-colors"
        >
          ← Back
        </button>
        <h1 className="font-pixel text-xl text-poke-yellow glow-yellow mb-1">⚙️ Settings</h1>
        <p className="font-display text-white/40 text-sm mb-8">Audio & preferences</p>
      </motion.div>

      <div className="flex flex-col gap-4">
        {/* Sound FX toggle */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <Toggle
            value={sound}
            onToggle={() => { const next = !sound; setSound(next); audio.setSoundEnabled(next); }}
            label="Sound Effects"
            icon="🔊"
          />
        </motion.div>

        {/* Music toggle */}
        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
          <Toggle
            value={music}
            onToggle={() => { const next = !music; setMusic(next); audio.setMusicEnabled(next); }}
            label="Background Music"
            icon="🎵"
          />
        </motion.div>

        {/* Volume slider */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-2xl px-5 py-4 border border-poke-border/40"
        >
          <div className="flex items-center gap-3 mb-3">
            <span className="text-xl">🎚️</span>
            <span className="font-display font-medium text-white text-base">Volume</span>
            <span className="ml-auto font-pixel text-poke-yellow text-sm">{Math.round(volume * 100)}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-2 rounded-full accent-poke-yellow cursor-pointer"
            style={{ accentColor: '#FFD700' }}
          />
        </motion.div>

        {/* Info box */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card rounded-2xl px-5 py-4 border border-poke-border/30 mt-4"
        >
          <p className="font-pixel text-xs text-white/30 leading-loose">
            DROP AUDIO FILES<br />
            INTO <span className="text-poke-yellow/60">/public/audio/</span><br />
            TO ENABLE SOUND.
          </p>
          <div className="mt-3 flex flex-col gap-1">
            {['bgm.mp3', 'click.mp3', 'correct.mp3', 'wrong.mp3', 'reveal.mp3', 'countdown.mp3', 'victory.mp3'].map((f) => (
              <span key={f} className="text-xs font-display text-white/20">• {f}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

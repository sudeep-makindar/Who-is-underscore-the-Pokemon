'use client';

import { useEffect, useRef } from 'react';
import audioManager from '@/lib/audio';
import type { SoundKey } from '@/lib/audio';

export function useAudio() {
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      audioManager.init();
    }
  }, []);

  return {
    play:             (key: SoundKey) => audioManager.play(key),
    speak:            (text: string)  => audioManager.speak(text),
    stop:             (key: SoundKey) => audioManager.stop(key),
    stopAll:          ()              => audioManager.stopAll(),
    fadeOut:          (key: SoundKey, duration?: number) => audioManager.fadeOut(key, duration),
    setVolume:        (v: number)     => audioManager.setVolume(v),
    setSoundEnabled:  (v: boolean)    => audioManager.setSoundEnabled(v),
    setMusicEnabled:  (v: boolean)    => audioManager.setMusicEnabled(v),
    isSoundEnabled:   ()              => audioManager.isSoundEnabled(),
    isMusicEnabled:   ()              => audioManager.isMusicEnabled(),
    getVolume:        ()              => audioManager.getVolume(),
  };
}

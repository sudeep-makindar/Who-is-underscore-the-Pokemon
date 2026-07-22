// Hybrid Audio Manager: Howler.js (for custom MP3s) + Web Audio Retro Synth (fallback & built-in SFX)
// Complete out-of-the-box audio support with ZERO missing files!

import { retroSynth } from './synthAudio';

let Howl: typeof import('howler').Howl | null = null;
let Howler: typeof import('howler').Howler | null = null;

export type SoundKey = 'bgm' | 'click' | 'correct' | 'wrong' | 'reveal' | 'countdown' | 'victory' | 'whos_that';

interface SoundConfig {
  src: string[];
  loop?: boolean;
  volume?: number;
}

const SOUND_CONFIGS: Record<SoundKey, SoundConfig> = {
  bgm:       { src: ['/audio/bgm.mp3'],       loop: true,  volume: 0.4 },
  click:     { src: ['/audio/click.mp3'],      loop: false, volume: 0.7 },
  correct:   { src: ['/audio/correct.mp3'],    loop: false, volume: 0.8 },
  wrong:     { src: ['/audio/wrong.mp3'],      loop: false, volume: 0.8 },
  reveal:    { src: ['/audio/reveal.mp3'],     loop: false, volume: 0.9 },
  countdown: { src: ['/audio/countdown.mp3'],  loop: false, volume: 0.6 },
  victory:   { src: ['/audio/victory.mp3'],    loop: false, volume: 0.9 },
  whos_that: { src: ['/audio/whos_that.mp3'],  loop: false, volume: 0.9 },
};

class AudioManager {
  private sounds: Partial<Record<SoundKey, InstanceType<typeof import('howler').Howl>>> = {};
  private loadedMp3s: Set<SoundKey> = new Set();
  private failedMp3s: Set<SoundKey> = new Set();
  private initialized = false;
  private soundEnabled = true;
  private musicEnabled = true;
  private masterVolume = 0.8;

  async init() {
    if (this.initialized || typeof window === 'undefined') return;
    
    // Global listener to unlock AudioContext on browser user interaction
    const unlock = () => {
      retroSynth.userInteract();
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);

    try {
      const howler = await import('howler');
      Howl = howler.Howl;
      Howler = howler.Howler;
      this.initialized = true;
    } catch (e) {
      console.warn('Howler failed to load, using synth engine:', e);
    }
  }

  private getSound(key: SoundKey): InstanceType<typeof import('howler').Howl> | null {
    if (!Howl || this.failedMp3s.has(key)) return null;
    if (!this.sounds[key]) {
      const config = SOUND_CONFIGS[key];
      try {
        const sound = new Howl({
          src: config.src,
          loop: config.loop ?? false,
          volume: (config.volume ?? 0.8) * this.masterVolume,
          html5: key === 'bgm',
          onload: () => {
            this.loadedMp3s.add(key);
          },
          onloaderror: () => {
            this.failedMp3s.add(key);
          },
        });
        this.sounds[key] = sound;
      } catch (e) {
        this.failedMp3s.add(key);
        return null;
      }
    }
    return this.sounds[key] ?? null;
  }

  play(key: SoundKey) {
    retroSynth.userInteract();
    
    if (!this.soundEnabled && key !== 'bgm') return;
    if (key === 'bgm' && !this.musicEnabled) return;

    // Attempt to play MP3 file if loaded
    const sound = this.getSound(key);
    let playedMp3 = false;

    if (sound && this.loadedMp3s.has(key)) {
      try {
        if (key === 'bgm') {
          if (!sound.playing()) sound.play();
        } else {
          sound.play();
        }
        playedMp3 = true;
      } catch {
        playedMp3 = false;
      }
    }

    // Fallback to Web Audio Retro Synth if MP3 is missing or not ready
    if (!playedMp3) {
      retroSynth.playSound(key);
    }
  }

  speak(text: string) {
    retroSynth.userInteract();
    retroSynth.speak(text);
  }

  stop(key: SoundKey) {
    const sound = this.sounds[key];
    if (sound) {
      try { sound.stop(); } catch { /* silent */ }
    }
    if (key === 'bgm') {
      retroSynth.stopBgm();
    }
  }

  stopAll() {
    Object.keys(this.sounds).forEach((k) => this.stop(k as SoundKey));
    retroSynth.stopBgm();
  }

  fadeOut(key: SoundKey, duration = 1000) {
    const sound = this.sounds[key];
    if (sound) {
      try {
        sound.fade(sound.volume(), 0, duration);
        setTimeout(() => sound.stop(), duration);
      } catch { /* silent */ }
    }
    if (key === 'bgm') {
      retroSynth.stopBgm();
    }
  }

  setVolume(volume: number) {
    this.masterVolume = Math.max(0, Math.min(1, volume));
    retroSynth.setVolume(this.masterVolume);
    if (Howler) {
      try { (Howler as any).volume(this.masterVolume); } catch { /* silent */ }
    }
  }

  setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
    retroSynth.setSoundEnabled(enabled);
    if (!enabled) this.stopAll();
  }

  setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    retroSynth.setMusicEnabled(enabled);
    if (!enabled) this.stop('bgm');
    else this.play('bgm');
  }

  isMusicEnabled() { return this.musicEnabled; }
  isSoundEnabled() { return this.soundEnabled; }
  getVolume() { return this.masterVolume; }
}

// Singleton
const audioManager = new AudioManager();
export default audioManager;

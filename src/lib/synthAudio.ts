// Web Audio API Retro Synth Engine for "Who's That Pokémon? — Friend Edition"
// Generates authentic 8-bit / 16-bit Pokémon-style sound effects & music procedurally.

type SoundKey = 'bgm' | 'click' | 'correct' | 'wrong' | 'reveal' | 'countdown' | 'victory' | 'whos_that';

class RetroSynthEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private bgmGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  
  private isBgmPlaying = false;
  private bgmTimer: number | null = null;
  private currentBgmStep = 0;
  
  private soundEnabled = true;
  private musicEnabled = true;
  private masterVolume = 0.8;

  private initCtx() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return;
    }
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;

    this.ctx = new AudioCtx();
    
    // Master Gain
    this.masterGain = this.ctx.createGain();
    this.masterGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
    this.masterGain.connect(this.ctx.destination);

    // SFX Gain
    this.sfxGain = this.ctx.createGain();
    this.sfxGain.gain.setValueAtTime(1.0, this.ctx.currentTime);
    this.sfxGain.connect(this.masterGain);

    // BGM Gain
    this.bgmGain = this.ctx.createGain();
    this.bgmGain.gain.setValueAtTime(0.35, this.ctx.currentTime);
    this.bgmGain.connect(this.masterGain);
  }

  // Ensure AudioContext is initialized on user gesture
  public userInteract() {
    this.initCtx();
  }

  public setVolume(vol: number) {
    this.masterVolume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setValueAtTime(this.masterVolume, this.ctx.currentTime);
    }
  }

  public setSoundEnabled(enabled: boolean) {
    this.soundEnabled = enabled;
  }

  public setMusicEnabled(enabled: boolean) {
    this.musicEnabled = enabled;
    if (!enabled) {
      this.stopBgm();
    } else if (!this.isBgmPlaying) {
      this.playBgm();
    }
  }

  // Speech Synthesizer Announcer ("Who's That Pokémon?" & "It's Eshazard!")
  public speak(text: string) {
    if (!this.soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel(); // Stop prior speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.72; // Very clear, unhurried, epic narrator pace
      utterance.pitch = 1.0;  // Natural human vocal pitch

      // Pick best natural English voice available
      const voices = window.speechSynthesis.getVoices();
      const naturalVoice = voices.find(
        (v) => v.lang.startsWith('en') && (v.name.includes('Natural') || v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('Alex'))
      ) || voices.find((v) => v.lang.startsWith('en'));

      if (naturalVoice) {
        utterance.voice = naturalVoice;
      }

      utterance.volume = this.masterVolume;
      window.speechSynthesis.speak(utterance);
    } catch (e) {
      // SpeechSynthesis silent fallback
    }
  }

  // ─── SFX SYNTHESIZERS ──────────────────────────────────────────────────

  public playSound(key: SoundKey) {
    if (!this.soundEnabled && key !== 'bgm') return;
    this.initCtx();
    if (!this.ctx || !this.sfxGain) return;

    switch (key) {
      case 'click':
        this.playClick();
        break;
      case 'correct':
        this.playCorrect();
        break;
      case 'wrong':
        this.playWrong();
        break;
      case 'reveal':
        this.playReveal();
        break;
      case 'countdown':
        this.playCountdown();
        break;
      case 'victory':
        this.playVictory();
        break;
      case 'whos_that':
        this.playWhosThat();
        break;
      case 'bgm':
        if (this.musicEnabled) this.playBgm();
        break;
    }
  }

  // 1. Button Click SFX (Classic 8-bit blip)
  private playClick() {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'square';
    osc.frequency.setValueAtTime(880, now); // A5
    osc.frequency.exponentialRampToValueAtTime(300, now + 0.05);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.05);
  }

  // 2. Correct Answer SFX (Pokémon Item Get / Level Up 4-note chime)
  private playCorrect() {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    
    const notes = [523.25, 659.25, 783.99, 1046.50];
    const duration = 0.08;

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const startTime = now + idx * duration;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, startTime);

      const noteVol = idx === notes.length - 1 ? 0.4 : 0.3;
      const noteLen = idx === notes.length - 1 ? 0.3 : duration;

      gain.gain.setValueAtTime(noteVol, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + noteLen);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(startTime);
      osc.stop(startTime + noteLen);
    });
  }

  // 3. Wrong Answer SFX (Retro 8-bit error buzzer)
  private playWrong() {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc1.type = 'sawtooth';
    osc2.type = 'square';

    osc1.frequency.setValueAtTime(150, now);
    osc1.frequency.linearRampToValueAtTime(90, now + 0.35);

    osc2.frequency.setValueAtTime(158, now);
    osc2.frequency.linearRampToValueAtTime(94, now + 0.35);

    gain.gain.setValueAtTime(0.4, now);
    gain.gain.exponentialRampToValueAtTime(0.01, now + 0.35);

    osc1.connect(gain);
    osc2.connect(gain);
    gain.connect(this.sfxGain);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + 0.35);
    osc2.stop(now + 0.35);
  }

  // 4. Reveal Sound SFX (Iconic "Who's That Pokémon?" Reveal Sparkle Fanfare)
  private playReveal() {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const arpeggio = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
    const stepTime = 0.04;

    arpeggio.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const startTime = now + idx * stepTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.25, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + 0.12);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(startTime);
      osc.stop(startTime + 0.12);
    });

    const chordNotes = [523.25, 659.25, 783.99, 1046.50];
    const chordStart = now + arpeggio.length * stepTime;

    chordNotes.forEach((freq) => {
      if (!this.ctx || !this.sfxGain) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, chordStart);

      gain.gain.setValueAtTime(0.2, chordStart);
      gain.gain.exponentialRampToValueAtTime(0.001, chordStart + 0.8);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(chordStart);
      osc.stop(chordStart + 0.8);
    });
  }

  // 5. Countdown Tick SFX
  private playCountdown() {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1200, now);
    osc.frequency.exponentialRampToValueAtTime(600, now + 0.04);

    gain.gain.setValueAtTime(0.3, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);

    osc.connect(gain);
    gain.connect(this.sfxGain);

    osc.start(now);
    osc.stop(now + 0.04);
  }

  // 6. Victory Fanfare SFX
  private playVictory() {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    const melody = [
      { f: 523.25, d: 0.12, t: 0.00 },
      { f: 523.25, d: 0.12, t: 0.14 },
      { f: 523.25, d: 0.12, t: 0.28 },
      { f: 523.25, d: 0.35, t: 0.42 },
      { f: 415.30, d: 0.18, t: 0.80 },
      { f: 466.16, d: 0.18, t: 1.00 },
      { f: 523.25, d: 0.25, t: 1.20 },
      { f: 466.16, d: 0.12, t: 1.48 },
      { f: 523.25, d: 0.60, t: 1.62 },
    ];

    melody.forEach((note) => {
      if (!this.ctx || !this.sfxGain) return;
      const startTime = now + note.t;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'square';
      osc.frequency.setValueAtTime(note.f, startTime);

      gain.gain.setValueAtTime(0.35, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + note.d);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(startTime);
      osc.stop(startTime + note.d);
    });
  }

  // 7. "Who's That Pokémon?" Intro Sound & Vocal Stinger
  private playWhosThat() {
    if (!this.ctx || !this.sfxGain) return;
    const now = this.ctx.currentTime;

    // Classic 3-note suspense call: G4 -> C5 -> E5 -> G5 pitch swell
    const notes = [392.00, 523.25, 659.25, 783.99];
    const duration = 0.12;

    notes.forEach((freq, idx) => {
      if (!this.ctx || !this.sfxGain) return;
      const startTime = now + idx * duration;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, startTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 1.05, startTime + duration);

      gain.gain.setValueAtTime(0.3, startTime);
      gain.gain.exponentialRampToValueAtTime(0.01, startTime + duration * 1.5);

      osc.connect(gain);
      gain.connect(this.sfxGain);

      osc.start(startTime);
      osc.stop(startTime + duration * 1.5);
    });
  }

  // ─── PROCEDURAL BGM ───────────────────────────────────────────────────

  public playBgm() {
    if (this.isBgmPlaying || !this.musicEnabled) return;
    this.initCtx();
    if (!this.ctx || !this.bgmGain) return;

    this.isBgmPlaying = true;
    this.currentBgmStep = 0;
    this.scheduleBgmLoop();
  }

  public stopBgm() {
    this.isBgmPlaying = false;
    if (this.bgmTimer !== null) {
      window.clearTimeout(this.bgmTimer);
      this.bgmTimer = null;
    }
  }

  private scheduleBgmLoop() {
    if (!this.isBgmPlaying || !this.ctx || !this.bgmGain) return;

    const stepDuration = 0.11;
    const totalSteps = 32;

    const C4 = 261.63, E4 = 329.63, F4 = 349.23, G4 = 392.00, B4 = 493.88;
    const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99;

    const melodyPattern = [
      E5, 0, G5, E5, C5, 0, D5, E5,  F5, 0, E5, D5, C5, 0, G4, 0,
      E5, 0, G5, E5, C5, 0, D5, E5,  D5, C5, B4, C5, D5, 0, G4, 0
    ];

    const bassPattern = [
      C4, 0, C4, 0, E4, 0, E4, 0,  F4, 0, F4, 0, G4, 0, G4, 0,
      C4, 0, C4, 0, E4, 0, E4, 0,  G4, 0, G4, 0, C4, 0, C4, 0
    ];

    const now = this.ctx.currentTime;

    for (let i = 0; i < totalSteps; i++) {
      const time = now + i * stepDuration;

      const noteFreq = melodyPattern[i];
      if (noteFreq > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(noteFreq, time);

        gain.gain.setValueAtTime(0.12, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + stepDuration * 0.85);

        osc.connect(gain);
        gain.connect(this.bgmGain);

        osc.start(time);
        osc.stop(time + stepDuration * 0.85);
      }

      const bassFreq = bassPattern[i];
      if (bassFreq > 0) {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(bassFreq * 0.5, time);

        gain.gain.setValueAtTime(0.18, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + stepDuration * 0.9);

        osc.connect(gain);
        gain.connect(this.bgmGain);

        osc.start(time);
        osc.stop(time + stepDuration * 0.9);
      }

      if (i % 2 === 1) {
        const bufferSize = this.ctx.sampleRate * 0.02;
        const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let j = 0; j < bufferSize; j++) {
          data[j] = Math.random() * 2 - 1;
        }

        const noise = this.ctx.createBufferSource();
        noise.buffer = buffer;

        const filter = this.ctx.createBiquadFilter();
        filter.type = 'highpass';
        filter.frequency.setValueAtTime(5000, time);

        const gain = this.ctx.createGain();
        gain.gain.setValueAtTime(i % 4 === 3 ? 0.08 : 0.04, time);
        gain.gain.exponentialRampToValueAtTime(0.001, time + 0.02);

        noise.connect(filter);
        filter.connect(gain);
        gain.connect(this.bgmGain);

        noise.start(time);
        noise.stop(time + 0.02);
      }
    }

    const loopDurationMs = totalSteps * stepDuration * 1000;
    this.bgmTimer = window.setTimeout(() => {
      this.scheduleBgmLoop();
    }, loopDurationMs - 50);
  }
}

export const retroSynth = new RetroSynthEngine();

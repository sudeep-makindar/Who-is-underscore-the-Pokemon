const fs = require('fs');
const path = require('path');

// Helper to write a 16-bit Mono WAV file from an array of sample floats (-1 to +1)
function createWavBuffer(samples, sampleRate = 44100) {
  const numChannels = 1;
  const bitsPerSample = 16;
  const byteRate = (sampleRate * numChannels * bitsPerSample) / 8;
  const blockAlign = (numChannels * bitsPerSample) / 8;
  const dataSize = samples.length * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  // RIFF header
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(numChannels, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(byteRate, 28);
  buffer.writeUInt16LE(blockAlign, 32);
  buffer.writeUInt16LE(bitsPerSample, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    const val = s < 0 ? s * 0x8000 : s * 0x7FFF;
    buffer.writeInt16LE(Math.floor(val), 44 + i * 2);
  }

  return buffer;
}

const sampleRate = 44100;

function genClick() {
  const duration = 0.06;
  const len = Math.floor(sampleRate * duration);
  const samples = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    const freq = 880 + (300 - 880) * (t / duration);
    const env = 1 - (t / duration);
    const phase = (t * freq) % 1;
    samples[i] = (phase > 0.5 ? 1 : -1) * env * 0.3;
  }
  return createWavBuffer(samples);
}

function genCorrect() {
  const notes = [523.25, 659.25, 783.99, 1046.50];
  const stepDur = 0.08;
  const len = Math.floor(sampleRate * (notes.length * stepDur + 0.2));
  const samples = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const start = Math.floor(idx * stepDur * sampleRate);
    const noteLen = idx === notes.length - 1 ? 0.3 : stepDur;
    const count = Math.floor(noteLen * sampleRate);

    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 8);
      const phase = (t * freq) % 1;
      const wave = phase > 0.5 ? 1 : -1;
      if (start + i < len) {
        samples[start + i] += wave * env * 0.35;
      }
    }
  });

  return createWavBuffer(samples);
}

function genWrong() {
  const duration = 0.35;
  const len = Math.floor(sampleRate * duration);
  const samples = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    const freq1 = 150 - 60 * (t / duration);
    const freq2 = 158 - 64 * (t / duration);
    const env = Math.exp(-t * 6);

    const saw1 = ((t * freq1) % 1) * 2 - 1;
    const saw2 = ((t * freq2) % 1) * 2 - 1;
    samples[i] = (saw1 + saw2) * 0.5 * env * 0.4;
  }
  return createWavBuffer(samples);
}

function genReveal() {
  const arpeggio = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50, 1318.51, 1567.98];
  const stepDur = 0.04;
  const chordStart = arpeggio.length * stepDur;
  const totalDur = chordStart + 0.8;
  const len = Math.floor(sampleRate * totalDur);
  const samples = new Float32Array(len);

  arpeggio.forEach((freq, idx) => {
    const start = Math.floor(idx * stepDur * sampleRate);
    const count = Math.floor(0.12 * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 12);
      const wave = ((t * freq) % 1) > 0.5 ? 1 : -1;
      if (start + i < len) {
        samples[start + i] += wave * env * 0.25;
      }
    }
  });

  const chordNotes = [523.25, 659.25, 783.99, 1046.50];
  const cStart = Math.floor(chordStart * sampleRate);
  const cCount = Math.floor(0.8 * sampleRate);

  chordNotes.forEach((freq) => {
    for (let i = 0; i < cCount; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 4);
      const phase = (t * freq) % 1;
      const wave = Math.abs(phase * 4 - 2) - 1;
      if (cStart + i < len) {
        samples[cStart + i] += wave * env * 0.15;
      }
    }
  });

  return createWavBuffer(samples);
}

function genCountdown() {
  const duration = 0.05;
  const len = Math.floor(sampleRate * duration);
  const samples = new Float32Array(len);
  for (let i = 0; i < len; i++) {
    const t = i / sampleRate;
    const freq = 1200 - 600 * (t / duration);
    const env = Math.exp(-t * 50);
    samples[i] = Math.sin(2 * Math.PI * freq * t) * env * 0.4;
  }
  return createWavBuffer(samples);
}

function genVictory() {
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

  const totalDur = 2.4;
  const len = Math.floor(sampleRate * totalDur);
  const samples = new Float32Array(len);

  melody.forEach((note) => {
    const start = Math.floor(note.t * sampleRate);
    const count = Math.floor(note.d * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 6);
      const wave = ((t * note.f) % 1) > 0.5 ? 1 : -1;
      if (start + i < len) {
        samples[start + i] += wave * env * 0.35;
      }
    }
  });

  return createWavBuffer(samples);
}

// 7. Whos That Pokémon Callout Stinger
function genWhosThat() {
  const notes = [392.00, 523.25, 659.25, 783.99];
  const stepDur = 0.12;
  const totalDur = notes.length * stepDur + 0.3;
  const len = Math.floor(sampleRate * totalDur);
  const samples = new Float32Array(len);

  notes.forEach((freq, idx) => {
    const start = Math.floor(idx * stepDur * sampleRate);
    const count = Math.floor(0.25 * sampleRate);
    for (let i = 0; i < count; i++) {
      const t = i / sampleRate;
      const env = Math.exp(-t * 7);
      const wave = Math.sin(2 * Math.PI * freq * t);
      if (start + i < len) {
        samples[start + i] += wave * env * 0.35;
      }
    }
  });

  return createWavBuffer(samples);
}

function genBgm() {
  const stepDur = 0.11;
  const totalSteps = 32;
  const totalDur = totalSteps * stepDur;
  const len = Math.floor(sampleRate * totalDur);
  const samples = new Float32Array(len);

  const C4 = 261.63, E4 = 329.63, F4 = 349.23, G4 = 392.00, B4 = 493.88;
  const C5 = 523.25, D5 = 587.33, E5 = 659.25, F5 = 698.46, G5 = 783.99;

  const melody = [
    E5, 0, G5, E5, C5, 0, D5, E5,  F5, 0, E5, D5, C5, 0, G4, 0,
    E5, 0, G5, E5, C5, 0, D5, E5,  D5, C5, B4, C5, D5, 0, G4, 0
  ];

  const bass = [
    C4, 0, C4, 0, E4, 0, E4, 0,  F4, 0, F4, 0, G4, 0, G4, 0,
    C4, 0, C4, 0, E4, 0, E4, 0,  G4, 0, G4, 0, C4, 0, C4, 0
  ];

  for (let i = 0; i < totalSteps; i++) {
    const start = Math.floor(i * stepDur * sampleRate);
    const count = Math.floor(stepDur * 0.85 * sampleRate);

    if (melody[i] > 0) {
      const freq = melody[i];
      for (let j = 0; j < count; j++) {
        const t = j / sampleRate;
        const env = Math.exp(-t * 10);
        const wave = ((t * freq) % 1) > 0.5 ? 1 : -1;
        if (start + j < len) samples[start + j] += wave * env * 0.15;
      }
    }

    if (bass[i] > 0) {
      const freq = bass[i] * 0.5;
      for (let j = 0; j < count; j++) {
        const t = j / sampleRate;
        const env = Math.exp(-t * 8);
        const phase = (t * freq) % 1;
        const wave = Math.abs(phase * 4 - 2) - 1;
        if (start + j < len) samples[start + j] += wave * env * 0.2;
      }
    }
  }

  return createWavBuffer(samples);
}

const outDir = path.join(__dirname, '..', 'public', 'audio');
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log('Generating retro Pokémon audio files...');

fs.writeFileSync(path.join(outDir, 'click.wav'), genClick());
fs.writeFileSync(path.join(outDir, 'correct.wav'), genCorrect());
fs.writeFileSync(path.join(outDir, 'wrong.wav'), genWrong());
fs.writeFileSync(path.join(outDir, 'reveal.wav'), genReveal());
fs.writeFileSync(path.join(outDir, 'countdown.wav'), genCountdown());
fs.writeFileSync(path.join(outDir, 'victory.wav'), genVictory());
fs.writeFileSync(path.join(outDir, 'whos_that.wav'), genWhosThat());
fs.writeFileSync(path.join(outDir, 'bgm.wav'), genBgm());

['click', 'correct', 'wrong', 'reveal', 'countdown', 'victory', 'whos_that', 'bgm'].forEach(name => {
  const wavPath = path.join(outDir, `${name}.wav`);
  const mp3Path = path.join(outDir, `${name}.mp3`);
  fs.copyFileSync(wavPath, mp3Path);
});

console.log('Successfully generated all audio files in public/audio/!');

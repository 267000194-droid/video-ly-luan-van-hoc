const fs = require('node:fs');
const path = require('node:path');

const sampleRate = 48000;
const outDir = path.join(__dirname, '..', 'public', 'audio');
fs.mkdirSync(outDir, {recursive: true});

function writeWav(filename, seconds, sampleAt) {
  const count = Math.round(sampleRate * seconds);
  const dataSize = count * 2;
  const buffer = Buffer.alloc(44 + dataSize);
  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(sampleRate, 24);
  buffer.writeUInt32LE(sampleRate * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);
  for (let i = 0; i < count; i++) {
    const value = Math.max(-1, Math.min(1, sampleAt(i / sampleRate, i, count)));
    buffer.writeInt16LE(Math.round(value * 32767), 44 + i * 2);
  }
  fs.writeFileSync(path.join(outDir, filename), buffer);
}

// Original gentle classroom cue: soft pentatonic plucks over a warm, slow pad.
const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 783.99, 880, 783.99, 659.25, 587.33, 523.25, 587.33, 659.25, 783.99, 659.25, 587.33];
const noteStep = 0.39;
writeWav('bgm.wav', 60, (t) => {
  const beat = Math.floor(t / noteStep);
  const noteT = t - beat * noteStep;
  const noteDuration = 0.54;
  const env = noteT < 0.025 ? noteT / 0.025 : Math.exp(-(noteT - 0.025) * 4.5);
  const freq = melody[beat % melody.length] * (Math.floor(beat / melody.length) % 2 === 0 ? 1 : 0.5);
  const pluck = (Math.sin(2 * Math.PI * freq * noteT) + 0.28 * Math.sin(2 * Math.PI * freq * 2 * noteT)) * env * 0.105;
  const chordRoot = [130.81, 174.61, 146.83, 196][Math.floor(t / 3.12) % 4];
  const padEnv = Math.min(1, (t % 3.12) / 0.45, (3.12 - (t % 3.12)) / 0.55);
  const pad = (Math.sin(2 * Math.PI * chordRoot * t) + 0.5 * Math.sin(2 * Math.PI * chordRoot * 1.5 * t)) * Math.max(0, padEnv) * 0.025;
  const pulse = 0.008 * Math.sin(2 * Math.PI * 2 * t);
  const startFade = Math.min(1, t / 0.7);
  return (pluck + pad + pulse) * startFade;
});

// Two distinct original, offline background cues for the exact 20s / 25s cuts.
const warmNotes = [392, 493.88, 587.33, 493.88, 440, 523.25, 659.25, 523.25];
writeWav('music-part-1.wav', 20, (t) => {
  const step = 0.5; const local = t % step; const note = warmNotes[Math.floor(t / step) % warmNotes.length];
  const env = Math.exp(-local * 3.2) * Math.min(1, local / 0.025);
  const pad = Math.sin(2 * Math.PI * (note / 2) * t) * 0.018;
  return (Math.sin(2 * Math.PI * note * local) * 0.075 + Math.sin(2 * Math.PI * note * 2 * local) * 0.018) * env + pad;
});
const hopeful = [523.25, 659.25, 783.99, 880, 783.99, 659.25, 587.33, 783.99];
writeWav('music-part-2.wav', 25, (t) => {
  const step = 0.42; const local = t % step; const note = hopeful[Math.floor(t / step) % hopeful.length];
  const env = Math.exp(-local * 2.7) * Math.min(1, local / 0.02);
  const bass = Math.sin(2 * Math.PI * ([130.81, 146.83, 174.61, 196][Math.floor(t / 3.36) % 4]) * t) * 0.018;
  return (Math.sin(2 * Math.PI * note * local) * 0.072 + Math.sin(2 * Math.PI * note * 1.5 * local) * 0.016) * env + bass;
});

// Dry paper friction with several tiny grainy swishes.
writeWav('paper-rustle.wav', 0.72, (t) => {
  let noise = 0;
  const seed = Math.floor(t * sampleRate);
  let x = (seed * 1664525 + 1013904223) >>> 0;
  x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
  noise = (x / 0xffffffff) * 2 - 1;
  const swell = Math.max(0, Math.sin(Math.PI * t / 0.72)) ** 0.8;
  const grains = 0.48 + 0.3 * Math.sin(2 * Math.PI * 7 * t) + 0.18 * Math.sin(2 * Math.PI * 13 * t);
  return noise * swell * grains * 0.26;
});

// Firm stamp: low rounded impact plus a short paper click.
writeWav('stamp-thump.wav', 0.58, (t) => {
  const thudEnv = Math.exp(-t * 13);
  const clickEnv = Math.exp(-t * 38);
  const thud = Math.sin(2 * Math.PI * (96 - 28 * t) * t) * thudEnv * 0.56;
  const click = (Math.sin(2 * Math.PI * 1450 * t) + Math.sin(2 * Math.PI * 2130 * t) * 0.3) * clickEnv * 0.16;
  return thud + click;
});

// Bright glassy three-part chime.
writeWav('bright-ting.wav', 1.05, (t) => {
  const env = Math.exp(-t * 3.8);
  return env * (Math.sin(2 * Math.PI * 1046.5 * t) * 0.34 + Math.sin(2 * Math.PI * 1568 * t) * 0.2 + Math.sin(2 * Math.PI * 2093 * t) * 0.1);
});

// Short soft pop / paper spring sound for each title and name card.
writeWav('paper-pop.wav', 0.34, (t) => {
  const sweep = Math.sin(2 * Math.PI * (720 * t - 560 * t * t));
  const env = Math.exp(-t * 12);
  let x = (Math.floor(t * sampleRate) * 1103515245 + 12345) >>> 0;
  x = (x ^ (x >>> 11)) >>> 0;
  const noise = (x / 0xffffffff) * 2 - 1;
  return sweep * env * 0.34 + noise * Math.exp(-t * 40) * 0.11;
});

// Curtain pull: soft friction swish with a light wooden rail tick at the end.
writeWav('curtain-rustle.wav', 1.15, (t) => {
  let x = (Math.floor(t * sampleRate) * 1664525 + 1013904223) >>> 0;
  x ^= x << 13; x ^= x >>> 17; x ^= x << 5;
  const noise = (x / 0xffffffff) * 2 - 1;
  const envelope = Math.sin(Math.PI * Math.min(1, t / 1.15)) ** 0.7;
  const tick = Math.exp(-Math.max(0, t - 0.88) * 50) * Math.sin(2 * Math.PI * 680 * t) * 0.22;
  return noise * envelope * 0.13 + tick;
});

console.log(`Generated original WAV music and SFX in ${outDir}`);

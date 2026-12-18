// Every sound in Rooftop is made here with Web Audio nodes from the kit's
// context and sent to the kit's output: the rain, a low synth score that
// tightens with the patrols, drone hum, the zip-line whine, and every hit, step
// and siren.
import type { Kit } from '../platform/kit/types';

export type SoundName =
  | 'jump' | 'land' | 'vault' | 'step' | 'glassstep' | 'zip' | 'crack' | 'shatter' | 'pickup' | 'deliver'
  | 'steal' | 'spotted' | 'zap' | 'lost' | 'siren' | 'fall' | 'win' | 'lose' | 'thunder' | 'tick' | 'sprint'
  | 'flare' | 'ignite' | 'lure' | 'dazzle' | 'flow' | 'cache' | 'hunt' | 'shove' | 'empty';

export interface SoundState {
  /** 0..1: how near the nearest drone is. */
  drone: number;
  /** 0..1: how close a drone is to locking or firing. */
  threat: number;
  /** Zip-line speed 0..1, 0 when not riding. */
  zip: number;
  /** 0..1, rises with deliveries and the curfew. */
  tension: number;
  /** Running speed 0..1 for the wind in the ears. */
  speed: number;
}

export interface Sound {
  update(dt: number, state: SoundState): void;
  play(name: SoundName): void;
}

// A minor, four chords: Am, F, G, Em. Each row is the pad's notes as semitones from A2.
const CHORDS = [[0, 3, 7, 12], [-4, 0, 3, 8], [-2, 2, 5, 10], [-5, -2, 2, 7]];
const BASS = [0, -4, -2, -5];
const A2 = 110;
const hz = (semi: number) => A2 * Math.pow(2, semi / 12);

export function createSound(kit: Kit): Sound {
  const ctx = kit.audio.ctx;
  const out = kit.audio.out;
  const master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(out);

  // One second of white noise, reused by everything noisy.
  const noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i += 1) data[i] = Math.random() * 2 - 1;

  const loopNoise = (): AudioBufferSourceNode => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    src.start();
    return src;
  };

  // ---- the rain bed: a hiss, a patter and gusts ---------------------------------
  const rain = loopNoise();
  const rainHi = ctx.createBiquadFilter();
  rainHi.type = 'highpass'; rainHi.frequency.value = 900;
  const rainLo = ctx.createBiquadFilter();
  rainLo.type = 'lowpass'; rainLo.frequency.value = 6000;
  const rainGain = ctx.createGain();
  rainGain.gain.value = 0.16;
  rain.connect(rainHi).connect(rainLo).connect(rainGain).connect(master);
  const rumble = loopNoise();
  const rumbleLo = ctx.createBiquadFilter();
  rumbleLo.type = 'lowpass'; rumbleLo.frequency.value = 220;
  const rumbleGain = ctx.createGain();
  rumbleGain.gain.value = 0.22;
  rumble.connect(rumbleLo).connect(rumbleGain).connect(master);
  const wind = loopNoise();
  const windBand = ctx.createBiquadFilter();
  windBand.type = 'bandpass'; windBand.frequency.value = 500; windBand.Q.value = 0.7;
  const windGain = ctx.createGain();
  windGain.gain.value = 0;
  wind.connect(windBand).connect(windGain).connect(master);

  // ---- drone hum and the zip-line whine ----------------------------------------
  const hum = ctx.createOscillator();
  hum.type = 'sawtooth'; hum.frequency.value = 96;
  const hum2 = ctx.createOscillator();
  hum2.type = 'sawtooth'; hum2.frequency.value = 97.5;
  const humLo = ctx.createBiquadFilter();
  humLo.type = 'lowpass'; humLo.frequency.value = 700;
  const humGain = ctx.createGain();
  humGain.gain.value = 0;
  hum.connect(humLo); hum2.connect(humLo);
  humLo.connect(humGain).connect(master);
  hum.start(); hum2.start();
  const alarm = ctx.createOscillator();
  alarm.type = 'square'; alarm.frequency.value = 880;
  const alarmGain = ctx.createGain();
  alarmGain.gain.value = 0;
  const alarmLo = ctx.createBiquadFilter();
  alarmLo.type = 'lowpass'; alarmLo.frequency.value = 2400;
  alarm.connect(alarmLo).connect(alarmGain).connect(master);
  alarm.start();

  const zipSrc = loopNoise();
  const zipBand = ctx.createBiquadFilter();
  zipBand.type = 'bandpass'; zipBand.frequency.value = 1800; zipBand.Q.value = 6;
  const zipTone = ctx.createOscillator();
  zipTone.type = 'triangle'; zipTone.frequency.value = 600;
  const zipGain = ctx.createGain();
  zipGain.gain.value = 0;
  zipSrc.connect(zipBand).connect(zipGain);
  const zipToneGain = ctx.createGain();
  zipToneGain.gain.value = 0.15;
  zipTone.connect(zipToneGain).connect(zipGain);
  zipGain.connect(master);
  zipTone.start();

  // ---- the score --------------------------------------------------------------
  const music = ctx.createGain();
  music.gain.value = 0.5;
  const musicLo = ctx.createBiquadFilter();
  musicLo.type = 'lowpass'; musicLo.frequency.value = 1400;
  music.connect(musicLo).connect(master);
  const delay = ctx.createDelay(1);
  delay.delayTime.value = 0.45;
  const feedback = ctx.createGain();
  feedback.gain.value = 0.32;
  delay.connect(feedback).connect(delay);
  delay.connect(musicLo);
  const send = ctx.createGain();
  send.gain.value = 0.35;
  send.connect(delay);

  let tension = 0;
  const STEP = 60 / 96 / 4;
  let nextStep = ctx.currentTime + 0.1;
  let stepIndex = 0;

  const note = (freq: number, at: number, length: number, type: OscillatorType, gain: number, dest: AudioNode, attack = 0.01) => {
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, at);
    g.gain.linearRampToValueAtTime(gain, at + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    o.connect(g).connect(dest);
    o.start(at);
    o.stop(at + length + 0.05);
  };

  const burst = (at: number, length: number, filter: BiquadFilterType, freq: number, gain: number, dest: AudioNode, q = 1) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const f = ctx.createBiquadFilter();
    f.type = filter; f.frequency.value = freq; f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, at);
    g.gain.exponentialRampToValueAtTime(0.0001, at + length);
    src.connect(f).connect(g).connect(dest);
    src.start(at, Math.random() * 1.5);
    src.stop(at + length + 0.05);
  };

  const schedule = () => {
    while (nextStep < ctx.currentTime + 0.2) {
      const at = nextStep;
      const s = stepIndex % 16;
      const bar = Math.floor(stepIndex / 16) % 4;
      const chord = CHORDS[bar];
      if (s === 0) {
        for (const semi of chord) {
          note(hz(semi + 12), at, STEP * 16, 'sawtooth', 0.018, music, 0.8);
          note(hz(semi + 12) * 1.004, at, STEP * 16, 'sawtooth', 0.014, send, 0.8);
        }
      }
      // A bass pulse on the eighths that gets busier as the night tightens.
      if (s % 2 === 0 || (tension > 0.5 && s % 4 === 3)) note(hz(BASS[bar] - 12), at, STEP * 1.6, 'triangle', s % 8 === 0 ? 0.22 : 0.13, music);
      if (s === 0 || s === 8 || (tension > 0.35 && s === 11)) burst(at, 0.16, 'lowpass', 140, 0.5, music);
      if (tension > 0.2 && s % 2 === 1) burst(at, 0.04, 'highpass', 7000, 0.05 + tension * 0.06, music);
      if (s === 6 || s === 14) burst(at, 0.12, 'bandpass', 1800, 0.08 + tension * 0.08, send, 2);
      // A plucked arpeggio over the top.
      if (s % 3 === 0) note(hz(chord[(stepIndex / 3) % 4 | 0] + 24), at, 0.3, 'square', 0.012 + tension * 0.012, send);
      nextStep += STEP;
      stepIndex += 1;
    }
  };

  const play = (name: SoundName) => {
    const t = ctx.currentTime + 0.005;
    switch (name) {
      case 'jump': burst(t, 0.15, 'bandpass', 900, 0.25, master, 1.5); note(220, t, 0.12, 'sine', 0.08, master); break;
      case 'land': burst(t, 0.18, 'lowpass', 500, 0.5, master); burst(t, 0.08, 'highpass', 3000, 0.1, master); break;
      case 'step': burst(t, 0.06, 'bandpass', 1200 + Math.random() * 600, 0.09, master, 2); break;
      case 'glassstep':
        // Wet glass: a thin ring over the splash, so the player hears where they stand.
        burst(t, 0.05, 'bandpass', 1500 + Math.random() * 500, 0.07, master, 2);
        note(3100 + Math.random() * 900, t, 0.09, 'sine', 0.025, master);
        break;
      case 'vault': burst(t, 0.2, 'bandpass', 600, 0.35, master, 1); note(330, t, 0.15, 'triangle', 0.08, master); break;
      case 'sprint': burst(t, 0.3, 'bandpass', 1400, 0.12, master, 0.8); break;
      case 'zip': note(1400, t, 0.15, 'square', 0.05, master); burst(t, 0.25, 'highpass', 4000, 0.2, master); break;
      case 'crack':
        for (let i = 0; i < 3; i += 1) burst(t + i * 0.03, 0.05, 'highpass', 5000 + Math.random() * 3000, 0.25, master, 3);
        break;
      case 'shatter':
        for (let i = 0; i < 12; i += 1) note(2500 + Math.random() * 4000, t + Math.random() * 0.3, 0.2 + Math.random() * 0.3, 'sine', 0.05, master);
        burst(t, 0.6, 'highpass', 2500, 0.6, master);
        burst(t, 0.4, 'lowpass', 300, 0.4, master);
        break;
      case 'pickup': [0, 4, 7, 12].forEach((s, i) => note(hz(s + 24), t + i * 0.06, 0.4, 'triangle', 0.12, master)); break;
      case 'deliver':
        [0, 7, 12, 16, 19].forEach((s, i) => note(hz(s + 24), t + i * 0.08, 0.9, 'triangle', 0.13, master));
        [0, 7, 12].forEach((s) => note(hz(s + 12), t, 1.4, 'sawtooth', 0.04, send, 0.05));
        break;
      case 'steal': [12, 8, 3, -1].forEach((s, i) => note(hz(s + 12), t + i * 0.09, 0.3, 'sawtooth', 0.08, master)); break;
      case 'spotted': note(1320, t, 0.12, 'square', 0.08, master); note(1760, t + 0.14, 0.2, 'square', 0.08, master); break;
      case 'lost': note(880, t, 0.15, 'sine', 0.07, master); note(660, t + 0.15, 0.25, 'sine', 0.06, master); break;
      case 'zap': {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        o.frequency.setValueAtTime(2400, t);
        o.frequency.exponentialRampToValueAtTime(80, t + 0.35);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.25, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
        o.connect(g).connect(master);
        o.start(t); o.stop(t + 0.45);
        burst(t, 0.3, 'highpass', 3000, 0.4, master);
        break;
      }
      case 'fall': {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.setValueAtTime(700, t);
        o.frequency.exponentialRampToValueAtTime(90, t + 0.8);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.18, t);
        g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
        o.connect(g).connect(master);
        o.start(t); o.stop(t + 1);
        burst(t + 0.75, 0.4, 'lowpass', 200, 0.7, master);
        break;
      }
      case 'siren': {
        const o = ctx.createOscillator();
        o.type = 'sawtooth';
        const g = ctx.createGain();
        const f = ctx.createBiquadFilter();
        f.type = 'lowpass'; f.frequency.value = 1600;
        for (let i = 0; i < 4; i += 1) {
          o.frequency.setValueAtTime(420, t + i * 1.2);
          o.frequency.linearRampToValueAtTime(760, t + i * 1.2 + 0.6);
          o.frequency.linearRampToValueAtTime(420, t + i * 1.2 + 1.2);
        }
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(0.12, t + 0.3);
        g.gain.setValueAtTime(0.12, t + 4.2);
        g.gain.linearRampToValueAtTime(0, t + 4.8);
        o.connect(f).connect(g).connect(master);
        o.start(t); o.stop(t + 5);
        break;
      }
      case 'tick': note(2000, t, 0.05, 'square', 0.04, master); break;
      case 'flare': burst(t, 0.35, 'bandpass', 2400, 0.25, master, 1.2); note(600, t, 0.2, 'sine', 0.05, master); break;
      case 'ignite': burst(t, 0.9, 'highpass', 2500, 0.35, master); burst(t, 0.25, 'lowpass', 300, 0.5, master); break;
      case 'lure': [0, -3, -7].forEach((s2, i) => note(hz(s2 + 36), t + i * 0.07, 0.25, 'square', 0.035, master)); break;
      case 'dazzle': note(1760, t, 0.4, 'sawtooth', 0.04, master); note(1244, t + 0.05, 0.5, 'sawtooth', 0.04, master); burst(t, 0.3, 'highpass', 5000, 0.2, master); break;
      case 'flow': note(hz(24 + [0, 3, 7, 10, 12][Math.floor(Math.random() * 5)]), t, 0.35, 'triangle', 0.08, master); note(hz(36), t + 0.05, 0.25, 'sine', 0.04, master); break;
      case 'cache': [0, 7, 12].forEach((s2, i) => note(hz(s2 + 19), t + i * 0.05, 0.3, 'triangle', 0.1, master)); break;
      case 'hunt': note(440, t, 0.5, 'sawtooth', 0.07, master); note(415, t + 0.25, 0.6, 'sawtooth', 0.07, master); burst(t, 0.4, 'lowpass', 200, 0.4, master); break;
      case 'shove': burst(t, 0.18, 'lowpass', 400, 0.6, master); note(160, t, 0.15, 'triangle', 0.12, master); break;
      case 'empty': note(300, t, 0.08, 'square', 0.04, master); note(220, t + 0.09, 0.1, 'square', 0.04, master); break;
      case 'thunder':
        burst(t + 0.2, 3, 'lowpass', 160, 0.9, master);
        burst(t + 0.1, 1.2, 'lowpass', 600, 0.25, master);
        break;
      case 'win': [0, 4, 7, 11, 12, 16].forEach((s, i) => note(hz(s + 12), t + i * 0.12, 1.6, 'triangle', 0.12, master)); break;
      case 'lose': [7, 3, 0, -5].forEach((s, i) => note(hz(s), t + i * 0.25, 1.2, 'sawtooth', 0.07, master)); break;
    }
  };

  return {
    play,
    update(dt, state) {
      tension += (state.tension - tension) * Math.min(1, dt);
      schedule();
      const now = ctx.currentTime;
      humGain.gain.setTargetAtTime(state.drone * 0.07, now, 0.1);
      hum.frequency.setTargetAtTime(96 + state.threat * 40, now, 0.2);
      hum2.frequency.setTargetAtTime(97.5 + state.threat * 42, now, 0.2);
      const beep = state.threat > 0.55 ? (Math.sin(now * (8 + state.threat * 18)) > 0.6 ? 0.03 : 0) : 0;
      alarmGain.gain.setTargetAtTime(beep, now, 0.01);
      zipGain.gain.setTargetAtTime(state.zip * 0.25, now, 0.05);
      zipBand.frequency.setTargetAtTime(1200 + state.zip * 2400, now, 0.1);
      zipTone.frequency.setTargetAtTime(400 + state.zip * 900, now, 0.1);
      windGain.gain.setTargetAtTime(state.speed * 0.1 + state.zip * 0.12, now, 0.2);
      windBand.frequency.setTargetAtTime(400 + state.speed * 500, now, 0.2);
      musicLo.frequency.setTargetAtTime(1000 + tension * 2600, now, 0.5);
    },
  };
}

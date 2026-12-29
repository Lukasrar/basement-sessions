import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// low boom: a kick with a much longer tail and a slower pitch drop
const boom = new Tone.MembraneSynth({
  volume: levels.impactBoom,
  pitchDecay: 0.2,
  octaves: 4,
  oscillator: { type: 'sine' },
  envelope: { attack: 0.001, decay: 1.5, sustain: 0, release: 0.1 },
}).connect(bus);

const filter = new Tone.Filter(2000, 'lowpass').connect(bus);

// noise burst that gives the hit its crash
const crash = new Tone.NoiseSynth({
  volume: levels.impactCrash,
  noise: { type: 'white' },
  envelope: { attack: 0.001, decay: 1, sustain: 0, release: 0.1 },
}).connect(filter);

export const playImpact = (time?: number) => {
  const startAt = time ?? Tone.now();
  boom.triggerAttackRelease('E1', 1.5, startAt);
  crash.triggerAttackRelease(1, startAt);
};

import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const clank = new Tone.MetalSynth({
  volume: levels.clank,
  harmonicity: 3.1,
  modulationIndex: 3,
  resonance: 1000, // lower limit (Hz) of the built-in highpass
  octaves: 1.5, // how far above it the filter opens on the hit
  envelope: { attack: 0.001, decay: 0.15, release: 0.05 },
}).connect(bus);

export const playClank = (time?: number, velocity = 1) => {
  clank.triggerAttackRelease(200, 0.15, time, velocity);
};

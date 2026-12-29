import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const filter = new Tone.Filter(7000, 'highpass').connect(bus);

const hat = new Tone.NoiseSynth({
  volume: levels.closedHat,
  noise: { type: 'white' },
  envelope: {
    attack: 0.001,
    decay: 0.05, // short on purpose: a long decay sounds like an open hat
    sustain: 0,
    release: 0.01,
  },
}).connect(filter);

export const playClosedHat = (time?: number, velocity = 1) => {
  hat.triggerAttackRelease(0.05, time, velocity);
};

// same noise through the same filter, only left ringing longer
const openHat = new Tone.NoiseSynth({
  volume: levels.openHat,
  noise: { type: 'white' },
  envelope: { attack: 0.001, decay: 0.3, sustain: 0, release: 0.05 },
}).connect(filter);

export const playOpenHat = (time?: number, velocity = 1) => {
  openHat.triggerAttackRelease(0.3, time, velocity);
};

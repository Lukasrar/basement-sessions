import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const filter = new Tone.Filter(1500, 'bandpass').connect(bus);

const clap = new Tone.NoiseSynth({
  volume: levels.clap,
  noise: { type: 'white' },
  envelope: {
    attack: 0.001,
    decay: 0.15,
    sustain: 0,
    release: 0.01,
  },
}).connect(filter);

export const playClap = (time?: number, velocity = 1) => {
  clap.triggerAttackRelease(0.15, time, velocity);
};

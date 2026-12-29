import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const filter = new Tone.Filter(400, 'lowpass').connect(bus);

const bass = new Tone.Synth({
  volume: levels.bass,
  oscillator: { type: 'sawtooth' },
  envelope: {
    attack: 0.005,
    decay: 0.1,
    sustain: 0.4,
    release: 0.05,
  },
}).connect(filter);

export const playBass = (time?: number) => {
  bass.triggerAttackRelease('G1', 0.1, time);
};

// moves the filter cutoff (Hz) at the given audio clock time
export const setBassCutoff = (hz: number, time: number) => {
  filter.frequency.setValueAtTime(hz, time);
};

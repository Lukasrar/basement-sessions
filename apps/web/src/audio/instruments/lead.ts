import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const lead = new Tone.MonoSynth({
  volume: levels.lead,
  oscillator: { type: 'sawtooth' },
  // Q emphasises the frequencies at the cutoff: higher "sings" more
  filter: { type: 'lowpass', Q: 6 },
  envelope: { attack: 0.005, decay: 0.2, sustain: 0.1, release: 0.2 },
  filterEnvelope: {
    attack: 0.01,
    decay: 0.15,
    sustain: 0,
    release: 0.3,
    baseFrequency: 180, // Hz where the filter rests
    octaves: 2, // how far it opens above the base on each note
  },
}).connect(bus);

export const playLead = (time?: number, note = 'G3', velocity = 1) => {
  lead.triggerAttackRelease(note, 0.25, time, velocity);
};

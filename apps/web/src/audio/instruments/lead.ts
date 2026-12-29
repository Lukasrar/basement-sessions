import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const lead = new Tone.MonoSynth({
  volume: levels.lead,
  oscillator: { type: 'square' },
  // Q emphasises the frequencies at the cutoff: higher "sings" more
  filter: { type: 'lowpass', Q: 4 },
  envelope: { attack: 0.01, decay: 0.2, sustain: 0.4, release: 0.3 },
  filterEnvelope: {
    attack: 0.01,
    decay: 0.25,
    sustain: 0.2,
    release: 0.3,
    baseFrequency: 300, // Hz where the filter rests
    octaves: 2.5, // how far it opens above the base on each note
  },
}).connect(bus);

export const playLead = (time?: number) => {
  lead.triggerAttackRelease('G3', 0.25, time);
};

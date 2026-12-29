import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const filter = new Tone.Filter(800, 'lowpass').connect(bus);

const pad = new Tone.PolySynth(Tone.Synth, {
  oscillator: { type: 'sawtooth' },
  envelope: {
    attack: 1, // slow on purpose: the chord swells in
    decay: 0.5,
    sustain: 0.7,
    release: 2, // long tail after the notes are released
  },
}).connect(filter);
pad.volume.value = levels.pad;

export const playPad = (time?: number) => {
  // G minor chord, same key as the bass
  pad.triggerAttackRelease(['G2', 'A#2', 'D3'], 2, time);
};

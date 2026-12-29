import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const kick = new Tone.MembraneSynth({
  volume: levels.kick,
  pitchDecay: 0.05, // seconds for the pitch to fall to the target note
  octaves: 4,
  oscillator: { type: 'sine' },
  envelope: {
    attack: 0.001, // seconds to rise from silence to full volume
    decay: 0.4, // seconds to fall from full volume to the sustain level
    sustain: 0, // level (0 to 1, not time) held while the note is on
    release: 0.05, // seconds to fade out after the note is released
  },
}).connect(bus);

export const playKick = (time?: number, velocity = 1) => {
  kick.triggerAttackRelease('G1', 0.4, time, velocity);
};

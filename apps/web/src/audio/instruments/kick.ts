import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// The kick drum: the deep 'boom' that marks the beat.
// Musician: synth kick (MembraneSynth).
const kick = new Tone.MembraneSynth({
  // How loud this sound is, in decibels (dB). The value is 0 in mixer.ts.
  // 0 is the reference: the loudest sound in the mix.
  // Musician: channel fader at 0 dB.
  volume: levels.kick,
  // The sound starts higher and slides down. This is how long the slide
  // takes: 0.05 seconds. Longer sounds like 'piuuu', shorter like 'tak'.
  // Musician: pitch envelope time, 50 ms.
  pitchDecay: 0.05,
  // How high the slide starts. Careful: despite the name, Tone MULTIPLIES
  // the note by this number. 4 means 4 times higher (two octaves),
  // from about 196 Hz down to 49 Hz.
  // Musician: pitch sweep from G3 to G1.
  octaves: 4,
  // The shape of the sound wave. A sine is the cleanest sound,
  // with only one pitch.
  // Musician: sine, fundamental only.
  oscillator: { type: 'sine' },
  envelope: {
    // Time to go from silence to full volume: 0.001 seconds, instant.
    // Musician: attack 0.001 s.
    attack: 0.001,
    // Time to fall from full volume to the sustain level: 0.4 seconds.
    // This is the length of the kick.
    // Musician: decay 0.4 s.
    decay: 0.4,
    // Volume kept while the note is held, from 0 to 1. It is not a time.
    // 0 means the sound dies by itself after the decay.
    // Musician: sustain 0, percussive one-shot.
    sustain: 0,
    // Time to fade out after the note is let go: 0.05 seconds.
    // With sustain at 0 you almost never hear this.
    // Musician: release 0.05 s, barely audible here.
    release: 0.05,
  },
}).connect(bus);

export const playKick = (time?: number, velocity = 1) => {
  // Play one hit. In order: the note (G1, very low), how long it is held
  // (0.4 seconds), when to play it, and how strong (0 to 1).
  // Musician: G1, velocity sensitive.
  kick.triggerAttackRelease('G1', 0.4, time, velocity);
};

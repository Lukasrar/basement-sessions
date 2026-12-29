import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// A filter that keeps only the sounds around 1500 Hz and cuts what
// is much lower or much higher. It turns noise into a clap.
// Musician: band-pass at 1.5 kHz, default Q of 1.
const filter = new Tone.Filter(1500, 'bandpass').connect(bus);

// The clap, on beats 2 and 4.
// Musician: noise clap (NoiseSynth).
const clap = new Tone.NoiseSynth({
  // How loud this sound is, in decibels (dB). The value is -12 in mixer.ts.
  // Same level as the closed hat and the bass.
  // Musician: channel fader at -12 dB.
  volume: levels.clap,
  // The raw sound is white noise: a 'shhh' with all pitches at the same time.
  // Musician: white noise source, no pitch.
  noise: { type: 'white' },
  envelope: {
    // Time to go from silence to full volume: 0.001 seconds, instant.
    // Musician: attack 0.001 s.
    attack: 0.001,
    // Time to fall from full volume to the sustain level: 0.15 seconds.
    // This is the length of the clap.
    // Musician: decay 0.15 s.
    decay: 0.15,
    // Volume kept while the note is held, from 0 to 1. It is not a time.
    // 0 means the sound dies by itself after the decay.
    // Musician: sustain 0, percussive one-shot.
    sustain: 0,
    // Time to fade out after the note is let go: 0.01 seconds.
    // With sustain at 0 you almost never hear this.
    // Musician: release 0.01 s, barely audible here.
    release: 0.01,
  },
}).connect(filter);

export const playClap = (time?: number, velocity = 1) => {
  // Play one clap. In order: how long it is held (0.15 seconds), when to
  // play it, and how strong (0 to 1). Noise has no note.
  // Musician: velocity sensitive one-shot.
  clap.triggerAttackRelease(0.15, time, velocity);
};

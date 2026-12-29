import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// A filter that cuts sounds above 800 Hz, so the pad is soft and dark
// and stays in the background.
// Musician: low-pass at 800 Hz.
const filter = new Tone.Filter(800, 'lowpass').connect(bus);

// The pad: a long soft chord. PolySynth can play many notes at once;
// each note is a copy of a simple synth.
// Musician: polyphonic saw pad.
const pad = new Tone.PolySynth(Tone.Synth, {
  // The shape of the sound wave. A sawtooth is bright and buzzy, with many
  // high pitches inside it.
  // Musician: saw, all harmonics, good for filtering.
  oscillator: { type: 'sawtooth' },
  envelope: {
    // Time to go from silence to full volume: 1 second.
    // Slow on purpose: the chord grows in.
    // Musician: slow 1 s swell.
    attack: 1,
    // Time to fall from full volume to the sustain level: 0.5 seconds.
    // Musician: decay 0.5 s.
    decay: 0.5,
    // Volume kept while the chord is held, from 0 to 1: here 70%.
    // Musician: sustain 0.7.
    sustain: 0.7,
    // Time to fade out after the chord is let go: 2 seconds.
    // A long tail that overlaps the next chord.
    // Musician: 2 s release.
    release: 2,
  },
}).connect(filter);
// How loud this sound is, in decibels (dB). The value is -22 in mixer.ts.
// The quietest: it fills the space behind.
// Musician: channel fader at -22 dB.
pad.volume.value = levels.pad;

export const playPad = (time?: number, velocity = 1) => {
  // Play the chord. In order: the three notes, how long they are held
  // (2 seconds, about one bar), when to play, and how strong (0 to 1).
  // Musician: G5 power chord (G2, D3, G3), no third.
  pad.triggerAttackRelease(['G2', 'D3', 'G3'], 2, time, velocity);
};

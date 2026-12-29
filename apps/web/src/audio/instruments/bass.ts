import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// A filter that lets low sounds pass and cuts high sounds.
// 400 is the starting point in Hz. While the music plays, the engine
// moves it between 200 and 1600 Hz, so the bass opens and closes.
// Musician: low-pass, 12 dB/oct, cutoff automated over 4 bars.
const filter = new Tone.Filter(400, 'lowpass').connect(bus);

// The bass: the low notes that roll between the kicks.
// Musician: mono synth bass (Synth).
const bass = new Tone.Synth({
  // How loud this sound is, in decibels (dB). The value is -12 in mixer.ts.
  // Lower than the kick, so the two do not fight.
  // Musician: channel fader at -12 dB.
  volume: levels.bass,
  // The shape of the sound wave. A sawtooth is bright and buzzy, with many
  // high pitches inside it.
  // Musician: saw, all harmonics, good for filtering.
  oscillator: { type: 'sawtooth' },
  envelope: {
    // Time to go from silence to full volume: 0.005 seconds, almost instant.
    // Musician: attack 0.005 s.
    attack: 0.005,
    // Time to fall from full volume to the sustain level: 0.1 seconds.
    // Musician: decay 0.1 s.
    decay: 0.1,
    // Volume kept while the note is held, from 0 to 1: here 40%.
    // The note is held for only 0.1 seconds, so you barely hear this level.
    // Musician: sustain 40%, hardly reached with a 100 ms gate.
    sustain: 0.4,
    // Time to fade out after the note is let go: 0.05 seconds.
    // Short, so one note does not cover the next.
    // Musician: tight 50 ms release.
    release: 0.05,
  },
}).connect(filter);

export const playBass = (time?: number, velocity = 1) => {
  // Play one note. In order: the note (G1), how long it is held
  // (0.1 seconds), when to play it, and how strong (0 to 1).
  // Musician: G1 pedal note, velocity gives the accents.
  bass.triggerAttackRelease('G1', 0.1, time, velocity);
};

// Change the filter at an exact moment. Higher value = brighter bass.
// Musician: cutoff automation, in Hz.
export const setBassCutoff = (hz: number, time: number) => {
  filter.frequency.setValueAtTime(hz, time);
};

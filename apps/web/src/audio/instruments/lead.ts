import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// The lead: plays the melody, one note at a time.
// Musician: dark mono stab (MonoSynth).
const lead = new Tone.MonoSynth({
  // How loud this sound is, in decibels (dB). The value is -16 in mixer.ts.
  // Behind the drums and the bass.
  // Musician: channel fader at -16 dB.
  volume: levels.lead,
  // The shape of the sound wave. A sawtooth is bright and buzzy, with many
  // high pitches inside it.
  // Musician: saw, all harmonics, good for filtering.
  oscillator: { type: 'sawtooth' },
  // A filter that cuts the high sounds. Q makes the sounds right at the
  // limit louder: higher Q = sharper, more 'nasal' voice.
  // Musician: resonant low-pass, Q 6.
  filter: { type: 'lowpass', Q: 6 },
  // How the VOLUME moves: 0.005 s to start (attack), 0.2 s to fall
  // (decay) to 10% (sustain), 0.2 s to fade after letting go (release).
  // Musician: amp ADSR: 5 ms, 200 ms, 0.1, 200 ms.
  envelope: { attack: 0.005, decay: 0.2, sustain: 0.1, release: 0.2 },
  // How the FILTER moves on each note. This makes the sound go
  // from bright to dark.
  // Musician: filter ADSR, gives the pluck.
  filterEnvelope: {
    // Time for the filter to open: 0.01 seconds.
    // Musician: filter attack 10 ms.
    attack: 0.01,
    // Time for the filter to close again: 0.15 seconds.
    // Shorter = drier sound.
    // Musician: filter decay 150 ms.
    decay: 0.15,
    // How open the filter stays while the note is held, from 0 to 1.
    // 0 means it closes completely.
    // Musician: filter sustain 0.
    sustain: 0,
    // Time for the filter to close after the note is let go. With sustain
    // at 0 it is already closed, so you barely hear this.
    // Musician: filter release 300 ms, barely audible.
    release: 0.3,
    // Where the filter rests when closed: 180 Hz. Lower = darker.
    // Musician: cutoff floor 180 Hz.
    baseFrequency: 180,
    // How far the filter opens above that: 2 octaves, up to 720 Hz.
    // Musician: filter envelope amount, 2 oct.
    octaves: 2,
  },
}).connect(bus);

// If nobody says which note or how strong, use G3 and full strength.
// Musician: defaults for the debug button.
export const playLead = (time?: number, note = 'G3', velocity = 1) => {
  // Play one note. In order: the note, how long it is held
  // (0.25 seconds), when to play it, and how strong (0 to 1).
  // Musician: 250 ms gate, velocity sensitive.
  lead.triggerAttackRelease(note, 0.25, time, velocity);
};

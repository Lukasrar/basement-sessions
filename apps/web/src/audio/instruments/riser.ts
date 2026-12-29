import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// A filter that keeps only the sounds around one point. It starts at
// 200 Hz and is moved up when the riser plays.
// Musician: band-pass, swept.
const filter = new Tone.Filter(200, 'bandpass').connect(bus);

// The riser: noise that climbs and builds tension before a change.
// Musician: noise sweep up (NoiseSynth).
const riser = new Tone.NoiseSynth({
  // How loud this sound is, in decibels (dB). The value is -14 in mixer.ts.
  // Its loudest point, at the end of the climb.
  // Musician: channel fader at -14 dB.
  volume: levels.riser,
  // The raw sound is white noise: a 'shhh' with all pitches at the same time.
  // Musician: white noise source, no pitch.
  noise: { type: 'white' },
  // The volume takes 4 s to reach the top (attack), does not fall
  // (decay 0), stays at 100% (sustain 1) and stops fast (release 0.05 s).
  // Musician: 4 s fade-in, fast cut.
  envelope: { attack: 4, decay: 0, sustain: 1, release: 0.05 },
}).connect(filter);

// 'seconds' is how long the climb lasts. If nobody says, it is 4.
// Musician: length of the build-up.
export const playRiser = (time?: number, seconds = 4) => {
  const startAt = time ?? Tone.now();

  // Erase the movement planned by a riser that played before.
  // Musician: clears old automation.
  filter.frequency.cancelScheduledValues(startAt);
  // Start the filter low, at 200 Hz.
  // Musician: sweep start.
  filter.frequency.setValueAtTime(200, startAt);
  // Move the filter up to 8000 Hz during the whole climb.
  // 'Exponential' sounds like a steady climb to the ear.
  // Musician: sweep from 200 Hz to 8 kHz, over 5 octaves.
  filter.frequency.exponentialRampToValueAtTime(8000, startAt + seconds);

  // Make the volume climb for the same time as the filter.
  // Musician: amp and filter rise together.
  riser.envelope.attack = seconds;
  // Play it: held for the whole climb, then it stops.
  // Musician: one-shot, no velocity control.
  riser.triggerAttackRelease(seconds, startAt);
};

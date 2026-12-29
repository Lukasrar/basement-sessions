import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// A filter that lets high sounds pass and cuts everything below
// 5000 Hz. Lower than the hats, so the ride has more body.
// Musician: high-pass at 5 kHz.
const filter = new Tone.Filter(5000, 'highpass').connect(bus);

// The ride cymbal: a long, soft 'tssshh'.
// Musician: noise ride (NoiseSynth).
const ride = new Tone.NoiseSynth({
  // How loud this sound is, in decibels (dB). The value is -20 in mixer.ts.
  // Quiet, because it rings for a long time.
  // Musician: channel fader at -20 dB.
  volume: levels.ride,
  // The raw sound is white noise: a 'shhh' with all pitches at the same time.
  // Musician: white noise source, no pitch.
  noise: { type: 'white' },
  // The shape of the hit: 0.001 s to reach full volume (attack), 0.8 s
  // to die (decay), nothing held (sustain 0), 0.1 s fade (release).
  // Musician: A 1 ms, D 800 ms, S 0, R 100 ms.
  envelope: { attack: 0.001, decay: 0.8, sustain: 0, release: 0.1 },
}).connect(filter);

export const playRide = (time?: number, velocity = 1) => {
  // Play one hit: held for 0.8 seconds, at this time, this strong (0 to 1).
  // Musician: long wash on each beat.
  ride.triggerAttackRelease(0.8, time, velocity);
};

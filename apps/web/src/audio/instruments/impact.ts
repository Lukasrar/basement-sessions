import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// The impact has two parts. This one is the low 'BOOOM':
// a kick with a much longer tail.
// Musician: sub boom (MembraneSynth).
const boom = new Tone.MembraneSynth({
  // How loud this sound is, in decibels (dB). The value is -6 in mixer.ts.
  // Strong, because it marks a big moment.
  // Musician: channel fader at -6 dB.
  volume: levels.impactBoom,
  // The sound starts higher and slides down. The slide takes 0.2
  // seconds, slower than the kick.
  // Musician: slow 200 ms pitch drop.
  pitchDecay: 0.2,
  // How high the slide starts. Tone MULTIPLIES the note by this
  // number: 4 times higher, from about 165 Hz down to 41 Hz.
  // Musician: sweep from E3 to E1.
  octaves: 4,
  // The shape of the sound wave. A sine is the cleanest sound,
  // with only one pitch.
  // Musician: sine, fundamental only.
  oscillator: { type: 'sine' },
  // 0.001 s to start (attack), 1.5 s to die (decay), nothing held
  // (sustain 0), 0.1 s fade (release).
  // Musician: A 1 ms, D 1.5 s, S 0, R 100 ms.
  envelope: { attack: 0.001, decay: 1.5, sustain: 0, release: 0.1 },
}).connect(bus);

// A filter that cuts sounds above 2000 Hz, so the crash is not too harsh.
// Musician: low-pass at 2 kHz, for the noise only.
const filter = new Tone.Filter(2000, 'lowpass').connect(bus);

// The second part: a burst of noise, the 'CRASH'.
// Musician: noise crash layer.
const crash = new Tone.NoiseSynth({
  // How loud this sound is, in decibels (dB). The value is -16 in mixer.ts.
  // Much quieter than the boom.
  // Musician: channel fader at -16 dB.
  volume: levels.impactCrash,
  // The raw sound is white noise: a 'shhh' with all pitches at the same time.
  // Musician: white noise source, no pitch.
  noise: { type: 'white' },
  // 0.001 s to start (attack), 1 s to die (decay), nothing held
  // (sustain 0), 0.1 s fade (release).
  // Musician: A 1 ms, D 1 s, S 0, R 100 ms.
  envelope: { attack: 0.001, decay: 1, sustain: 0, release: 0.1 },
}).connect(filter);

export const playImpact = (time?: number) => {
  // Use the time received, or 'now'. Both parts use the same time,
  // so they hit together.
  // Musician: layers locked together.
  const startAt = time ?? Tone.now();
  // Play the boom: note E1, held for 1.5 seconds.
  // Musician: E1 sub hit.
  boom.triggerAttackRelease('E1', 1.5, startAt);
  // Play the noise: held for 1 second. Noise has no note.
  // Musician: 1 s crash.
  crash.triggerAttackRelease(1, startAt);
};

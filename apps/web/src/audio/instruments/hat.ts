import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// A filter that lets high sounds pass and cuts everything below
// 7000 Hz. Only the thin 'tss' is left. Both hats use it.
// Musician: high-pass at 7 kHz, 12 dB/oct.
const filter = new Tone.Filter(7000, 'highpass').connect(bus);

// The closed hi-hat: a very short 'tss'.
// Musician: closed hat (NoiseSynth).
const hat = new Tone.NoiseSynth({
  // How loud this sound is, in decibels (dB). The value is -12 in mixer.ts.
  // Under the kick.
  // Musician: channel fader at -12 dB.
  volume: levels.closedHat,
  // The raw sound is white noise: a 'shhh' with all pitches at the same time.
  // Musician: white noise source, no pitch.
  noise: { type: 'white' },
  envelope: {
    // Time to go from silence to full volume: 0.001 seconds, instant.
    // Musician: attack 0.001 s.
    attack: 0.001,
    // Time to fall from full volume to the sustain level: 0.05 seconds. Short on purpose: longer sounds like an open hat.
    // Musician: decay 0.05 s.
    decay: 0.05,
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

export const playClosedHat = (time?: number, velocity = 1) => {
  // Play one hit. In order: how long it is held (0.05 seconds), when to
  // play it, and how strong (0 to 1). Noise has no note.
  // Musician: tight closed hat.
  hat.triggerAttackRelease(0.05, time, velocity);
};

// The open hi-hat: the same noise and filter, but it rings longer.
// Musician: open hat, no choke between the two hats.
const openHat = new Tone.NoiseSynth({
  // How loud this sound is, in decibels (dB). The value is -14 in mixer.ts.
  // A bit quieter than the closed one, because it lasts longer.
  // Musician: channel fader at -14 dB.
  volume: levels.openHat,
  // The raw sound is white noise: a 'shhh' with all pitches at the same time.
  // Musician: white noise source, no pitch.
  noise: { type: 'white' },
  // The shape of the hit: 0.001 s to reach full volume (attack), 0.3 s
  // to die (decay), nothing held (sustain 0), 0.05 s fade (release).
  // Musician: A 1 ms, D 300 ms, S 0, R 50 ms.
  envelope: { attack: 0.001, decay: 0.3, sustain: 0, release: 0.05 },
}).connect(filter);

export const playOpenHat = (time?: number, velocity = 1) => {
  // Play one hit: held for 0.3 seconds, at this time, this strong.
  // Musician: off-beat open hat.
  openHat.triggerAttackRelease(0.3, time, velocity);
};

import * as Tone from 'tone';
import { bus, levels } from '../mixer';

// A metal hit, like striking a pipe.
// Musician: FM metallic percussion (MetalSynth).
const clank = new Tone.MetalSynth({
  // How loud this sound is, in decibels (dB). The value is -18 in mixer.ts.
  // Quiet: it is a detail, not the main sound.
  // Musician: channel fader at -18 dB.
  volume: levels.clank,
  // Tone builds this sound with pairs of waves: one changes the other.
  // This is the speed of the second wave compared to the first: 3.1 times.
  // A number that is not whole gives a metal sound, not a clear note.
  // Musician: FM ratio 3.1, inharmonic.
  harmonicity: 3.1,
  // How strongly the second wave changes the first one.
  // Higher = harsher and noisier. Lower = softer.
  // Musician: FM depth 3, mild.
  modulationIndex: 3,
  // Despite the name, this is a filter limit: sounds below 1000 Hz are
  // cut. It is where the filter rests.
  // Musician: high-pass floor at 1 kHz.
  resonance: 1000,
  // On each hit the filter jumps up and falls back. This is how far it
  // jumps: 1.5 octaves, from 1000 Hz to about 2800 Hz.
  // Musician: filter envelope range, 1.5 oct.
  octaves: 1.5,
  // The shape of the hit: 0.001 s to reach full volume (attack), 0.15 s
  // to die (decay), 0.05 s to fade after letting go (release). It moves
  // the filter too. There is no sustain in this kind of synth.
  // Musician: A 1 ms, D 150 ms, R 50 ms, no sustain.
  envelope: { attack: 0.001, decay: 0.15, release: 0.05 },
}).connect(bus);

export const playClank = (time?: number, velocity = 1) => {
  // Play one hit. In order: the base pitch (200 Hz), how long it is held
  // (0.15 seconds), when to play it, and how strong (0 to 1).
  // Musician: 200 Hz base, inharmonic partials on top.
  clank.triggerAttackRelease(200, 0.15, time, velocity);
};

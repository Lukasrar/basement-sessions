import type { DJ } from './dj.js';

export const vesper: DJ = {
  id: 'vesper',
  name: 'VESPER',
  genreId: 'techno',
  algorithm: {
    bpmRange: {
      min: 122,
      max: 140,
    },
    bpmPerBar: 2,
    soundSignature:
      'Night ceremony: they lead instead of hammering, with a hypnotic phrygian motif over deep bass that always comes back to the base beat',
    scales: ['G phrygian'],
    patterns: [
      'four-on-the-floor kick',
      'rolling bass between the kicks',
      'off-beat hats',
      'clap on beats 2 and 4',
      'sparse metallic percussion at the peak',
    ],
    timbres: [
      'sine sub kick',
      'filtered sawtooth bass',
      'dark sawtooth stab',
      'slow sawtooth pad',
      'noise hats, ride and clap',
    ],
    density: 0.6,
    energyCurve:
      'groove, long breakdown, climb to the peak, then back to the groove',
    transition:
      'changes only on the downbeat of a bar, with the tempo sliding to the new track',
  },
};

export const sarcophagus: DJ = {
  id: 'sarcophagus',
  name: 'SARCOPHAGUS',
  genreId: 'post-punk',
  algorithm: {
    bpmRange: {
      min: 115,
      max: 125,
    },
    soundSignature:
      'Dry melodic bass in the lead, dry drums, cutting guitar arpeggios and a constant sadness',
  },
};

export const motherVelvet: DJ = {
  id: 'mother-velvet',
  name: 'MOTHER VELVET',
  genreId: 'darkwave',
  algorithm: {
    bpmRange: {
      min: 105,
      max: 115,
    },
    soundSignature:
      'Wide pads, slow pulsing bass, melancholic minor melodies and drops like a curtain opening',
  },
};

export const midnightDrive: DJ = {
  id: 'midnight-drive',
  name: 'MIDNIGHT DRIVE',
  genreId: 'synthwave',
  algorithm: {
    bpmRange: {
      min: 100,
      max: 115,
    },
    soundSignature:
      'Bright arpeggios, heavy octave bass, 1986 reverb drums and melodies that stick',
  },
};

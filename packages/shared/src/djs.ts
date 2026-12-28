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
    soundSignature:
      'Melodic groove with deep bass, long breakdowns and drops that return to the base beat',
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

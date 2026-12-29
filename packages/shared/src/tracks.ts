import type { Melody, TrackRecipe } from './trackrecipe.js';

// VESPER's signature, in G phrygian: one insistent note, with the half step
// above it (G#) for tension; shared so every track sounds like them
const vesperTheme: Melody = {
  notes: ['G3', 'G3', 'G#3'],
  endings: ['G#3', 'D3', 'F3', 'G3'],
};
// sparse and off the beat: hypnotic, without a bouncy 3+3+2 feel
const vesperThemeRhythm = '..x.......X...x.';

export const vesperGroove: TrackRecipe = {
  id: 'vesper-groove',
  djId: 'vesper',
  name: 'Groove',
  seed: 1,
  bpm: 122,
  key: 'G phrygian',
  energy: 0.6,
  layers: { kick: 1, bass: 1, hats: 1, clap: 1, melody: 1 },
  patterns: {
    kick: 'X...X...X...X...',
    hats: '..X...X...X...X.',
    clap: '....X.......X...',
    bass: '.XXX.XXX.XXX.XXX',
    melody: vesperThemeRhythm,
  },
  melody: vesperTheme,
  bars: 16,
};

export const vesperBreakdown: TrackRecipe = {
  id: 'vesper-breakdown',
  djId: 'vesper',
  name: 'Breakdown',
  seed: 2,
  bpm: 122,
  key: 'G phrygian',
  energy: 0.4, // the floor of the techno energy range
  layers: { bass: 1, hats: 1, melody: 1, pad: 1 },
  patterns: {
    hats: '..o...o...o...o.',
    bass: '..o...o...o...o.', // steady, so the beat is felt without a kick
    pad: 'X...............', // one chord per bar
    melody: '..o.......x...o.', // same rhythm as the theme, played softer
  },
  // no G# here: with nothing to cover it, it clashes with the G of the pad
  melody: { notes: ['G3'], endings: ['F3', 'D3', 'A#3', 'G3'] },
  bars: 8, // a breather is shorter than the groove
};

export const vesperPeak: TrackRecipe = {
  id: 'vesper-peak',
  djId: 'vesper',
  name: 'Peak',
  seed: 3,
  bpm: 132,
  key: 'G phrygian',
  energy: 0.9,
  layers: {
    kick: 1,
    bass: 1,
    hats: 1,
    openHat: 1,
    ride: 1,
    clap: 1,
    clank: 1,
    melody: 1,
  },
  patterns: {
    kick: 'X...X...X...X...',
    bass: '.XxX.XxX.XxX.XxX',
    hats: 'xo.oxo.oxo.oxo.o',
    openHat: '..X...X...X...X.',
    ride: 'o...o...o...o...',
    clap: '....X.......X...',
    clank: '.......o......x.',
    melody: vesperThemeRhythm,
  },
  melody: vesperTheme,
  bars: 16,
};

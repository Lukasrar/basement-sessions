import type { LightBehavior } from './light.js';
import type { Palette } from './palette.js';

export type GenreId = 'techno' | 'post-punk' | 'darkwave' | 'synthwave';

/** Value range, both ends included. */
export type Range = {
  min: number;
  max: number;
};

export type Genre = {
  id: GenreId;
  name: string;
  palette: Palette;
  light: LightBehavior;
  limits: {
    bpm: Range;
    /** From 0 to 1. */
    energy: Range;
  };
};

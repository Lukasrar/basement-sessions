import type { GenreId, Range } from './genre.js';

export type DJ = {
  id: string;
  name: string;
  genreId: GenreId;
  algorithm: DJAlgorithm;
  visualAccent?: string;
};

export type DJAlgorithm = {
  bpmRange: Range;
  soundSignature: string;
  scales?: string[];
  patterns?: string[];
  timbres?: string[];
  density?: number;
  energyCurve?: string;
  transition?: string;
};

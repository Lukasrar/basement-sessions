export type Layer = 'kick' | 'bass' | 'hats' | 'melody' | 'pad';

export type TrackRecipe = {
  id: string;
  djId: string;
  name: string;
  seed: number;
  bpm: number;
  key: string;
  /** From 0 to 1. */
  energy: number;
  /** Volume per layer, from 0 to 1. A missing layer does not play. */
  layers: Partial<Record<Layer, number>>;
  patterns: string[];
  bars: number;
};

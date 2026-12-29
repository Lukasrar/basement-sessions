export type Layer =
  | 'kick'
  | 'bass'
  | 'hats'
  | 'openHat'
  | 'ride'
  | 'clap'
  | 'clank'
  | 'melody'
  | 'pad';

export type Melody = {
  /** One note per hit of the melody pattern, in order, repeated every bar. */
  notes: string[];
  /** Replace the last note of each 4-bar phrase, one per phrase, in turn. */
  endings: string[];
};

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
  /** 16 steps per layer: X strong, x medium, o soft, . rest. */
  patterns: Partial<Record<Layer, string>>;
  /** Which notes the melody layer plays; its pattern says when. */
  melody?: Melody;
  bars: number;
};

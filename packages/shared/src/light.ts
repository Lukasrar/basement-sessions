export type LightBehavior = {
  /** kick-pulse: techno · flicker: post-punk · breathing: darkwave · sweep-grid: synthwave */
  mode: 'kick-pulse' | 'flicker' | 'breathing' | 'sweep-grid';
  /** From 0 (no pulse) to 1 (maximum pulse). */
  pulseIntensity: number;
};

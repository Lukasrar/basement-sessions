export type Palette = {
  /** Identity: symbol, logo, icons and neon sign. */
  brand: {
    primary: string;
    core: string;
    deep: string;
  };
  /** Environment: wall, floor, light and interface. */
  room: {
    wall: string;
    wallSecondary?: string;
    floor: string;
    floorDetail: string;
    light: string;
    lightSecondary?: string;
    accent: string;
    sign: string;
    text: string;
  };
};

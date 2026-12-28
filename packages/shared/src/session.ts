export type Session = {
  djId: string;
  /** Minutes since midnight. 04:00 = 240. Inclusive. */
  startTime: number;
  /** Minutes since midnight. Exclusive. Midnight at the end of the day = 1440. */
  endTime: number;
};

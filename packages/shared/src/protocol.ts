export type WelcomeMessage = {
  /** Server time, in milliseconds since the Unix epoch. */
  serverNow: number;
  djId: string;
  seed: number;
};

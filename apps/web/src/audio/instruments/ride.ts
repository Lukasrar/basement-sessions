import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const filter = new Tone.Filter(5000, 'highpass').connect(bus);

const ride = new Tone.NoiseSynth({
  volume: levels.ride,
  noise: { type: 'white' },
  envelope: { attack: 0.001, decay: 0.8, sustain: 0, release: 0.1 },
}).connect(filter);

export const playRide = (time?: number, velocity = 1) => {
  ride.triggerAttackRelease(0.8, time, velocity);
};

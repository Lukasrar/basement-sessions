import * as Tone from 'tone';
import { bus, levels } from '../mixer';

const filter = new Tone.Filter(200, 'bandpass').connect(bus);

const riser = new Tone.NoiseSynth({
  volume: levels.riser,
  noise: { type: 'white' },
  envelope: { attack: 4, decay: 0, sustain: 1, release: 0.05 },
}).connect(filter);

// seconds: how long the climb lasts (BS-07 will pass the length in bars)
export const playRiser = (time?: number, seconds = 4) => {
  const startAt = time ?? Tone.now();

  // drop the ramp of a previous riser before writing a new one
  filter.frequency.cancelScheduledValues(startAt);
  filter.frequency.setValueAtTime(200, startAt);
  filter.frequency.exponentialRampToValueAtTime(8000, startAt + seconds);

  // the volume climbs for the whole duration as well
  riser.envelope.attack = seconds;
  riser.triggerAttackRelease(seconds, startAt);
};

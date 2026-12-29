import {
  vesper,
  vesperGroove,
  type Layer,
  type TrackRecipe,
} from '@basement/shared';
import * as Tone from 'tone';
import { playKick } from './instruments/kick';
import { playClosedHat, playOpenHat } from './instruments/hat';
import { playBass, setBassCutoff } from './instruments/bass';
import { playClap } from './instruments/clap';
import { playLead } from './instruments/lead';
import { playRide } from './instruments/ride';
import { playClank } from './instruments/clank';
import { playPad } from './instruments/pad';

let timerId: number | null = null;

// audio clock time of the next step to be scheduled, in seconds
let nextClickTime = 0;
// position inside the bar of the next step to be scheduled: 0 to 15
let step = 0;
let bpm = 122;
let targetBpm = 122;
// bars left until bpm reaches targetBpm; 0 means no ramp
let rampBarsLeft = 0;

// bar of the next note to be scheduled, starting at 0
let bar = 0;

const rampTo = (target: number, bars: number) => {
  targetBpm = target;
  rampBarsLeft = bars;
};

type Position = {
  bar: number;
  step: number;
  bpm: number;
  time: number;
  trackName: string;
};

// steps already scheduled but not yet heard
const queue: Position[] = [];

// how hard each pattern character hits, from 0 to 1
const velocities: Record<string, number> = { X: 1, x: 0.7, o: 0.4 };

// the track being played; lives here to survive between ticks
let currentTrack: TrackRecipe = vesperGroove;
// requested track, waiting for the next bar; null means no change pending
let queuedTrack: TrackRecipe | null = null;

const queueTrack = (track: TrackRecipe) => {
  queuedTrack = track;
};

// call only on a bar boundary, so a change never cuts a bar in half
const applyQueuedTrack = () => {
  if (queuedTrack) {
    currentTrack = queuedTrack;
    queuedTrack = null;

    // slide to the new tempo instead of jumping
    const perBar = vesper.algorithm.bpmPerBar ?? 2;
    rampTo(
      currentTrack.bpm,
      Math.ceil(Math.abs(currentTrack.bpm - bpm) / perBar),
    );
  }
};

// undefined on a rest or when the track does not have the layer
const velocityAt = (layer: Layer, step: number): number | undefined =>
  velocities[currentTrack.patterns[layer]?.[step] ?? '.'];

// which note a melody hit plays; depends only on bar and step, so it is the
// same for everyone who computes it
const noteAt = (bar: number, step: number): string | undefined => {
  const { melody, patterns } = currentTrack;
  const rhythm = patterns.melody;
  if (!melody || !rhythm) return undefined;

  // how many hits came before this one in the bar
  const hit = rhythm.slice(0, step).replaceAll('.', '').length;
  const isLastHit = rhythm.slice(step + 1).replaceAll('.', '') === '';

  if (bar % 4 === 3 && isLastHit) {
    return melody.endings[Math.floor(bar / 4) % melody.endings.length];
  }
  return melody.notes[hit % melody.notes.length];
};

// layers that only need a time and a strength; melody also needs a note
const players: [Layer, (time: number, velocity: number) => void][] = [
  ['kick', playKick],
  ['bass', playBass],
  ['hats', playClosedHat],
  ['openHat', playOpenHat],
  ['ride', playRide],
  ['clap', playClap],
  ['clank', playClank],
  ['pad', playPad],
];

const onStep = (bar: number, step: number, time: number) => {
  // position inside a 4-bar cycle, from 0 (start) to just below 1 (end)
  const phase = ((bar % 4) * 16 + step) / 64;
  // 0 = closed, 1 = open: rises and falls smoothly once per cycle
  const openness = (1 - Math.cos(2 * Math.PI * phase)) / 2;
  // exponential between 200 Hz and 1600 Hz, which the ear hears as even steps
  setBassCutoff(200 * 8 ** openness, time);

  for (const [layer, play] of players) {
    const velocity = velocityAt(layer, step);
    if (velocity) {
      play(time, velocity);
    }
  }

  const melodyVelocity = velocityAt('melody', step);
  const note = noteAt(bar, step);
  if (melodyVelocity && note) {
    playLead(time, note, melodyVelocity);
  }
  queue.push({ bar, step, bpm, time, trackName: currentTrack.name });
};

// last step that has already reached the speakers
let current: Position | null = null;

const getPosition = () => {
  const now = Tone.getContext().currentTime;

  while (queue.length > 0 && queue[0].time <= now) {
    current = queue.shift()!;
  }

  return current;
};

// schedules every step that falls within the next 100 ms
const tick = () => {
  const now = Tone.getContext().currentTime;

  while (nextClickTime < now + 0.1) {
    onStep(bar, step, nextClickTime);

    nextClickTime += 60 / bpm / 4;
    step = (step + 1) % 16;
    if (step === 0) {
      bar += 1;
      applyQueuedTrack();
      if (rampBarsLeft > 0) {
        // split what is still missing across the bars left
        bpm += (targetBpm - bpm) / rampBarsLeft;
        rampBarsLeft -= 1;
      }
    }
  }
};

const start = () => {
  if (timerId !== null) return;
  const now = Tone.getContext().currentTime;
  nextClickTime = now + 0.05;
  // resume on the downbeat of the current bar
  step = 0;
  applyQueuedTrack();
  timerId = window.setInterval(tick, 25);
};

const stop = () => {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
};

export { queueTrack, rampTo, start, stop, getPosition };

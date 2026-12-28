import * as Tone from 'tone';

let timerId: number | null = null;

// metronome voice, only until the instruments arrive (BS-05)
const click = new Tone.Synth().toDestination();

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

type Position = { bar: number; step: number; bpm: number; time: number };

// steps already scheduled but not yet heard
const queue: Position[] = [];

const onStep = (bar: number, step: number, time: number) => {
  const note = step % 4 === 0 ? 'C4' : 'E4';
  click.triggerAttackRelease(note, '32n', time);
  queue.push({ bar, step, bpm, time });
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
  timerId = window.setInterval(tick, 25);
};

const stop = () => {
  if (timerId !== null) {
    window.clearInterval(timerId);
    timerId = null;
  }
};

export { rampTo, start, stop, getPosition };

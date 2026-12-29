import * as Tone from 'tone';

// a light drive that glues the layers together
const saturation = new Tone.Distortion({
  distortion: 0.2, // 0 to 1: how hard the peaks are flattened
  wet: 0.2, // 0 to 1: how much of the driven signal is mixed in
}).toDestination();

// the size of the warehouse, all in one place
const room = {
  decay: 6, // seconds for the reverb tail to die out: size of the room
  preDelay: 0.06, // seconds before the first reflection: distance to the walls
  reverbSend: 0.6, // how much reverb is heard: 0 is none
  echoTime: 0.37, // seconds between repeats, about 3 steps at 122 BPM
  echoFeedback: 0.3, // how much of each repeat comes back: keep below 0.7
  echoSend: 0.25, // how loud the repeats are: 0 is none
};

// both effects run in parallel, so the dry sound stays untouched
const reverb = new Tone.Reverb({
  decay: room.decay,
  preDelay: room.preDelay,
  wet: 1,
}).toDestination();
// darkens the tail, the way distant concrete walls swallow the highs
const reverbTone = new Tone.Filter(5000, 'lowpass').connect(reverb);
const reverbSend = new Tone.Gain(room.reverbSend).connect(reverbTone);

const echo = new Tone.FeedbackDelay({
  delayTime: room.echoTime,
  feedback: room.echoFeedback,
  wet: 1,
})
  .toDestination()
  .connect(reverbSend); // repeats also ring in the room
const echoSend = new Tone.Gain(room.echoSend).connect(echo);

// keeps the sub out of the effects, so the low end does not turn to mud
const lowCut = new Tone.Filter(200, 'highpass')
  .connect(reverbSend)
  .connect(echoSend);
saturation.connect(lowCut);

// every instrument ends here; the bus is the only thing wired to the output
export const bus = new Tone.Gain(1).connect(saturation);

// volume per instrument in decibels: 0 is full level, more negative is quieter
export const levels = {
  kick: 0,
  bass: -12,
  closedHat: -12,
  openHat: -14,
  ride: -20,
  clap: -12,
  clank: -18,
  pad: -22,
  lead: -16,
  riser: -14,
  impactBoom: -6,
  impactCrash: -16,
};

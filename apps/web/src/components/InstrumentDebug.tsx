import { useEffect, useState } from 'react';
import { playBass } from '../audio/instruments/bass';
import { playClank } from '../audio/instruments/clank';
import { playClap } from '../audio/instruments/clap';
import { playClosedHat, playOpenHat } from '../audio/instruments/hat';
import { playImpact } from '../audio/instruments/impact';
import { playKick } from '../audio/instruments/kick';
import { playLead } from '../audio/instruments/lead';
import { playPad } from '../audio/instruments/pad';
import { playRide } from '../audio/instruments/ride';
import { playRiser } from '../audio/instruments/riser';

const instruments = [
  { name: 'kick', play: playKick },
  { name: 'bass', play: playBass },
  { name: 'closed hat', play: playClosedHat },
  { name: 'open hat', play: playOpenHat },
  { name: 'ride', play: playRide },
  { name: 'clap', play: playClap },
  { name: 'clank', play: playClank },
  { name: 'pad', play: playPad },
  { name: 'lead', play: playLead },
  { name: 'riser', play: playRiser },
  { name: 'impact', play: playImpact },
];

const playEverything = () => {
  instruments.forEach(({ play }) => play());
};

const STRESS_DURATION_MS = 60_000;
const STRESS_INTERVAL_MS = 2_000;

export function InstrumentDebug() {
  const [isStressing, setIsStressing] = useState(false);

  useEffect(() => {
    if (!isStressing) return;
    playEverything();
    const interval = window.setInterval(playEverything, STRESS_INTERVAL_MS);
    const timeout = window.setTimeout(
      () => setIsStressing(false),
      STRESS_DURATION_MS,
    );
    return () => {
      window.clearInterval(interval);
      window.clearTimeout(timeout);
    };
  }, [isStressing]);

  return (
    <fieldset>
      <legend>instruments</legend>
      {instruments.map(({ name, play }) => (
        <button key={name} onClick={() => play()}>
          {name}
        </button>
      ))}
      <button onClick={() => setIsStressing((value) => !value)}>
        {isStressing ? 'stop everything' : 'play everything (1 min)'}
      </button>
    </fieldset>
  );
}

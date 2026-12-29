import {
  APP_NAME,
  vesperBreakdown,
  vesperGroove,
  vesperPeak,
} from '@basement/shared';
import { useEffect, useState } from 'react';
import * as Tone from 'tone';
import './App.css';
import { queueTrack, rampTo, start, stop } from './audio';
import { TransportDebug } from './components/TransportDebug';
import { InstrumentDebug } from './components/InstrumentDebug';

function App() {
  const [isUserInside, setIsUserInside] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [errorMessage, setErrorMessage] = useState('');
  // null means no resync has been requested yet
  const [resyncRequestedAt, setResyncRequestedAt] = useState<number | null>(
    null,
  );

  const join = async () => {
    // Clear the previous message so a successful retry leaves no stale error
    setErrorMessage('');

    try {
      await Tone.start();

      // start() can resolve while the browser still keeps audio blocked
      if (Tone.getContext().state !== 'running') {
        setErrorMessage(
          "We couldn't turn the sound on. Tap join to try again.",
        );
        return;
      }

      setIsUserInside(true);
    } catch (error) {
      console.error(error);
      setErrorMessage("We couldn't turn the sound on. Tap join to try again.");
    }
  };

  // Only records the request for now; BS-13 (official clock) makes it resync
  const resync = () => {
    setResyncRequestedAt(Date.now());
  };

  const testSound = () => {
    const sound = new Tone.Synth();
    sound.toDestination().triggerAttackRelease('C4', '8n');
  };

  useEffect(() => {
    Tone.getDestination().volume.value = Tone.gainToDb(volume);
  }, [volume]);

  return (
    <div className="screen">
      <h1>{APP_NAME}</h1>
      {isUserInside && <p>You're inside the room</p>}
      {!isUserInside && (
        <button className="join-button" onClick={join}>
          join
        </button>
      )}
      {errorMessage && <p role="alert">{errorMessage}</p>}
      {isUserInside && <button onClick={testSound}>test sound</button>}
      {isUserInside && <button onClick={resync}>resync</button>}
      {resyncRequestedAt !== null && (
        <p role="status">
          Resync requested at {new Date(resyncRequestedAt).toLocaleTimeString()}
        </p>
      )}
      {isUserInside && (
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={volume}
          onChange={(e) => setVolume(Number(e.target.value))}
        />
      )}
      {isUserInside && <TransportDebug />}
      {isUserInside && <InstrumentDebug />}
      {/* temporary transport controls, for debugging */}
      {isUserInside && (
        <>
          <button onClick={start}>start</button>
          <button onClick={stop}>stop</button>
          <button onClick={() => rampTo(140, 9)}>ramp to 140</button>
          <button onClick={() => rampTo(122, 4)}>ramp to 122</button>
          {[vesperGroove, vesperBreakdown, vesperPeak].map((track) => (
            <button key={track.id} onClick={() => queueTrack(track)}>
              {track.name}
            </button>
          ))}
        </>
      )}
    </div>
  );
}

export default App;

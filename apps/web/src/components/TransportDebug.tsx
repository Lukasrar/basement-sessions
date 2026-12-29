import { useEffect, useState } from 'react';
import { getPosition } from '../audio';

export function TransportDebug() {
  const [position, setPosition] = useState(getPosition());

  useEffect(() => {
    let mounted = true;
    const update = () => {
      if (!mounted) return;
      setPosition(getPosition());
      requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
      <p>track: {position ? position.trackName : '-'}</p>
      <p>bar: {position ? position.bar + 1 : '-'}</p>
      <p>step: {position ? position.step + 1 : '-'}</p>
      <p>bpm: {position ? Math.round(position.bpm) : '-'}</p>
    </div>
  );
}

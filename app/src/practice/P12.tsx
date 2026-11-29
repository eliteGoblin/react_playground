// Practice 12: shift timer. Review it out loud first, then fix it to match the target.
import { useEffect, useState } from 'react';

const WEEKDAY_RATE = 65;
const WEEKEND_RATE = 90;

function ShiftTimer() {
  const [seconds, setSeconds] = useState(0);
  const [hours, setHours] = useState(1);
  const [isWeekend, setIsWeekend] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const [cost, setCost] = useState(0);

  useEffect(() => {
    setCost(hours * (isWeekend ? WEEKEND_RATE : WEEKDAY_RATE));
  }, [hours]);

  useEffect(() => {
    setInterval(() => setSeconds(seconds + 1), 1000);
  }, []);

  useEffect(() => {
    window.addEventListener('online', () => setIsOnline(navigator.onLine));
    window.addEventListener('offline', () => setIsOnline(navigator.onLine));
    return () => {
      window.removeEventListener('online', () => setIsOnline(navigator.onLine));
      window.removeEventListener('offline', () => setIsOnline(navigator.onLine));
    };
  }, []);

  return (
    <>
      <p aria-live="assertive">Seconds: {seconds}</p>
      <p>Connection: {isOnline ? 'online' : 'offline'}</p>
      <button type="button" onClick={() => setHours(hours + 1)}>Add 1 hour</button>
      <label>
        <input type="checkbox" checked={isWeekend} onChange={e => setIsWeekend(e.target.checked)} /> Weekend
      </label>
      <p>Planned cost: ${cost}</p>
    </>
  );
}

export default function P12() {
  const [isShown, setIsShown] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setIsShown(!isShown)}>{isShown ? 'Hide timer' : 'Show timer'}</button>
      {isShown && <ShiftTimer />}
    </>
  );
}

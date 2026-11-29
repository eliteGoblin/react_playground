// SPOILERS: answer key for practice 12.
// 1. The interval is never cleared, so it keeps running after you hide the timer. Return a cleanup function.
// 2. seconds is stale: the interval always sees 0, so the timer stops at 1. Use setSeconds(s => s + 1).
// 3. The cleanup passes new functions to removeEventListener, so it doesn't remove the old listeners.
//    Pass the same function to both addEventListener and removeEventListener.
// 4. cost is in state and is set by an effect. isWeekend is missing from the dependencies, so the cost is
//    wrong after you tick Weekend. Don't add it to the array: calculate cost while rendering.
// 5. Accessibility: aria-live="assertive" asks screen readers to announce the timer every second and
//    interrupt other speech. Remove it.
import { useEffect, useState } from 'react';

const WEEKDAY_RATE = 65;
const WEEKEND_RATE = 90;

function ShiftTimer() {
  const [seconds, setSeconds] = useState(0);
  const [hours, setHours] = useState(1);
  const [isWeekend, setIsWeekend] = useState(false);
  const [isOnline, setIsOnline] = useState(true);
  const cost = hours * (isWeekend ? WEEKEND_RATE : WEEKDAY_RATE);

  useEffect(() => {
    const id = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const updateOnline = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', updateOnline);
    window.addEventListener('offline', updateOnline);
    return () => {
      window.removeEventListener('online', updateOnline);
      window.removeEventListener('offline', updateOnline);
    };
  }, []);

  return (
    <>
      <p>Seconds: {seconds}</p>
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

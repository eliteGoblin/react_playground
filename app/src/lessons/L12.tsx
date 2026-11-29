// Lesson 12: useEffect (fast-track version)
// An effect connects your component to something outside React, such as a timer or the page title.
import { useEffect, useState } from 'react';
import { Compare } from '../shared/Compare';
import { RenderCount } from '../shared/RenderCount';

type ClockProps = { setTotal: React.Dispatch<React.SetStateAction<number>> };

function Clock({ setTotal }: ClockProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setSeconds(s => s + 1); // always uses the newest value
      setTotal(t => t + 1);
    }, 1000);
    return () => clearInterval(id); // cleanup: runs when the clock is removed
  }, [setTotal]); // React keeps setTotal the same, so this effect doesn't restart

  return <p>Clock: {seconds}</p>;
}

function BrokenClock({ setTotal }: ClockProps) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    // ❌ BUG 1: no cleanup. The interval keeps running after the clock is hidden.
    setInterval(() => {
      setSeconds(seconds + 1); // ❌ BUG 2: seconds is always 0 here, so the clock stops at 1
      setTotal(t => t + 1);
    }, 1000);
  }, []);

  return <p>Clock: {seconds}</p>;
}

function ClockPage({ ClockType }: { ClockType: React.ComponentType<ClockProps> }) {
  const [isShown, setIsShown] = useState(true);
  const [total, setTotal] = useState(0);
  return (
    <>
      <button type="button" onClick={() => setIsShown(!isShown)}>{isShown ? 'Hide clock' : 'Show clock'}</button>
      <p>Interval ran: {total} times</p>
      {isShown && <ClockType setTotal={setTotal} />}
    </>
  );
}

const getRate = (isWeekend: boolean) => (isWeekend ? 90 : 65);

function WorkingCost() {
  const [hours, setHours] = useState(1);
  const [isWeekend, setIsWeekend] = useState(false);
  const cost = hours * getRate(isWeekend); // no effect needed: calculate it while rendering

  useEffect(() => {
    document.title = `Hours: ${hours}`;
  }, [hours]); // runs again when hours changes

  return (
    <>
      <button type="button" onClick={() => setHours(hours + 1)}>Add 1 hour</button>
      <label><input type="checkbox" checked={isWeekend} onChange={e => setIsWeekend(e.target.checked)} /> Weekend</label>
      <p>Cost: ${cost} <RenderCount name="Cost" /></p>
    </>
  );
}

function BrokenCost() {
  const [hours, setHours] = useState(1);
  const [isWeekend, setIsWeekend] = useState(false);
  const [cost, setCost] = useState(0);

  // ❌ BUG 1: cost doesn't need an effect or state. Each extra hour now causes 2 renders.
  // ❌ BUG 2: isWeekend is missing from the array, so Weekend doesn't change the cost.
  useEffect(() => {
    setCost(hours * getRate(isWeekend));
  }, [hours]);

  // ❌ BUG 3: [] means this doesn't run again when hours changes, so the title stays the same.
  useEffect(() => {
    document.title = `Hours: ${hours}`;
  }, []);

  return (
    <>
      <button type="button" onClick={() => setHours(hours + 1)}>Add 1 hour</button>
      <label><input type="checkbox" checked={isWeekend} onChange={e => setIsWeekend(e.target.checked)} /> Weekend</label>
      <p>Cost: ${cost} <RenderCount name="Cost" /></p>
    </>
  );
}

export default function L12() {
  return (
    <>
      <Compare
        title="12a. Cleanup"
        good={<ClockPage ClockType={Clock} />}
        bad={<ClockPage ClockType={BrokenClock} />}
        whatToNotice="wait a few seconds, then click Hide clock. In the broken version, the clock stops at 1, but the interval count keeps going up, even when the clock is hidden. It goes up by 2 each second, because StrictMode starts the effect twice."
      />
      <Compare
        title="12b. Dependencies, and effects you don't need"
        good={<WorkingCost />}
        bad={<BrokenCost />}
        whatToNotice="click Add 1 hour, then tick Weekend. Watch the cost, the render count and the title of the browser tab."
      />
    </>
  );
}

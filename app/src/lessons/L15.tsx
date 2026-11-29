// Lesson 15: useRef (fast-track version)
// A ref keeps a value between renders, and changing it doesn't cause a render. It can also hold a page element.
import { useEffect, useRef, useState } from 'react';
import { Compare } from '../shared/Compare';

function WorkingTimer() {
  const [seconds, setSeconds] = useState(0);
  const intervalId = useRef<number | undefined>(undefined); // kept between renders

  useEffect(() => {
    return () => window.clearInterval(intervalId.current); // stop when the timer is removed
  }, []);

  function handleStart() {
    window.clearInterval(intervalId.current); // a second click doesn't add a second interval
    intervalId.current = window.setInterval(() => setSeconds(s => s + 1), 1000);
  }

  return (
    <>
      <p>Seconds: {seconds}</p>
      <button type="button" onClick={handleStart}>Start</button>
      <button type="button" onClick={() => window.clearInterval(intervalId.current)}>Stop</button>
    </>
  );
}

function BrokenTimer() {
  const [seconds, setSeconds] = useState(0);
  // ❌ BUG 1: each render creates a new, empty variable. After the first tick, Stop can't find the interval.
  let intervalId: number | undefined;

  // ❌ BUG 2: nothing stops the interval when this component is removed.
  function handleStart() {
    intervalId = window.setInterval(() => setSeconds(s => s + 1), 1000);
  }

  return (
    <>
      <p>Seconds: {seconds}</p>
      <button type="button" onClick={handleStart}>Start</button>
      <button type="button" onClick={() => window.clearInterval(intervalId)}>Stop</button>
    </>
  );
}

function SearchBox({ label }: { label: string }) {
  const input = useRef<HTMLInputElement>(null); // React puts this copy's own input here
  const [searches, setSearches] = useState(0); // shown on the page, so it's state

  function handleSearch() {
    setSearches(searches + 1);
    input.current?.focus();
  }

  return (
    <div>
      <label>{label} <input ref={input} /></label>
      <button type="button" onClick={handleSearch}>Search {label}</button>
      <p>{label} searches: {searches}</p>
    </div>
  );
}

function BrokenSearchBox({ label }: { label: string }) {
  const searches = useRef(0);

  function handleSearch() {
    // ❌ BUG 1: changing a ref doesn't cause a render, so the page still says 0.
    searches.current += 1;
    // ❌ BUG 2: both copies use this id, so the page always finds the first box.
    document.getElementById('search-box')?.focus();
  }

  return (
    <div>
      <label>{label} <input id="search-box" /></label>
      <button type="button" onClick={handleSearch}>Search {label}</button>
      <p>{label} searches: {searches.current}</p>
    </div>
  );
}

export default function L15() {
  return (
    <>
      <Compare
        title="15a. Keep an interval id in a ref"
        good={<WorkingTimer />}
        bad={<BrokenTimer />}
        whatToNotice="click Start, wait 2 seconds, then click Stop. The broken timer keeps going."
      />
      <Compare
        title="15b. Focus an input, and choose between a ref and state"
        good={<><SearchBox label="People" /><SearchBox label="Providers" /></>}
        bad={<><BrokenSearchBox label="People" /><BrokenSearchBox label="Providers" /></>}
        whatToNotice="click Search Providers. In the broken version, the cursor moves to the People box, and the count stays at 0."
      />
    </>
  );
}

// SPOILERS: answer key for practice 15.
// 1. intervalId is a normal variable, so each render starts with a new, empty one. After the first tick, Stop
//    can't stop the timer. Keep the id in a ref.
// 2. If you click Start twice, two intervals run, so the timer counts 2 each second. Clear the old interval first.
// 3. Nothing clears the interval when the sessions are closed, so it keeps running. Clear it in a cleanup.
// 4. breaks is a ref, so Add break doesn't update the page. A value you show on the page should be state.
// 5. Both sessions use the id "note", so Bob's Write note button moves the cursor to Ann's note. That's a
//    privacy risk too: notes about Bob could go in Ann's record. Use a ref to each session's own input.
import { useEffect, useRef, useState } from 'react';

function Session({ name }: { name: string }) {
  const [seconds, setSeconds] = useState(0);
  const [breaks, setBreaks] = useState(0);
  const intervalId = useRef<number | undefined>(undefined);
  const noteInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    return () => window.clearInterval(intervalId.current);
  }, []);

  function handleStart() {
    window.clearInterval(intervalId.current);
    intervalId.current = window.setInterval(() => setSeconds(s => s + 1), 1000);
  }

  return (
    <section aria-label={name}>
      <h3>{name}</h3>
      <p>Seconds: {seconds}</p>
      <button type="button" onClick={handleStart}>Start</button>
      <button type="button" onClick={() => window.clearInterval(intervalId.current)}>Stop</button>
      <p>Breaks: {breaks}</p>
      <button type="button" onClick={() => setBreaks(breaks + 1)}>Add break</button>
      <button type="button" onClick={() => noteInput.current?.focus()}>Write note</button>
      <input ref={noteInput} aria-label={`Note for ${name}`} />
    </section>
  );
}

export default function P15() {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <>
      <button type="button" onClick={() => setIsOpen(!isOpen)}>{isOpen ? 'Close sessions' : 'Open sessions'}</button>
      {isOpen && <><Session name="Ann Lee" /><Session name="Bob Nguyen" /></>}
    </>
  );
}

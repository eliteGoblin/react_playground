// Practice 15: support sessions. Review it out loud first, then fix it to match the target.
import { useRef, useState } from 'react';

function Session({ name }: { name: string }) {
  const [seconds, setSeconds] = useState(0);
  const breaks = useRef(0);
  let intervalId: number | undefined;

  function handleStart() {
    intervalId = window.setInterval(() => setSeconds(s => s + 1), 1000);
  }

  function handleAddBreak() {
    breaks.current = breaks.current + 1;
  }

  return (
    <section aria-label={name}>
      <h3>{name}</h3>
      <p>Seconds: {seconds}</p>
      <button type="button" onClick={handleStart}>Start</button>
      <button type="button" onClick={() => window.clearInterval(intervalId)}>Stop</button>
      <p>Breaks: {breaks.current}</p>
      <button type="button" onClick={handleAddBreak}>Add break</button>
      <button type="button" onClick={() => document.getElementById('note')?.focus()}>Write note</button>
      <input id="note" aria-label={`Note for ${name}`} />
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
